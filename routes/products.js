const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Tampilkan semua produk dengan stock
router.get('/', async (req, res) => {
  try {
    const [products] = await db.query(`
      SELECT p.*, s.jumlah_stock 
      FROM produk p 
      LEFT JOIN stock_produk s ON p.id = s.produk_id
      ORDER BY p.id ASC
    `);
    res.render('products', { products });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Terjadi kesalahan server');
  }
});

module.exports = router;