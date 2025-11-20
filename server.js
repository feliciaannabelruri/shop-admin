const express = require('express');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method'));

// Import Routes
const indexRoutes = require('./routes/index');
const productRoutes = require('./routes/products');
const purchaseRoutes = require('./routes/purchases');

// Use Routes
app.use('/', indexRoutes);
app.use('/products', productRoutes);
app.use('/purchases', purchaseRoutes);

// Error handling
app.use((req, res) => {
  res.status(404).send('404 - Page Not Found');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
  console.log(`Dashboard: http://localhost:${PORT}`);
  console.log(`Produk: http://localhost:${PORT}/products`);
  console.log(`Pembelian: http://localhost:${PORT}/purchases`);
});
app.use(express.static('public'));