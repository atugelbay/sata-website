package controllers

import (
	"net/http"

	"sata/backend/config"
	"sata/backend/models"

	"github.com/gin-gonic/gin"
)

// GetProjects returns all projects
func GetProjects(c *gin.Context) {
	var projects []models.Project

	query := config.DB.Order("\"order\" ASC, created_at DESC")

	// Filter by featured
	if featured := c.Query("featured"); featured == "true" {
		query = query.Where("featured = ?", true)
	}

	if err := query.Find(&projects).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch projects"})
		return
	}

	c.JSON(http.StatusOK, projects)
}

// GetProject returns a single project by ID
func GetProject(c *gin.Context) {
	id := c.Param("id")

	var project models.Project
	if err := config.DB.First(&project, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Project not found"})
		return
	}

	c.JSON(http.StatusOK, project)
}

// CreateProject creates a new project (admin only)
func CreateProject(c *gin.Context) {
	var req models.CreateProjectRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	project := models.Project{
		Title:       req.Title,
		Description: req.Description,
		ImageURL:    req.ImageURL,
		ProjectURL:  req.ProjectURL,
		Tags:        req.Tags,
		Featured:    req.Featured,
		Order:       req.Order,
	}

	if err := config.DB.Create(&project).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create project"})
		return
	}

	c.JSON(http.StatusCreated, project)
}

// UpdateProject updates a project (admin only)
func UpdateProject(c *gin.Context) {
	id := c.Param("id")

	var project models.Project
	if err := config.DB.First(&project, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Project not found"})
		return
	}

	var updates models.CreateProjectRequest
	if err := c.ShouldBindJSON(&updates); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	project.Title = updates.Title
	project.Description = updates.Description
	project.ImageURL = updates.ImageURL
	project.ProjectURL = updates.ProjectURL
	project.Tags = updates.Tags
	project.Featured = updates.Featured
	project.Order = updates.Order

	if err := config.DB.Save(&project).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update project"})
		return
	}

	c.JSON(http.StatusOK, project)
}

// DeleteProject deletes a project (admin only)
func DeleteProject(c *gin.Context) {
	id := c.Param("id")

	if err := config.DB.Delete(&models.Project{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete project"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Project deleted successfully"})
}
