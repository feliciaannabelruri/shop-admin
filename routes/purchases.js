const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Tampilkan semua pembelian
router.get('/', async (req, res) => {
  try {
    const [purchases] = await db.query(`
      SELECT p.*, pr.nama_produk, pr.harga, pr.gambar
      FROM pembelian p
      JOIN produk pr ON p.produk_id = pr.id
      ORDER BY p.tanggal_pembelian DESC
    `);
    res.render('purchases', { purchases });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Terjadi kesalahan server');
  }
});

// Tampilkan form tambah pembelian
router.get('/add', async (req, res) => {
  try {
    const [products] = await db.query(`
      SELECT p.*, s.jumlah_stock 
      FROM produk p 
      LEFT JOIN stock_produk s ON p.id = s.produk_id
      WHERE s.jumlah_stock > 0
      ORDER BY p.nama_produk ASC
    `);
    res.render('add-purchase', { products, error: null });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Terjadi kesalahan server');
  }
});

// Proses tambah pembelian
router.post('/', async (req, res) => {
  const { produk_id, jumlah, nama_pembeli, email_pembeli } = req.body;
  
  try {
    // Ambil data produk dan stock
    const [product] = await db.query('SELECT harga FROM produk WHERE id = ?', [produk_id]);
    const [stock] = await db.query('SELECT jumlah_stock FROM stock_produk WHERE produk_id = ?', [produk_id]);
    
    // Validasi stock
    if (stock[0].jumlah_stock < jumlah) {
      const [products] = await db.query(`
        SELECT p.*, s.jumlah_stock 
        FROM produk p 
        LEFT JOIN stock_produk s ON p.id = s.produk_id
        WHERE s.jumlah_stock > 0
      `);
      return res.render('add-purchase', { 
        products, 
        error: 'Stock tidak mencukupi!' 
      });
    }
    
    const total_harga = product[0].harga * jumlah;
    
    // Insert pembelian
    await db.query(
      'INSERT INTO pembelian (produk_id, jumlah, total_harga, nama_pembeli, email_pembeli, status) VALUES (?, ?, ?, ?, ?, ?)',
      [produk_id, jumlah, total_harga, nama_pembeli, email_pembeli, 'completed']
    );
    
    // Update stock (kurangi)
    await db.query(
      'UPDATE stock_produk SET jumlah_stock = jumlah_stock - ? WHERE produk_id = ?',
      [jumlah, produk_id]
    );
    
    res.redirect('/purchases');
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Terjadi kesalahan server');
  }
});

// Cancel pembelian
router.post('/:id/cancel', async (req, res) => {
  const { id } = req.params;
  
  try {
    // Ambil detail pembelian
    const [purchase] = await db.query('SELECT * FROM pembelian WHERE id = ?', [id]);
    
    if (purchase.length === 0) {
      return res.status(404).send('Pembelian tidak ditemukan');
    }
    
    if (purchase[0].status === 'cancelled') {
      return res.status(400).send('Pembelian sudah dibatalkan sebelumnya');
    }
    
    // Update status pembelian menjadi cancelled
    await db.query(
      'UPDATE pembelian SET status = "cancelled", cancelled_at = NOW() WHERE id = ?',
      [id]
    );
    
    // Kembalikan stock
    await db.query(
      'UPDATE stock_produk SET jumlah_stock = jumlah_stock + ? WHERE produk_id = ?',
      [purchase[0].jumlah, purchase[0].produk_id]
    );
    
    res.redirect('/purchases');
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Terjadi kesalahan server');
  }
});

module.exports = router;