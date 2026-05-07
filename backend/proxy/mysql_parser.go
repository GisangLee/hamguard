package proxy

import (
	"log"
)

// ParseMySQLPacket extracts SQL query from MySQL COM_QUERY packets.
func ParseMySQLPacket(dbID uint, clientIP string, dbUser *string, data []byte, onQuery func(uint, string, string, string)) {
	if len(data) < 5 {
		return
	}

	payload := data[4:]
	if len(payload) == 0 {
		return
	}

	cmd := payload[0]
	// COM_QUERY is 0x03
	if cmd == 0x03 {
		query := string(payload[1:])
		log.Printf("[SNIFF] DB %d IP: %s User: %s, Query: %s\n", dbID, clientIP, *dbUser, query)
		if onQuery != nil {
			onQuery(dbID, clientIP, *dbUser, query)
		}
	}
}
