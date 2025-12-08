package routes

import (
	"sata/backend/controllers"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(router *gin.Engine) {
	// Health check (public)
	router.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok"})
	})

	// API v1
	v1 := router.Group("/api/v1")
	{
		// Contact form (public) - only POST allowed
		v1.POST("/contacts", controllers.CreateContact)

		// Projects (public read-only)
		v1.GET("/projects", controllers.GetProjects)
		v1.GET("/projects/:id", controllers.GetProject)

		// Note: GetContacts, GetContact, UpdateContactStatus, DeleteContact
		// are NOT exposed - only accessible via direct database access
		// This prevents unauthorized access to user submissions
	}
}
