-- MySQL Database Schema for Akankshya Realtor Website & CMS
CREATE DATABASE IF NOT EXISTS `realtor_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `realtor_db`;

-- Properties Table
CREATE TABLE IF NOT EXISTS `properties` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `slug` VARCHAR(255) NOT NULL UNIQUE,
    `price` DECIMAL(12, 2) NOT NULL,
    `address` VARCHAR(255) NOT NULL,
    `city` VARCHAR(100) NOT NULL,
    `state` VARCHAR(50) DEFAULT 'MI',
    `zip` VARCHAR(20) NOT NULL,
    `bedrooms` INT NOT NULL,
    `bathrooms` DECIMAL(3,1) NOT NULL,
    `sqft` INT NOT NULL,
    `property_type` VARCHAR(50) NOT NULL DEFAULT 'Single Family',
    `status` VARCHAR(50) NOT NULL DEFAULT 'Active',
    `listing_type` VARCHAR(50) NOT NULL DEFAULT 'For Sale',
    `featured` TINYINT(1) DEFAULT 0,
    `description` TEXT NOT NULL,
    `features` TEXT DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Property Images Table
CREATE TABLE IF NOT EXISTS `property_images` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `property_id` INT NOT NULL,
    `image_url` VARCHAR(500) NOT NULL,
    `is_primary` TINYINT(1) DEFAULT 0,
    `sort_order` INT DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`property_id`) REFERENCES `properties`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Testimonials Table
CREATE TABLE IF NOT EXISTS `testimonials` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `client_name` VARCHAR(150) NOT NULL,
    `location` VARCHAR(150) NOT NULL,
    `transaction_type` VARCHAR(100) DEFAULT 'Bought Home',
    `rating` INT DEFAULT 5,
    `quote` TEXT NOT NULL,
    `full_review` TEXT DEFAULT NULL,
    `client_avatar` VARCHAR(500) DEFAULT NULL,
    `featured` TINYINT(1) DEFAULT 1,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Site Settings CMS Table
CREATE TABLE IF NOT EXISTS `site_settings` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `setting_key` VARCHAR(100) NOT NULL UNIQUE,
    `setting_value` TEXT NOT NULL,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Blog Posts Table
CREATE TABLE IF NOT EXISTS `blogs` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `slug` VARCHAR(255) NOT NULL UNIQUE,
    `category` VARCHAR(100) NOT NULL,
    `excerpt` TEXT NOT NULL,
    `content` LONGTEXT NOT NULL,
    `author` VARCHAR(100) DEFAULT 'Akankshya',
    `read_time` VARCHAR(50) DEFAULT '5 min read',
    `cover_image` VARCHAR(500) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Contact Inquiries & Tour Requests Table
CREATE TABLE IF NOT EXISTS `inquiries` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `full_name` VARCHAR(150) NOT NULL,
    `email` VARCHAR(150) NOT NULL,
    `phone` VARCHAR(50) NOT NULL,
    `inquiry_type` VARCHAR(50) DEFAULT 'Buy',
    `property_id` INT DEFAULT NULL,
    `preferred_time` VARCHAR(100) DEFAULT NULL,
    `message` TEXT NOT NULL,
    `status` VARCHAR(50) DEFAULT 'New',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
