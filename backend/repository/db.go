package repository

import (
	"log"
	"os"
	"path/filepath"

	"guardiango/backend/models"

	"github.com/glebarez/sqlite"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

var DB *gorm.DB

func InitDB(dbPath string) error {
	// Ensure directory exists
	dir := filepath.Dir(dbPath)
	if err := os.MkdirAll(dir, 0755); err != nil {
		return err
	}

	db, err := gorm.Open(sqlite.Open(dbPath+"?_journal_mode=WAL"), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Info),
	})
	if err != nil {
		return err
	}

	// Migrate schemas
	err = db.AutoMigrate(&models.TargetDatabase{}, &models.AuditLog{})
	if err != nil {
		return err
	}

	DB = db
	log.Println("Database initialized successfully at", dbPath)
	return nil
}
