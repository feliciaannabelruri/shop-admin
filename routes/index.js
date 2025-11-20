const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Dashboard Route
router.get('/', async (req, res) => {
  try {
    // Hitung total produk
    const [totalProducts] = await db.query('SELECT COUNT(*) as total FROM produk');
    
    // Hitung total pembelian aktif (tidak dibatalkan)
    const [totalPurchases] = await db.query(
      'SELECT COUNT(*) as total FROM pembelian WHERE status != "cancelled"'
    );
    
    // Hitung total stock semua produk
    const [totalStock] = await db.query('SELECT SUM(jumlah_stock) as total FROM stock_produk');
    
    // Hitung total revenue
    const [totalRevenue] = await db.query(
      'SELECT SUM(total_harga) as total FROM pembelian WHERE status = "completed"'
    );
    
    // Ambil 5 pembelian terbaru
    const [recentPurchases] = await db.query(`
      SELECT p.*, pr.nama_produk, pr.gambar
      FROM pembelian p 
      JOIN produk pr ON p.produk_id = pr.id 
      ORDER BY p.tanggal_pembelian DESC 
      LIMIT 5
    `);

    // Produk dengan stock rendah (< 20)
    const [lowStock] = await db.query(`
      SELECT p.nama_produk, p.gambar, s.jumlah_stock
      FROM produk p
      JOIN stock_produk s ON p.id = s.produk_id
      WHERE s.jumlah_stock < 20
      ORDER BY s.jumlah_stock ASC
      LIMIT 5
    `);

    res.render('dashboard', {
      totalProducts: totalProducts[0].total,
      totalPurchases: totalPurchases[0].total,
      totalStock: totalStock[0].total || 0,
      totalRevenue: totalRevenue[0].total || 0,
      recentPurchases,
      lowStock
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Terjadi kesalahan server');
  }
});

module.exports = router;