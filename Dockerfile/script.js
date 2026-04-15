document.addEventListener("DOMContentLoaded", function() {
    const listContainer = document.getElementById('product-list');

    if (listContainer) {
        let html = "";
        products.forEach(item => {
            html += `
                <div class="slider-product-one-content-item" style="background: white; padding: 10px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                    <img src="image/${item.img}" alt="${item.name}" style="width: 100%; height: 200px; object-fit: contain;">
                    <div class="item-text" style="padding: 10px; text-align: center;">
                        <p style="margin-bottom: 5px;"><strong>${item.name}</strong></p>
                        <p style="color: red; font-weight: bold; margin-bottom: 15px;">${item.price.toLocaleString()}đ</p>
                        <button onclick="buyNow(${item.id})" style="background: #FED100; border: none; padding: 10px; width: 100%; cursor: pointer; font-weight: bold; border-radius: 5px;">MUA NGAY</button>
                    </div>
                </div>
            `;
        });
        listContainer.innerHTML = html;
    }
});

function buyNow(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;

    let cart = JSON.parse(localStorage.getItem('vlu_cart')) || [];
    
    cart.push({
        name: p.name,
        price: p.price,
        date: new Date().toLocaleString()
    });

    localStorage.setItem('vlu_cart', JSON.stringify(cart));
    alert("Đã thêm " + p.name + " vào đơn hàng!");
    window.location.href = "profile-history.html"; 
}