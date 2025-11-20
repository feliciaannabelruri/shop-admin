DROP DATABASE IF EXISTS toko_furniture;

CREATE DATABASE toko_furniture;
USE toko_furniture;

-- ============================================
-- TABEL 1: PRODUK
-- ============================================
CREATE TABLE produk (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_produk VARCHAR(255) NOT NULL,
    kategori VARCHAR(100),
    harga DECIMAL(12, 2) NOT NULL,
    deskripsi TEXT,
    gambar VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert 10 Produk Furniture
INSERT INTO produk (nama_produk, kategori, harga, deskripsi, gambar) VALUES
('Bantal Sofa Premium', 'Aksesoris', 150000.00, 'Bantal sofa empuk dengan berbagai motif', 'bantal.png'),
('Battery Pack LED', 'Elektronik', 250000.00, 'Battery pack untuk lampu LED portable', 'batery.png'),
('Cabinet Modern', 'Furniture', 2500000.00, 'Lemari cabinet minimalis modern', 'cabinet.png'),
('Kasur Spring Bed', 'Furniture', 3500000.00, 'Kasur spring bed ukuran queen size', 'kasur.png'),
('Kursi Lipat Kecil', 'Furniture', 450000.00, 'Kursi lipat praktis untuk ruang sempit', 'kursikecil.png'),
('Lampu Meja Modern', 'Elektronik', 350000.00, 'Lampu meja LED dengan desain minimalis', 'lampu.png'),
('Meja Kerja Kayu', 'Furniture', 1800000.00, 'Meja kerja kayu solid dengan laci', 'meja1.png'),
('Rak Display 5 Tingkat', 'Furniture', 950000.00, 'Rak display dengan 5 tingkat untuk buku/dekorasi', 'rak.png'),
('Sofa 3 Seater Classic', 'Furniture', 5500000.00, 'Sofa 3 dudukan dengan bahan fabric premium', 'sofa1.png'),
('Sofa 2 Seater Baru', 'Furniture', 4200000.00, 'Sofa 2 dudukan desain terbaru', 'sofabaru.png');

-- ============================================
-- TABEL 2: STOCK PRODUK
-- ============================================
CREATE TABLE stock_produk (
    id INT AUTO_INCREMENT PRIMARY KEY,
    produk_id INT NOT NULL,
    jumlah_stock INT DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (produk_id) REFERENCES produk(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO stock_produk (produk_id, jumlah_stock) VALUES
(1, 50),   -- Bantal: 50 pcs
(2, 30),   -- Battery: 30 pcs
(3, 15),   -- Cabinet: 15 pcs
(4, 20),   -- Kasur: 20 pcs
(5, 40),   -- Kursi Kecil: 40 pcs
(6, 35),   -- Lampu: 35 pcs
(7, 25),   -- Meja: 25 pcs
(8, 28),   -- Rak: 28 pcs
(9, 12),   -- Sofa Classic: 12 pcs
(10, 18);  -- Sofa Baru: 18 pcs

-- ============================================
-- TABEL 3: PEMBELIAN
-- ============================================
CREATE TABLE pembelian (
    id INT AUTO_INCREMENT PRIMARY KEY,
    produk_id INT NOT NULL,
    jumlah INT NOT NULL,
    total_harga DECIMAL(12, 2) NOT NULL,
    nama_pembeli VARCHAR(255) NOT NULL,
    email_pembeli VARCHAR(255),
    status ENUM('pending', 'completed', 'cancelled') DEFAULT 'pending',
    tanggal_pembelian TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    cancelled_at TIMESTAMP NULL,
    FOREIGN KEY (produk_id) REFERENCES produk(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO pembelian (produk_id, jumlah, total_harga, nama_pembeli, email_pembeli, status) VALUES
(1, 2, 300000.00, 'Budi Santoso', 'budi@email.com', 'completed'),
(3, 1, 2500000.00, 'Siti Aminah', 'siti@email.com', 'completed'),
(5, 3, 1350000.00, 'Andi Wijaya', 'andi@email.com', 'pending'),
(9, 1, 5500000.00, 'Dewi Lestari', 'dewi@email.com', 'completed'),
(2, 5, 1250000.00, 'Rudi Hermawan', 'rudi@email.com', 'completed'),
(7, 1, 1800000.00, 'Maya Sari', 'maya@email.com', 'pending'),
(4, 2, 7000000.00, 'Agus Prasetyo', 'agus@email.com', 'completed');