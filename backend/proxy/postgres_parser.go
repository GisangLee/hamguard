package proxy

import (
	"bytes"
	"log"
)

// ParsePostgresPacket extracts SQL query from PostgreSQL Query ('Q') and Parse ('P') packets.
// Note: This is a rudimentary sniffer for demonstration purposes.
func ParsePostgresPacket(dbID uint, clientIP string, dbUser *string, data []byte, onQuery func(uint, string, string, string)) {
	if len(data) < 6 {
		return
	}

	// Extract DB User if not yet known and we see 'user\x00'
	if dbUser != nil && *dbUser == "unknown" {
		idx := bytes.Index(data, []byte("user\x00"))
		if idx != -1 {
			start := idx + 5
			end := bytes.IndexByte(data[start:], 0x00)
			if end != -1 {
				*dbUser = string(data[start : start+end])
			}
		}
	}

	msgType := data[0]
	
	// 'Q' - Simple Query
	if msgType == 'Q' {
		// PostgreSQL strings are null-terminated
		queryBytes := data[5:]
		nullIdx := bytes.IndexByte(queryBytes, 0x00)
		if nullIdx != -1 {
			queryBytes = queryBytes[:nullIdx]
		}
		query := string(queryBytes)
		log.Printf("[SNIFF-PG] DB %d IP: %s User: %s, Query: %s\n", dbID, clientIP, *dbUser, query)
		if onQuery != nil {
			onQuery(dbID, clientIP, *dbUser, query)
		}
		return
	}

	// 'P' - Parse (Extended Query)
	// Format: 'P' (1) + Length (4) + Statement Name (null-term) + Query String (null-term) + ...
	if msgType == 'P' {
		payload := data[5:]
		
		// Skip Statement Name
		firstNull := bytes.IndexByte(payload, 0x00)
		if firstNull == -1 || len(payload) <= firstNull+1 {
			return
		}
		
		queryBytes := payload[firstNull+1:]
		secondNull := bytes.IndexByte(queryBytes, 0x00)
		if secondNull != -1 {
			queryBytes = queryBytes[:secondNull]
		}
		
		query := string(queryBytes)
		if len(query) > 0 {
			log.Printf("[SNIFF-PG-EXT] DB %d IP: %s User: %s, Query: %s\n", dbID, clientIP, *dbUser, query)
			if onQuery != nil {
				onQuery(dbID, clientIP, *dbUser, query)
			}
		}
	}
}
