-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 18, 2025 at 05:06 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `cloudtrack_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `id` int(11) NOT NULL,
  `session_id` varchar(64) NOT NULL,
  `role` enum('user','assistant','system') NOT NULL,
  `message` mediumtext NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `messages`
--

INSERT INTO `messages` (`id`, `session_id`, `role`, `message`, `created_at`) VALUES
(1, 'ae443225-9a0c-4036-8626-de256293b226', 'user', 'hi', '2025-08-15 18:51:41'),
(2, 'ae443225-9a0c-4036-8626-de256293b226', 'assistant', 'Sorry, I couldn’t reach the AI engine right now.', '2025-08-15 18:51:48'),
(3, 'ae443225-9a0c-4036-8626-de256293b226', 'user', 'why', '2025-08-15 18:51:53'),
(4, 'ae443225-9a0c-4036-8626-de256293b226', 'assistant', 'Sorry, the product catalog isn’t available right now. Please try again later.', '2025-08-15 18:51:53'),
(5, 'ae443225-9a0c-4036-8626-de256293b226', 'user', 'know the address', '2025-08-15 18:52:10'),
(6, 'ae443225-9a0c-4036-8626-de256293b226', 'assistant', 'Sorry, the product catalog isn’t available right now. Please try again later.', '2025-08-15 18:52:10'),
(7, '33edf1aa-f3a3-443d-a589-45f7453a0860', 'user', 'pen availabe?', '2025-08-15 18:55:04'),
(8, '33edf1aa-f3a3-443d-a589-45f7453a0860', 'assistant', 'Sorry, the product catalog isn’t available right now. Please try again later.', '2025-08-15 18:55:04'),
(9, '33edf1aa-f3a3-443d-a589-45f7453a0860', 'user', 'hi', '2025-08-15 19:29:42'),
(10, '33edf1aa-f3a3-443d-a589-45f7453a0860', 'assistant', 'Sorry, I couldn’t reach the AI engine right now.', '2025-08-15 19:29:54'),
(11, '33edf1aa-f3a3-443d-a589-45f7453a0860', 'user', 'hi', '2025-08-17 07:11:18'),
(12, '33edf1aa-f3a3-443d-a589-45f7453a0860', 'assistant', 'Sorry, I couldn’t reach the AI engine right now.', '2025-08-17 07:11:28'),
(13, '33edf1aa-f3a3-443d-a589-45f7453a0860', 'user', 'available', '2025-08-17 07:11:31'),
(14, '33edf1aa-f3a3-443d-a589-45f7453a0860', 'assistant', 'Sorry, the product catalog isn’t available right now. Please try again later.', '2025-08-17 07:11:31');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `stock_quantity` int(11) NOT NULL DEFAULT 0,
  `category` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `description`, `price`, `stock_quantity`, `category`, `created_at`) VALUES
(1, 'Bluetooth Speaker', 'Portable waterproof Bluetooth speaker.', 35.50, 200, 'Audio', '2025-07-13 16:14:09'),
(2, 'USB-C Hub', '7-in-1 USB-C Hub with HDMI and USB 3.0 ports.', 25.00, 10, 'Accessories', '2025-07-13 16:14:09'),
(3, 'Pen', 'Erasable pen', 25.00, 100, 'Sationary', '2025-07-13 16:26:40'),
(4, 'Pencil', '2B pencil', 54.00, 20, 'Stationary', '2025-07-15 14:37:42'),
(8, 'Notebook', 'Hearts Notebook', 150.00, 50, 'Stationary', '2025-07-27 17:46:55'),
(9, 'Drawing Book', 'Hearts Drawing Book 100 pages', 200.00, 150, 'Stationary', '2025-08-14 18:24:33');

-- --------------------------------------------------------

--
-- Table structure for table `product_suppliers`
--

CREATE TABLE `product_suppliers` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `supplier_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `product_suppliers`
--

INSERT INTO `product_suppliers` (`id`, `product_id`, `supplier_id`) VALUES
(1, 1, 1),
(5, 1, 3),
(2, 2, 1),
(3, 3, 2),
(6, 3, 3),
(4, 4, 2);

-- --------------------------------------------------------

--
-- Table structure for table `restocks`
--

CREATE TABLE `restocks` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `supplier_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `delivery_date` date NOT NULL,
  `status` enum('Processing','Shipped','Delivered') NOT NULL DEFAULT 'Processing',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `restocks`
--

INSERT INTO `restocks` (`id`, `product_id`, `supplier_id`, `quantity`, `delivery_date`, `status`, `created_at`) VALUES
(1, 1, 1, 50, '2025-07-20', 'Delivered', '2025-08-14 18:19:06'),
(2, 2, 1, 30, '2025-07-25', 'Processing', '2025-08-14 18:19:06'),
(3, 3, 2, 75, '2025-07-28', 'Shipped', '2025-08-14 18:19:06');

-- --------------------------------------------------------

--
-- Table structure for table `suppliers`
--

CREATE TABLE `suppliers` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `contact_info` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `suppliers`
--

INSERT INTO `suppliers` (`id`, `name`, `contact_info`, `created_at`) VALUES
(1, 'Supplier A', 'contact@suppliera.com', '2025-08-14 18:18:26'),
(2, 'Supplier B', 'contact@supplierb.com', '2025-08-14 18:18:26'),
(3, 'Supplier C', 'contact@supplierc.com', '2025-08-14 18:18:26');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`) VALUES
(11, 'karem', 'karem12@gmail.com', '$2y$10$jEdL0qUX.ki6B3u21QCUEe6rcPZyv8PMJqqcuhfZadMQChH/3Wnoq', 'staff'),
(12, 'rahim', 'rahim@mail.com', '$2y$10$1zDvw/etMN2RSzuTKFXr4epYGbt7LnADsgMAbOtJ4dFowJoO4E.JO', 'staff'),
(13, 'kamrul', 'karum@mail.com', '$2y$10$2Vl4wdNMz/EYKhh3kN0bRuOxoHi2.xs8q07OBNQ/vInU2p3WJrQKm', 'staff'),
(14, 'Hamim', 'hamim@mail.com', '$2y$10$rHeyW9xRQjgSIAUzVFa.uue6c.jjeS69mblHKVUrqFQUTOg4ZLA22', 'admin'),
(15, 'Rony', 'Rony@mail.com', '$2y$10$VQVCSxAKoVOO8v2IhZQa7OheW6SlgG.E6DiQh/1iN4DJUx9M85ds6', 'staff'),
(16, 'jony', 'jony@mail.com', '$2y$10$8wLFd3LJqs04zQC0JXv1aeh4yGb/misHudVGadsie4E2t/3k2zlo.', 'customer'),
(17, 'Karim', 'karim@mail.com', '$2y$10$.rJcUOg4p0zUZEbTOeA7x.NQQOhynn2OD.3DpaEKTrGluCMbXvGyi', 'staff');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `session_id` (`session_id`,`created_at`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `restocks`
--
ALTER TABLE `restocks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_restocks_product` (`product_id`),
  ADD KEY `fk_restocks_supplier` (`supplier_id`);

--
-- Indexes for table `suppliers`
--
ALTER TABLE `suppliers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `messages`
--
ALTER TABLE `messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `restocks`
--
ALTER TABLE `restocks`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `suppliers`
--
ALTER TABLE `suppliers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `restocks`
--
ALTER TABLE `restocks`
  ADD CONSTRAINT `fk_restocks_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_restocks_supplier` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
