package models

import "time"

type Contact struct {
	ID        uint      `gorm:"primarykey" json:"id"`
	Name      string    `gorm:"not null" json:"name" binding:"required"`
	Email     string    `gorm:"not null" json:"email" binding:"required,email"`
	Message   string    `gorm:"not null" json:"message" binding:"required"`
	Status    string    `gorm:"default:'new'" json:"status"` // new, read, replied
	IPAddress string    `json:"ip_address"`
	UserAgent string    `json:"user_agent"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type ContactRequest struct {
	Name    string `json:"name" binding:"required"`
	Email   string `json:"email" binding:"required,email"`
	Message string `json:"message" binding:"required,min=10"`
}
