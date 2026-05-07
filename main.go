package main

import (
	"context"
	"embed"
	"fmt"
	"guardiango/backend/repository"
	"guardiango/backend/service"

	"github.com/wailsapp/wails/v2"
	"github.com/wailsapp/wails/v2/pkg/options"
	"github.com/wailsapp/wails/v2/pkg/options/assetserver"
)

//go:embed all:frontend/dist
var assets embed.FS

func main() {
	app := NewApp()
	dbService := service.NewDatabaseService()
	logService := service.NewLogService()

	err := wails.Run(&options.App{
		Title:  "hamguard",
		Width:  1024,
		Height: 768,
		AssetServer: &assetserver.Options{
			Assets: assets,
		},
		BackgroundColour: &options.RGBA{R: 27, G: 38, B: 54, A: 1},
		OnStartup: func(ctx context.Context) {
			app.startup(ctx)
			dbService.SetContext(ctx)
			logService.SetContext(ctx)
			err := repository.InitDB("hamguard.db")
			if err != nil {
				fmt.Println("DB Init Error:", err)
			}
		},
		Bind: []interface{}{
			app,
			dbService,
			logService,
		},
	})

	if err != nil {
		println("Error:", err.Error())
	}
}
