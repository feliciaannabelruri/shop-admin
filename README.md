Purchase Management System
Aplikasi web untuk mengelola data pembelian produk dengan fitur pembatalan transaksi dan pengembalian stok otomatis.

Deskripsi
Sistem ini menyediakan antarmuka untuk menampilkan daftar pembelian, menambah transaksi pembelian baru, dan membatalkan pembelian yang sudah ada. Setiap pembatalan akan otomatis mengembalikan stok produk ke database.

Fitur Utama
1.Tampilan daftar pembelian dengan detail lengkap (produk, jumlah, harga, pembeli, status)
2.Tambah pembelian baru
3.Batalkan pembelian dengan modal konfirmasi
4.Status pembelian: Pending, Selesai, Dibatalkan
5.Pengembalian stok otomatis saat pembatalan
6.Tampilan responsive dengan sidebar navigation

Dibuat menggunakan:
Node.js dengan Express Framework
EJS sebagai template engine
MySQL sebagai database
Vanilla JavaScript untuk interaksi client-side

Cara Menjalankan Aplikasi
1. Install Dependencies
bash npm install
2. Konfigurasi Database
Buat file .env di root folder dan isi dengan konfigurasi database Anda:
envDB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=purchase_db
PORT=3000
3. Import Database
Jalankan script SQL untuk membuat tabel yang diperlukan:
bashmysql -u root -p purchase_db < database.sql
4. Jalankan Aplikasi
bash npm start
Atau untuk development dengan auto-reload:
bashnpm run dev
5. Akses Aplikasi
Buka browser dan akses:
http://localhost:3000

Struktur File
project/
├── views/
│   └── purchases.ejs        # Halaman daftar pembelian
├── public/
│   ├── css/
│   │   └── style.css        # Styling
│   └── images/
│       └── placeholder.jpg  # Gambar default produk
├── routes/
│   └── purchases.js         # Route handler
├── controllers/
│   └── purchaseController.js # Business logic
├── config/
│   └── database.js          # Koneksi database
├── .env                     # Environment variables
├── app.js                   # Entry point aplikasi
└── package.json

Route Endpoint
GET Routes:
/ - Dashboard utama
/products - Halaman produk
/purchases - Daftar pembelian
/purchases/add - Form tambah pembelian
/stock - Halaman stok

POST Routes:
POST /purchases - Menambah pembelian baru
POST /purchases/:id/cancel - Membatalkan pembelian

Catatan Penting
File purchases.ejs menggunakan pendekatan data-* attributes untuk menghindari error JavaScript saat nama produk mengandung karakter khusus atau tanda kutip. Ini adalah best practice untuk menangani data dinamis di inline event handlers.

Troubleshooting
Jika mengalami error "Expression expected" pada JavaScript, pastikan menggunakan data-* attributes seperti contoh berikut:

html<button 
    data-purchase-id="<%= purchase.id %>"
    data-product-name="<%= purchase.nama_produk.replace(/"/g, '&quot;') %>"
    onclick="showCancelModal(this.dataset.purchaseId, this.dataset.productName)">
    Batalkan
</button>