package proxy

import (
	"fmt"
	"io"
	"log"
	"net"
	"strings"
)

type ProxyServer struct {
	dbID       uint
	dbType     string
	targetHost string
	targetPort int
	listenPort int
	listener   net.Listener
	stopChan   chan struct{}
	onQuery    func(dbID uint, clientIP string, dbUser string, query string)
}

func NewProxyServer(dbID uint, dbType string, targetHost string, targetPort int, listenPort int, onQuery func(uint, string, string, string)) *ProxyServer {
	return &ProxyServer{
		dbID:       dbID,
		dbType:     dbType,
		targetHost: targetHost,
		targetPort: targetPort,
		listenPort: listenPort,
		stopChan:   make(chan struct{}),
		onQuery:    onQuery,
	}
}

func (s *ProxyServer) Start() error {
	addr := fmt.Sprintf(":%d", s.listenPort)
	listener, err := net.Listen("tcp", addr)
	if err != nil {
		return err
	}
	s.listener = listener
	log.Printf("Proxy listening on %s, targeting %s:%d\n", addr, s.targetHost, s.targetPort)

	go s.acceptLoop()
	return nil
}

func (s *ProxyServer) Stop() {
	if s.listener != nil {
		s.listener.Close()
	}
	if s.stopChan != nil {
		select {
		case <-s.stopChan:
		default:
			close(s.stopChan)
		}
	}
}

func (s *ProxyServer) acceptLoop() {
	for {
		clientConn, err := s.listener.Accept()
		if err != nil {
			select {
			case <-s.stopChan:
				return // Stopped intentionally
			default:
				log.Println("Error accepting connection:", err)
				continue
			}
		}

		go s.handleConnection(clientConn)
	}
}

func (s *ProxyServer) handleConnection(clientConn net.Conn) {
	defer clientConn.Close()

	targetAddr := fmt.Sprintf("%s:%d", s.targetHost, s.targetPort)
	targetConn, err := net.Dial("tcp", targetAddr)
	if err != nil {
		log.Println("Error connecting to target:", err)
		return
	}
	defer targetConn.Close()

	errChan := make(chan error, 2)

	dbUser := "unknown" // Store DB username per connection

	// Client -> Target (with sniffing)
	go func() {
		buf := make([]byte, 32*1024)
		for {
			n, err := clientConn.Read(buf)
			if n > 0 {
				data := buf[:n]
				// Packet sniffing based on DB type
				dbTypeLower := strings.ToLower(s.dbType)
				if dbTypeLower == "postgresql" || dbTypeLower == "postgres" {
					ParsePostgresPacket(s.dbID, clientConn.RemoteAddr().String(), &dbUser, data, s.onQuery)
				} else {
					// Default to MySQL
					ParseMySQLPacket(s.dbID, clientConn.RemoteAddr().String(), &dbUser, data, s.onQuery)
				}

				_, writeErr := targetConn.Write(data)
				if writeErr != nil {
					errChan <- writeErr
					return
				}
			}
			if err != nil {
				if err != io.EOF {
					errChan <- err
				} else {
					errChan <- nil
				}
				return
			}
		}
	}()

	// Target -> Client
	go func() {
		_, err := io.Copy(clientConn, targetConn)
		errChan <- err
	}()

	<-errChan
}
