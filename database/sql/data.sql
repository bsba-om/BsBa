-- BSBA System Database Dump
-- Generated for XAMPP phpMyAdmin import

-- Create database
CREATE DATABASE IF NOT EXISTS `bsba_system` DEFAULT CHARACTER SET utf8 COLLATE utf8_general_ci;
USE `bsba_system`;

-- Table structure for table `users`
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','program_head','instructor') NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- Table structure for table `instructors`
CREATE TABLE `instructors` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `department` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `instructors_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- Table structure for table `program_heads`
CREATE TABLE `program_heads` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `department` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `program_heads_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- Table structure for table `evaluations`
CREATE TABLE `evaluations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `instructor_id` int(11) DEFAULT NULL,
  `program_head_id` int(11) DEFAULT NULL,
  `rating` int(11) DEFAULT NULL,
  `comments` text,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `instructor_id` (`instructor_id`),
  KEY `program_head_id` (`program_head_id`),
  CONSTRAINT `evaluations_ibfk_1` FOREIGN KEY (`instructor_id`) REFERENCES `instructors` (`id`),
  CONSTRAINT `evaluations_ibfk_2` FOREIGN KEY (`program_head_id`) REFERENCES `program_heads` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- Dumping data for table `users`
INSERT INTO `users` (`id`, `email`, `password`, `role`, `created_at`) VALUES
(1, 'admin@bsba.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', '2026-04-03 11:17:31'),
(2, 'programhead@bsba.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'program_head', '2026-04-03 11:17:31'),
(3, 'instructor@bsba.edu', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'instructor', '2026-04-03 11:17:31');

-- Dumping data for table `instructors`
INSERT INTO `instructors` (`id`, `user_id`, `name`, `department`) VALUES
(1, 3, 'John Doe', 'Computer Science');

-- Dumping data for table `program_heads`
INSERT INTO `program_heads` (`id`, `user_id`, `name`, `department`) VALUES
(1, 2, 'Jane Smith', 'Computer Science');

-- Dumping data for table `evaluations`
INSERT INTO `evaluations` (`id`, `instructor_id`, `program_head_id`, `rating`, `comments`, `created_at`) VALUES
(1, 1, 1, 5, 'Excellent performance', '2026-04-03 11:17:31');