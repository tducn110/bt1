require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

async function seed() {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shop_db';
    console.log('Connecting to MongoDB at:', uri);
    await mongoose.connect(uri);

    const sqlPath = path.join(__dirname, '../source/db_banhang.sql');
    if (!fs.existsSync(sqlPath)) {
        console.error('SQL dump not found at', sqlPath);
        process.exit(1);
    }

    const sql = fs.readFileSync(sqlPath, 'utf8');
    const match = sql.match(/INSERT INTO \`products\`[^;]+;/);
    if (!match) {
        console.log('No products found in SQL file');
        process.exit(1);
    }

    const raw = match[0];
    const rowRegex = /\((\d+),\s*'([^']*)',\s*(\d+),\s*'([^']*)',\s*([\d\.]+),\s*([\d\.]+),\s*'([^']*)',\s*'([^']*)'/g;

    let matchRow;
    const products = [];
    while ((matchRow = rowRegex.exec(raw)) !== null) {
        const id = parseInt(matchRow[1]);
        const name = matchRow[2];
        const id_type = parseInt(matchRow[3]);
        const description = matchRow[4];
        const unit_price = parseFloat(matchRow[5]);
        const promotion_price = parseFloat(matchRow[6]);
        const imgName = matchRow[7];
        const unit = matchRow[8];

        const image = '/image/product/' + imgName;

        let tag = '';
        if (promotion_price > 0 && promotion_price < unit_price) {
            tag = 'sale';
        } else if (id <= 8) {
            tag = 'new';
        } else if (id % 3 === 0) {
            tag = 'hot';
        }

        products.push({
            id,
            name,
            id_type,
            description,
            unit_price,
            promotion_price,
            price: (promotion_price > 0 && promotion_price < unit_price) ? promotion_price : unit_price,
            image,
            unit,
            tag
        });
    }

    const Product = require('../models/productModel');
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products successfully into MongoDB!`);
    await mongoose.disconnect();
}

seed().catch(err => {
    console.error('Seeding error:', err);
    process.exit(1);
});
