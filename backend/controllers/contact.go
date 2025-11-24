package controllers

import (
	"log"
	"net/http"
	"strings"

	"sata/backend/config"
	"sata/backend/middleware"
	"sata/backend/models"
	"sata/backend/services"

	"github.com/gin-gonic/gin"
)

var emailService *services.EmailService

func init() {
	emailService = services.NewEmailService()
}

// CreateContact handles contact form submissions
func CreateContact(c *gin.Context) {
	var req models.ContactRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Validate inputs for XSS attempts
	if !middleware.ValidateInput(req.Name) || !middleware.ValidateInput(req.Message) {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input detected"})
		return
	}

	// Sanitize inputs to prevent XSS
	sanitizedName := strings.TrimSpace(req.Name)
	sanitizedEmail := strings.TrimSpace(strings.ToLower(req.Email))
	sanitizedMessage := strings.TrimSpace(req.Message)

	// Additional length checks
	if len(sanitizedName) > 100 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Name is too long"})
		return
	}
	if len(sanitizedMessage) > 5000 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Message is too long"})
		return
	}

	contact := models.Contact{
		Name:      sanitizedName,
		Email:     sanitizedEmail,
		Message:   sanitizedMessage,
		Status:    "new",
		IPAddress: c.ClientIP(),
		UserAgent: c.GetHeader("User-Agent"),
	}

	if err := config.DB.Create(&contact).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create contact"})
		return
	}

	// Send email notification (async, don't block response)
	go func() {
		if err := emailService.SendContactNotification(contact.Name, contact.Email, contact.Message); err != nil {
			log.Printf("Failed to send email notification: %v", err)
		} else {
			log.Printf("Email notification sent for contact #%d", contact.ID)
		}
	}()

	c.JSON(http.StatusCreated, gin.H{
		"message": "Contact form submitted successfully",
		"id":      contact.ID,
	})
}

// GetContacts returns all contacts (admin only)
func GetContacts(c *gin.Context) {
	var contacts []models.Contact

	query := config.DB.Order("created_at DESC")

	// Filter by status
	if status := c.Query("status"); status != "" {
		query = query.Where("status = ?", status)
	}

	if err := query.Find(&contacts).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch contacts"})
		return
	}

	c.JSON(http.StatusOK, contacts)
}

// GetContact returns a single contact (admin only)
func GetContact(c *gin.Context) {
	id := c.Param("id")

	var contact models.Contact
	if err := config.DB.First(&contact, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Contact not found"})
		return
	}

	// Mark as read if it was new
	if contact.Status == "new" {
		contact.Status = "read"
		config.DB.Save(&contact)
	}

	c.JSON(http.StatusOK, contact)
}

// UpdateContactStatus updates contact status (admin only)
func UpdateContactStatus(c *gin.Context) {
	id := c.Param("id")

	var contact models.Contact
	if err := config.DB.First(&contact, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Contact not found"})
		return
	}

	var req struct {
		Status string `json:"status" binding:"required,oneof=new read replied"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	contact.Status = req.Status
	if err := config.DB.Save(&contact).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update status"})
		return
	}

	c.JSON(http.StatusOK, contact)
}

// DeleteContact deletes a contact (admin only)
func DeleteContact(c *gin.Context) {
	id := c.Param("id")

	if err := config.DB.Delete(&models.Contact{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete contact"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Contact deleted successfully"})
}
