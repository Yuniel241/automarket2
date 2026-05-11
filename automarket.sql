-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1:3306
-- Généré le : lun. 11 mai 2026 à 23:20
-- Version du serveur : 9.1.0
-- Version de PHP : 8.3.14

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `automarket`
--

-- --------------------------------------------------------

--
-- Structure de la table `conversations`
--

DROP TABLE IF EXISTS `conversations`;
CREATE TABLE IF NOT EXISTS `conversations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  `listingId` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `conversations_listingId_fkey` (`listingId`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `conversations`
--

INSERT INTO `conversations` (`id`, `createdAt`, `updatedAt`, `listingId`) VALUES
(1, '2026-03-05 23:31:39.570', '2026-03-08 09:21:51.410', 1),
(2, '2026-03-07 07:56:07.536', '2026-03-15 01:10:54.100', 2),
(3, '2026-03-08 09:17:24.546', '2026-03-09 12:05:15.181', 3);

-- --------------------------------------------------------

--
-- Structure de la table `images`
--

DROP TABLE IF EXISTS `images`;
CREATE TABLE IF NOT EXISTS `images` (
  `id` int NOT NULL AUTO_INCREMENT,
  `url` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `filename` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `isPrimary` tinyint(1) NOT NULL DEFAULT '0',
  `order` int NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `listingId` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `images_listingId_fkey` (`listingId`)
) ENGINE=MyISAM AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `images`
--

INSERT INTO `images` (`id`, `url`, `filename`, `isPrimary`, `order`, `createdAt`, `listingId`) VALUES
(1, '/uploads/1772753205786-1.jpg', '1772753205786-1.jpg', 1, 0, '2026-03-05 23:26:45.806', 1),
(2, '/uploads/1772753205790-1.webp', '1772753205790-1.webp', 0, 1, '2026-03-05 23:26:45.806', 1),
(3, '/uploads/1772753205798-1.webp', '1772753205798-1.webp', 0, 2, '2026-03-05 23:26:45.806', 1),
(4, '/uploads/1772753893362-2.jpg', '1772753893362-2.jpg', 1, 0, '2026-03-05 23:38:13.375', 2),
(5, '/uploads/1772935182672-1.jpg', '1772935182672-1.jpg', 1, 0, '2026-03-08 01:59:42.689', 3),
(6, '/uploads/1772935182673-1.jpeg', '1772935182673-1.jpeg', 0, 1, '2026-03-08 01:59:42.689', 3),
(7, '/uploads/1772935182675-1.jpg', '1772935182675-1.jpg', 0, 2, '2026-03-08 01:59:42.689', 3);

-- --------------------------------------------------------

--
-- Structure de la table `listings`
--

DROP TABLE IF EXISTS `listings`;
CREATE TABLE IF NOT EXISTS `listings` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `price` decimal(12,0) NOT NULL,
  `currency` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'XOF',
  `status` enum('ACTIVE','SOLD','RENTED','PAUSED','DELETED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `listingType` enum('VENTE','LOCATION_COURTE','LOCATION_LONGUE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'VENTE',
  `brand` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `model` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `year` int NOT NULL,
  `mileage` int NOT NULL,
  `fuel` enum('ESSENCE','DIESEL','ELECTRIQUE','HYBRIDE','GPL','AUTRE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `transmission` enum('MANUELLE','AUTOMATIQUE','SEMI_AUTOMATIQUE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `condition` enum('NEUF','TRES_BON','BON','CORRECT','PIECES') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'BON',
  `color` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `doors` int DEFAULT NULL,
  `seats` int DEFAULT NULL,
  `power` int DEFAULT NULL,
  `city` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `country` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'CI',
  `videoUrl` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  `views` int NOT NULL DEFAULT '0',
  `userId` int NOT NULL,
  `pricePeriod` enum('PER_DAY','PER_WEEK','PER_MONTH') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `listings_brand_idx` (`brand`),
  KEY `listings_model_idx` (`model`),
  KEY `listings_year_idx` (`year`),
  KEY `listings_price_idx` (`price`),
  KEY `listings_city_idx` (`city`),
  KEY `listings_country_idx` (`country`),
  KEY `listings_status_idx` (`status`),
  KEY `listings_listingType_idx` (`listingType`),
  KEY `listings_userId_idx` (`userId`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `listings`
--

INSERT INTO `listings` (`id`, `title`, `description`, `price`, `currency`, `status`, `listingType`, `brand`, `model`, `year`, `mileage`, `fuel`, `transmission`, `condition`, `color`, `doors`, `seats`, `power`, `city`, `country`, `videoUrl`, `createdAt`, `updatedAt`, `views`, `userId`, `pricePeriod`) VALUES
(1, 'Mercedes-AMG GT 63 Coupé 2024', 'C\'est une voiture de sport neuve pour 2024, équipée d\'un moteur V8 biturbo de 4,0 litres. Le modèle GT 63 développe 585 chevaux et est doté de la transmission intégrale 4Matic+. C\'est un véhicule puissant et luxueux.', 8000, 'XAF', 'ACTIVE', 'LOCATION_LONGUE', 'Mercedes', 'Mercedes-AMG GT 63', 2024, 0, 'HYBRIDE', 'SEMI_AUTOMATIQUE', 'TRES_BON', 'Gris métalisé', NULL, 2, NULL, 'Libreville', 'GA', 'https://youtube.com/shorts/rhinIHno51E?si=3vNWHrE-6bdQv9I-', '2026-03-05 23:26:45.802', '2026-03-16 01:50:47.104', 80, 1, NULL),
(2, 'ZERRhttps://youtube.com/short', 'azertyuiopoiuytds dfghjazertyuiopoiuytds dfghjazertyuiopoiuytds dfghjazertyuiopoiuytds dfghjazertyuiopoiuytds dfghjazertyuiopoiuytds dfghjazertyuiopoiuytds dfghj', 35000, 'XAF', 'ACTIVE', 'LOCATION_COURTE', 'ZER', 'ZER TRE', 2026, 10, 'DIESEL', 'AUTOMATIQUE', 'TRES_BON', 'Bleu', NULL, 5, NULL, 'Libreville', 'GA', 'https://youtube.com/shorts/rhinIHno51E?si=3vNWHrE-6bdQv9I-', '2026-03-05 23:38:13.372', '2026-03-16 01:51:02.587', 116, 2, NULL),
(3, 'L\'Avatr 12 se montre : jusqu\'à 578 ch et 700 km d\'autonomie pour ce coupé EV', 'Avatr, la joint-venture automobile chinoise entre Changan, CATL et Huawei, a dévoilé lors du Salon de Munich, en Allemagne, le deuxième véhicule électrique de sa gamme, marquant ainsi l\'entrée du constructeur sur le marché européen.\r\n\r\nBaptisé Avatr 12 (un-deux), ce coupé quatre portes élégant ressemble à une berline mais dispose en fait d\'un hayon à l\'arrière. Mesurant 5 mètres de long, 2 m de large et 1,46 m de haut, l\'Avatr 12 a un empattement de 3 m et est disponible avec deux groupes motopropulseurs, tous deux utilisant une batterie cell-to-pack au lithium-ion ternaire de CATL.', 225000, 'XAF', 'ACTIVE', 'LOCATION_COURTE', 'Avatr', 'Avatr 12', 2025, 100, 'ELECTRIQUE', 'AUTOMATIQUE', 'TRES_BON', 'Beige', NULL, 4, NULL, 'Libreville', 'GA', 'https://youtube.com/shorts/f5QrSg3KL1Y?si=3W9xhXUq77JbkWRH', '2026-03-08 01:59:42.684', '2026-03-16 01:52:08.653', 134, 1, 'PER_DAY');

-- --------------------------------------------------------

--
-- Structure de la table `messages`
--

DROP TABLE IF EXISTS `messages`;
CREATE TABLE IF NOT EXISTS `messages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `isRead` tinyint(1) NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `conversationId` int NOT NULL,
  `senderId` int NOT NULL,
  `receiverId` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `messages_conversationId_idx` (`conversationId`),
  KEY `messages_senderId_idx` (`senderId`),
  KEY `messages_receiverId_idx` (`receiverId`)
) ENGINE=MyISAM AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `messages`
--

INSERT INTO `messages` (`id`, `content`, `isRead`, `createdAt`, `conversationId`, `senderId`, `receiverId`) VALUES
(1, 'Yo', 1, '2026-03-08 00:52:39.775', 1, 1, 2),
(2, 'Elle est à combien la voiture genre le dernier prix ?', 1, '2026-03-08 00:53:27.413', 1, 2, 1),
(3, '75 battons pas moins', 1, '2026-03-08 00:54:04.826', 1, 1, 2),
(4, 'Je peux avoir 70 pour Lundi tu dis quoi ?', 1, '2026-03-08 00:54:33.196', 1, 2, 1),
(5, '???', 1, '2026-03-08 01:00:42.439', 1, 2, 1),
(6, 'Laisse moi voir je te reviens au plus tard dans la soirée', 1, '2026-03-08 01:01:33.258', 1, 1, 2),
(7, 'Ok boss', 1, '2026-03-08 01:09:58.463', 1, 2, 1),
(8, 'à plus', 1, '2026-03-08 01:10:03.397', 1, 2, 1),
(9, 'C\'est encore toi', 1, '2026-03-08 01:11:28.174', 2, 1, 2),
(10, 'Oui comme tu vois là', 1, '2026-03-08 01:12:01.795', 2, 2, 1),
(11, 'Bonjour vous ne m\'avez plus recontacté', 1, '2026-03-08 09:18:10.783', 1, 2, 1),
(12, 'Ah oui c\'est vrai', 1, '2026-03-08 09:18:56.720', 1, 1, 2),
(13, 'Finalement c\'est bon on se vois lundi à l\'agence.', 1, '2026-03-08 09:19:20.826', 1, 1, 2),
(14, 'Ok merci, bonne journée', 1, '2026-03-08 09:21:02.802', 1, 2, 1),
(15, '👍', 1, '2026-03-08 09:21:51.409', 1, 1, 2),
(16, 'Bonjour je veux la voiture', 1, '2026-03-09 12:04:33.012', 3, 2, 1),
(17, 'Ok', 1, '2026-03-09 12:05:15.180', 3, 1, 2),
(18, 'ok', 1, '2026-03-15 01:10:54.100', 2, 1, 2);

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `firstName` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `lastName` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `whatsapp` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `messenger` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `city` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `country` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT 'CI',
  `bio` text COLLATE utf8mb4_unicode_ci,
  `avatar` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `slug` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `isVerified` tinyint(1) NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_key` (`email`),
  UNIQUE KEY `users_slug_key` (`slug`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `email`, `password`, `firstName`, `lastName`, `phone`, `whatsapp`, `messenger`, `city`, `country`, `bio`, `avatar`, `slug`, `isVerified`, `createdAt`, `updatedAt`) VALUES
(1, 'axelmoellet594@gmail.com', '$2a$12$3TzHqUpOKx5hrzfrZ0gTeuxz/taRxDoUw3LVTZIL2Rp/RChbvymue', 'Axel', 'NZAOU', '+241 76593625', '+241 76593625', '', 'Libreville', 'GA', '', '/uploads/1772935705930-1.jpg', 'axel-nzaou-libreville', 0, '2026-03-05 23:22:51.058', '2026-03-08 02:08:25.952'),
(2, 'yaxel7300@gmail.com', '$2a$12$skpPXSI43qZXVPd4WQmY7eGZfqDWPF6IIqQdXVqVbpMqeDmOOFH.6', 'axel', 'y', '+241 76593625', '+241 76593625', '', 'Libreville', 'GA', '', '/uploads/1772934022401-2.webp', 'axel-y-libreville', 0, '2026-03-05 23:31:24.934', '2026-03-08 01:40:22.416');

-- --------------------------------------------------------

--
-- Structure de la table `_conversationparticipants`
--

DROP TABLE IF EXISTS `_conversationparticipants`;
CREATE TABLE IF NOT EXISTS `_conversationparticipants` (
  `A` int NOT NULL,
  `B` int NOT NULL,
  UNIQUE KEY `_ConversationParticipants_AB_unique` (`A`,`B`),
  KEY `_ConversationParticipants_B_index` (`B`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `_conversationparticipants`
--

INSERT INTO `_conversationparticipants` (`A`, `B`) VALUES
(1, 1),
(1, 2),
(2, 1),
(2, 2),
(3, 1),
(3, 2);

-- --------------------------------------------------------

--
-- Structure de la table `_prisma_migrations`
--

DROP TABLE IF EXISTS `_prisma_migrations`;
CREATE TABLE IF NOT EXISTS `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int UNSIGNED NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('1e8084d5-4ff3-4056-8850-0e93301f75df', '60ad279d0b27b88eda599cbf6ce1e53d3586667cb97fbfd9148a2c365c792632', '2026-03-05 23:12:48.586', '20260305231248_v2_africa', NULL, NULL, '2026-03-05 23:12:48.460', 1),
('2cefe881-23ea-4116-84e0-b155020384e3', '064862be0140f0a513b7447a7b1ba0b27c1db0daf7c341fd5eb6924a26494101', '2026-03-05 23:13:32.875', '20260305231332_v2_africa', NULL, NULL, '2026-03-05 23:13:32.748', 1),
('a26c9239-ba0c-47e5-a1f5-11e9c8a722c8', 'a07476618aa7ca3894c29b28ea23114b9d874bb19f45851cc5107800c622edb8', '2026-03-08 01:43:46.000', '20260308014345_add_price_period', NULL, NULL, '2026-03-08 01:43:45.814', 1);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
