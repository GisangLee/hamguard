package service

import (
	"context"
	"fmt"
	"guardiango/backend/models"
	"guardiango/backend/proxy"
	"guardiango/backend/repository"
)

type DatabaseService struct {
	ctx context.Context
}

func NewDatabaseService() *DatabaseService {
	return &DatabaseService{}
}

func (s *DatabaseService) SetContext(ctx context.Context) {
	s.ctx = ctx
}

type CreateDBReq struct {
	Name      string `json:"name"`
	Type      string `json:"type"`
	Host      string `json:"host"`
	Port      int    `json:"port"`
	ProxyPort int    `json:"proxyPort"`
}

func (s *DatabaseService) AddDatabase(req CreateDBReq) (*models.TargetDatabase, error) {
	if repository.DB == nil {
		return nil, fmt.Errorf("database not initialized")
	}
	db := models.TargetDatabase{
		Name:      req.Name,
		Type:      req.Type,
		Host:      req.Host,
		Port:      req.Port,
		ProxyPort: req.ProxyPort,
	}
	result := repository.DB.Create(&db)
	if result.Error != nil {
		return nil, result.Error
	}
	return &db, nil
}

func (s *DatabaseService) GetDatabases() ([]models.TargetDatabase, error) {
	if repository.DB == nil {
		return []models.TargetDatabase{}, nil
	}
	var databases []models.TargetDatabase
	result := repository.DB.Find(&databases)
	if result.Error != nil {
		return nil, result.Error
	}
	return databases, nil
}

func (s *DatabaseService) DeleteDatabase(id uint) error {
	if repository.DB == nil {
		return fmt.Errorf("database not initialized")
	}

	s.StopProxy(id)

	if err := repository.DB.Where("database_id = ?", id).Delete(&models.AuditLog{}).Error; err != nil {
		return err
	}

	if err := repository.DB.Delete(&models.TargetDatabase{}, id).Error; err != nil {
		return err
	}

	return nil
}

func (s *DatabaseService) DeleteDatabases(ids []uint) error {
	if repository.DB == nil {
		return fmt.Errorf("database not initialized")
	}
	if len(ids) == 0 {
		return nil
	}

	// 1. Stop all proxies for given IDs
	for _, id := range ids {
		s.StopProxy(id)
	}

	// 2. Delete related AuditLogs
	if err := repository.DB.Where("database_id IN ?", ids).Delete(&models.AuditLog{}).Error; err != nil {
		return err
	}

	// 3. Delete TargetDatabases
	if err := repository.DB.Where("id IN ?", ids).Delete(&models.TargetDatabase{}).Error; err != nil {
		return err
	}

	return nil
}

var proxies = make(map[uint]*proxy.ProxyServer)

// GetRunningProxies returns IDs of databases with active proxies.
func (s *DatabaseService) GetRunningProxies() []uint {
	ids := make([]uint, 0, len(proxies))
	for id := range proxies {
		ids = append(ids, id)
	}
	return ids
}

func (s *DatabaseService) StartProxy(dbId uint) error {
	var db models.TargetDatabase
	if err := repository.DB.First(&db, dbId).Error; err != nil {
		return err
	}

	onQuery := func(id uint, ip string, dbUser string, query string) {
		GetGlobalLogService().RecordAndEmit(id, ip, dbUser, query)
	}

	srv := proxy.NewProxyServer(db.ID, db.Type, db.Host, db.Port, db.ProxyPort, onQuery)
	if err := srv.Start(); err != nil {
		return err
	}
	proxies[db.ID] = srv
	return nil
}

func (s *DatabaseService) StopProxy(dbId uint) error {
	if srv, ok := proxies[dbId]; ok {
		srv.Stop()
		delete(proxies, dbId)
	}
	return nil
}
