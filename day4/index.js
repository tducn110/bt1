var man = [
  {
    id: 1,
    name: 'The Cosmo (Đen) Quần short khaki',
    code: 'TC1025011BA',
    price: '250.000',
    image: 'public/nam1.jpeg'
  },
  {
    id: 2,
    name: 'Quần baggy đen sang trọng QQ',
    code: 'TC1025011BA',
    price: '398.000',
    image: 'public/nam2.jpeg'
  },
  {
    id: 3,
    name: 'The Cosmo (Đen) Quần short khaki',
    code: 'TC1025011BA',
    price: '300.000',
    image: 'public/nam3.jpeg'
  },
  {
    id: 4,
    name: 'The Cosmo (Đen) Quần short khaki',
    code: 'TC1025011BA',
    price: '300.000',
    image: 'public/images 2.jpeg'
  }
];

var woment = [
  {
    id: 1,
    name: 'Quần jean nữ - KO0002',
    code: 'KO0002',
    price: '269.000',
    oldPrice: '370.000',
    image: 'public/bai1.png'
  },
  {
    id: 2,
    name: 'Áo khoác nữ - VN0002',
    code: 'VN0002',
    price: '249.000',
    oldPrice: '369.000',
    image: 'public/forwomen.jpeg'
  },
  {
    id: 3,
    name: 'Áo phông nữ - US0002',
    code: 'US0002',
    price: '159.000',
    oldPrice: '390.000',
    image: 'public/images.jpeg'
  }
];

function listProducts() {
  var womenContainer = document.getElementById('woment-products');
  var menContainer = document.getElementById('men-products');

  // Render Women Products (Section THỜI TRANG NỮ - 3 columns)
  if (womenContainer) {
    var womenHtml = '';
    for (var i = 0; i < woment.length; i++) {
      womenHtml += '<div class="col-lg-4 col-md-6 mb-4">';
      womenHtml += '  <div class="card h-100">';
      womenHtml += '    <img src="' + woment[i].image + '" class="card-img-top" alt="' + woment[i].name + '">';
      womenHtml += '    <div class="card-body d-flex flex-column">';
      womenHtml += '      <h5 class="card-title">' + woment[i].name + '</h5>';
      womenHtml += '      <p class="card-price">';
      womenHtml += '        <span class="price-current font-weight-bold">' + woment[i].price + ' vnđ</span>';
      if (woment[i].oldPrice) {
        womenHtml += '        <del class="price-old">' + woment[i].oldPrice + ' vnđ</del>';
      }
      womenHtml += '      </p>';
      womenHtml += '      <button type="button" class="btn-buy-women mt-auto" onclick="oder()">Đặt Mua</button>';
      womenHtml += '    </div>';
      womenHtml += '  </div>';
      womenHtml += '</div>';
    }
    womenContainer.innerHTML = womenHtml;
  }

  // Render Men Products (Section THỜI TRANG NAM - 4 columns)
  if (menContainer) {
    var menHtml = '';
    for (var j = 0; j < man.length; j++) {
      menHtml += '<div class="col-lg-3 col-md-6 mb-4">';
      menHtml += '  <div class="card h-100">';
      menHtml += '    <img src="' + man[j].image + '" class="card-img-top" alt="' + man[j].name + '">';
      menHtml += '    <div class="card-body d-flex flex-column">';
      menHtml += '      <h5 class="card-title">' + man[j].name + '</h5>';
      menHtml += '      <p class="card-price">';
      menHtml += '        <span class="price-current font-weight-bold">' + man[j].price + '</span>';
      menHtml += '      </p>';
      menHtml += '      <button type="button" class="btn-buy-men mt-auto" onclick="oder()">Đặt mua</button>';
      menHtml += '    </div>';
      menHtml += '  </div>';
      menHtml += '</div>';
    }
    menContainer.innerHTML = menHtml;
  }
}

function oder() {
  alert("thank you your order ");
}
