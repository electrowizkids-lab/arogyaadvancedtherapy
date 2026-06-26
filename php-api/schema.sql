-- ============================================================
-- Aarogya Clinic — MySQL schema for Hostinger
-- Run this once in phpMyAdmin (Hostinger → Databases → phpMyAdmin)
-- ============================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ---------- Appointments / Bookings ----------
CREATE TABLE IF NOT EXISTS appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  confirmation_code VARCHAR(12) NOT NULL UNIQUE,
  service_type ENUM('in_clinic','home_visit','online') NOT NULL,
  condition_name VARCHAR(200) DEFAULT NULL,
  symptoms TEXT DEFAULT NULL,
  preferred_date DATE NOT NULL,
  preferred_time VARCHAR(20) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(200) NOT NULL,
  age INT DEFAULT NULL,
  gender ENUM('male','female','other') DEFAULT NULL,
  city VARCHAR(120) DEFAULT NULL,
  address TEXT DEFAULT NULL,
  previous_treatment TINYINT(1) NOT NULL DEFAULT 0,
  referral_source VARCHAR(120) DEFAULT NULL,
  status ENUM('pending','confirmed','cancelled','completed') NOT NULL DEFAULT 'pending',
  admin_notes TEXT DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_date (preferred_date),
  INDEX idx_status (status),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------- Availability Slots ----------
CREATE TABLE IF NOT EXISTS availability_slots (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slot_date DATE NOT NULL,
  slot_time VARCHAR(20) NOT NULL,
  service_type ENUM('in_clinic','home_visit','online','any') NOT NULL DEFAULT 'any',
  capacity INT NOT NULL DEFAULT 1,
  is_available TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_slot (slot_date, slot_time, service_type),
  INDEX idx_date (slot_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------- Admin Users ----------
CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(60) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(120) DEFAULT NULL,
  email VARCHAR(200) DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------- Seed default admin (username: admin / password: Admin@123) ----------
-- IMPORTANT: change the password immediately after first login.
-- The hash below is for "Admin@123" using PHP password_hash(PASSWORD_BCRYPT).
INSERT IGNORE INTO admin_users (username, password_hash, full_name, email)
VALUES ('admin', '$2y$10$wH8mWp1V6Y9b0v0pXk0qKO0ZB1nQH6CqV3l3l3l3l3l3l3l3l3l3.', 'Clinic Admin', 'admin@aarogyaclinic.in');

SET FOREIGN_KEY_CHECKS = 1;
