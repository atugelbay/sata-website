package services

import (
	"fmt"
	"os"
	"strconv"

	"gopkg.in/gomail.v2"
)

type EmailService struct {
	dialer *gomail.Dialer
	from   string
	to     string
}

func NewEmailService() *EmailService {
	smtpHost := os.Getenv("SMTP_HOST")
	smtpPortStr := os.Getenv("SMTP_PORT")
	smtpUser := os.Getenv("SMTP_USER")
	smtpPass := os.Getenv("SMTP_PASS")
	emailFrom := os.Getenv("EMAIL_FROM")
	emailTo := os.Getenv("EMAIL_TO")

	// Default values
	if smtpHost == "" {
		smtpHost = "smtp.gmail.com"
	}
	if smtpPortStr == "" {
		smtpPortStr = "587"
	}
	if emailFrom == "" {
		emailFrom = smtpUser
	}

	smtpPort, _ := strconv.Atoi(smtpPortStr)

	dialer := gomail.NewDialer(smtpHost, smtpPort, smtpUser, smtpPass)

	return &EmailService{
		dialer: dialer,
		from:   emailFrom,
		to:     emailTo,
	}
}

func (s *EmailService) SendContactNotification(name, email, message string) error {
	m := gomail.NewMessage()
	m.SetHeader("From", s.from)
	m.SetHeader("To", s.to)
	m.SetHeader("Subject", "Новая заявка с сайта DVIZHNYAK")

	body := fmt.Sprintf(`
		<h2>Новая заявка с сайта</h2>
		<p><strong>Имя:</strong> %s</p>
		<p><strong>Email:</strong> %s</p>
		<p><strong>Сообщение:</strong></p>
		<p>%s</p>
	`, name, email, message)

	m.SetBody("text/html", body)

	// Send email
	if err := s.dialer.DialAndSend(m); err != nil {
		return fmt.Errorf("failed to send email: %w", err)
	}

	return nil
}
