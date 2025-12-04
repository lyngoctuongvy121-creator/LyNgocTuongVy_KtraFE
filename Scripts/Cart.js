const items = document.querySelectorAll('.cart-item');
const totalItems = document.getElementById('total-items');
const grandTotal = document.getElementById('grand-total');

function updateCart() {
    let total = 0;
    let count = 0;

    items.forEach(item => {
        const price = parseInt(item.querySelector('.price').getAttribute('data-price'));
        const qty = parseInt(item.querySelector('.qty-input').value);
        const totalItem = price * qty;
        item.querySelector('.item-total span').textContent = totalItem.toLocaleString() + '₫';
        total += totalItem;
        count += qty;
    });

    totalItems.textContent = count;
    grandTotal.textContent = total.toLocaleString() + '₫';
}

items.forEach(item => {
    const increaseBtn = item.querySelector('.increase');
    const decreaseBtn = item.querySelector('.decrease');
    const qtyInput = item.querySelector('.qty-input');

    increaseBtn.addEventListener('click', () => {
        qtyInput.value = parseInt(qtyInput.value) + 1;
        updateCart();
    });

    decreaseBtn.addEventListener('click', () => {
        if (qtyInput.value > 1) {
            qtyInput.value = parseInt(qtyInput.value) - 1;
            updateCart();
        }
    });
});

updateCart();
