package models

import (
	"time"
)

type TargetDatabase struct {
	ID        uint   `gorm:"primaryKey"`
	Name      string `gorm:"unique;not null"`
	Type      string `gorm:"not null"` // e.g. "MySQL"
	Host      string `gorm:"not null"`
	Port      int    `gorm:"not null"`
	ProxyPort int    `gorm:"unique;not null"`
	CreatedAt time.Time
}

type AuditLog struct {
	ID            uint `gorm:"primaryKey"`
	DatabaseID    uint `gorm:"index"`
	ClientIP      string
	DBUser        string
	Query         string
	ExecutionTime float64
	Status        string
	CreatedAt     time.Time
}
