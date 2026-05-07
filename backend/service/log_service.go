package service

import (
	"context"
	"guardiango/backend/models"
	"guardiango/backend/repository"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

var globalLogService *LogService

type LogService struct {
	ctx context.Context
}

func NewLogService() *LogService {
	s := &LogService{}
	globalLogService = s
	return s
}

func (s *LogService) SetContext(ctx context.Context) {
	s.ctx = ctx
}

func GetGlobalLogService() *LogService {
	return globalLogService
}

func (s *LogService) RecordAndEmit(dbID uint, clientIP string, dbUser string, query string) {
	if repository.DB == nil {
		return
	}
	logEntry := models.AuditLog{
		DatabaseID:    dbID,
		ClientIP:      clientIP,
		DBUser:        dbUser,
		Query:         query,
		ExecutionTime: 0,
		Status:        "SUCCESS",
	}

	repository.DB.Create(&logEntry)

	if s.ctx != nil {
		runtime.EventsEmit(s.ctx, "NewAuditLog", logEntry)
	}
}

func (s *LogService) GetLogs(limit int, offset int) ([]models.AuditLog, error) {
	if repository.DB == nil {
		return []models.AuditLog{}, nil
	}
	var logs []models.AuditLog
	result := repository.DB.Order("created_at desc").Limit(limit).Offset(offset).Find(&logs)
	if result.Error != nil {
		return nil, result.Error
	}
	return logs, nil
}
