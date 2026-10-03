const Product = require('../models/productModel');

exports.getHomePage = async (req, res) => {
  try {
    // 8 sản phẩm mới (ưu tiên tag new hoặc sale)
    let newProducts = await Product.find({ tag: { $in: ['new', 'sale'] } }).limit(8);
    if (!newProducts || newProducts.length === 0) {
      newProducts = await Product.find().limit(8);
    }

    // 8 sản phẩm nổi bật (ưu tiên tag hot)
    let topProducts = await Product.find({ tag: 'hot' }).limit(8);
    if (!topProducts || topProducts.length < 8) {
      const excludeIds = [...newProducts.map(p => p._id), ...topProducts.map(p => p._id)];
      const moreProducts = await Product.find({ _id: { $nin: excludeIds } }).limit(8 - topProducts.length);
      topProducts = [...topProducts, ...moreProducts];
    }

    res.render('layout', { newProducts, topProducts });
  } catch (error) {
    console.error('Error querying MongoDB:', error.message);
    res.render('layout', { 
      newProducts: Product.newProducts, 
      topProducts: Product.topProducts 
    });
  }
};

exports.home = exports.getHomePage;
