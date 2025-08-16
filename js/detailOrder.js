let tableCart = document.querySelector(".cart-table tbody");
let tagSubtotal, tagTotal, tagDelivery, tagPromo;

// Recargar navegador al cargar contenido
document.addEventListener("DOMContentLoaded", () => {
    // Asegurar que estos elementos se seleccionen cuando el DOM esté completamente cargado
    tagSubtotal = document.querySelector(".cart-summary .sub-total");
    tagTotal = document.querySelector(".cart-summary .total");
    tagDelivery = document.querySelector(".cart-summary .valor-domi");
    tagPromo = document.querySelector(".cart-summary .promo");

    getProductCart();
});

let updateOrderDetail = () => {
    let totalPro = document.querySelectorAll(".total-pro");
    let subtotal = 0;

    totalPro.forEach((item) => {
        subtotal += Number(item.textContent);
    });

    let delivery = 30; // Valor fijo de envío
    let promo = 0;     // Por ahora 0

    if (tagSubtotal) tagSubtotal.textContent = subtotal.toFixed(2);
    if (tagDelivery) tagDelivery.textContent = delivery.toFixed(2);
    if (tagPromo) tagPromo.textContent = promo.toFixed(2);
    if (tagTotal) tagTotal.textContent = (subtotal + delivery - promo).toFixed(2);
};

let infoOrder = (pos, unitPrice) => {
    let countProduct = document.querySelectorAll(".quantity input.number");
    let btnDecrement = document.querySelectorAll(".decrement i");
    let btnIncrement = document.querySelectorAll(".increment i");
    let totalPro = document.querySelectorAll(".total-pro");

    btnIncrement[pos].addEventListener("click", () => {
        let currentValue = Number(countProduct[pos].value);
        currentValue++;
        countProduct[pos].value = currentValue;
        totalPro[pos].textContent = (unitPrice * currentValue).toFixed(2);
        updateOrderDetail();
    });

    btnDecrement[pos].addEventListener("click", () => {
        let currentValue = Number(countProduct[pos].value);
        if (currentValue > 1) {
            currentValue--;
            countProduct[pos].value = currentValue;
            totalPro[pos].textContent = (unitPrice * currentValue).toFixed(2);
            updateOrderDetail();
        }
    });
};

let getProductCart = () => {
    let products = [];
    let productsLocal = JSON.parse(localStorage.getItem("carrito"));
    if (productsLocal != null) {
        products = Object.values(productsLocal);
    }

    console.log(products); // Mostrar productos en consola

    products.forEach((dato, i) => {
        let precio = Number(dato.precio);
        let row = document.createElement("tr");
        row.innerHTML = `
            <td class="product-block">
                <a href="#" class="remove-from-cart-btn"><i class="fa-solid fa-x"></i></a>
                <img src="${dato.imagen}" alt="">
                <a href="product-detail.html" class="h6">${dato.nombre}</a>
            </td>
            <td>
                <p class="lead color-black">${precio.toFixed(2)}</p>
            </td>
            <td>
                <div class="quantity quantity-wrap">
                    <div class="decrement"><i class="fa-solid fa-minus"></i></div>
                    <input type="text" name="quantity" value="1" maxlength="2" size="1" class="number">
                    <div class="increment"><i class="fa-solid fa-plus"></i></div>
                </div>
            </td>
            <td>
                <h6 class="total-pro">${precio.toFixed(2)}</h6>
            </td>
        `;
        tableCart.appendChild(row);
        infoOrder(i, precio);
    });

    updateOrderDetail(); // Al final, actualizamos resumen
};
