// Variables globales
let iconCart = document.querySelector(".carrito");
let iconCount = document.querySelector(".contar-pro"); // se asigna cuando cargue el DOM
let btnProducts = document.querySelectorAll(".btn-product");
let listcart = document.querySelector(".list-cart tbody");
let btnCart = document.querySelector(".btn-cart"); // se asigna cuando cargue el DOM

// Tu HTML usa .content-pro
let contenedorProducts = document.querySelector(".content-pro");

let con = 1;

// Evento al navegador para cargar los productos
document.addEventListener("DOMContentLoaded", () => {
  iconCount = document.querySelector(".contar-pro");
  listcart = document.querySelector(".list-cart tbody");

  getTableData();
});

// Agregar evento al icono del carrito
iconCart.addEventListener("click", () => {
  if (listcart.parentElement.style.display == "none") {
    listcart.parentElement.style.display = "block";
  } else {
    listcart.parentElement.style.display = "none";
  }
});

// Función para guardar los productos del carrito en localStorage
let storageProduct = (id) => {
  const productos = JSON.parse(localStorage.getItem("carrito")) || [];
  const prod = productos[id]; // índice i del render
  if (!prod) return;
  productos.push(productos); // ⚠️ Este push está mal (ver nota abajo)
  localStorage.setItem("carrito", JSON.stringify(productos));
  location.href = "cart.html"; // redirigir a la página carrito
};

// Función para obtener información del producto
let getInfoProduct = (id) => {
  const productos = JSON.parse(localStorage.getItem("productos")) || [];
  const prod = productos[id];
  if (!prod) return;

  addProcart(prod);

  // Evento al botón "ver carrito"
  btnCart.addEventListener("click", () => {
    storageProd(prod);
  });

  if (iconCount) iconCount.textContent = con;
  con++;
};

// Función para guardar el producto en localStorage
let storageProd = (prod) => {
  const productos = JSON.parse(localStorage.getItem("carrito")) || [];
  if (!prod) return;
  productos.push(prod);
  localStorage.setItem("carrito", JSON.stringify(productos));
  location.href = "cart.html";
};

// Función para llevar la info del producto al carrito
let addProcart = (prod) => {
  if (!listcart) return;

  const imgTd = prod?.imagen
    ? `<img src="${prod.imagen}" style="width:40px;height:40px;object-fit:cover">`
    : ``;

  listcart.insertAdjacentHTML(
    "beforeend",
    `<tr>
       <td>${con}</td>
       <td>${imgTd}</td>
       <td>${prod?.nombre ?? ""}</td>
       <td>${prod?.precio ?? prod?.stock ?? 0}</td>
       <td>
         <button onclick="deleteCart(${con});" type="button" class="btn-delete btn text-danger">X</button>
       </td>
     </tr>`
  );
};

// Función para eliminar un producto del carrito
let deleteCart = (id) => {
  let btnEliminar = document.querySelectorAll(".btn-delete");
  if (btnEliminar[id - 1]) {
    btnEliminar[id - 1].parentElement.parentElement.remove();
    console.log(btnEliminar[id - 1]);
    if (Number(iconCount.textContent) > 0) {
      iconCount.textContent = --con;
    }
  }
};

// Función para traer los datos de la BD a la tienda
let getTableData = async () => {
  let url = "http://localhost/backend-apiCrud/productos";
  try {
    let respuesta = await fetch(url, {
      method: "GET",
      headers: { "Content-Type": "application/json" }
    });

    if (respuesta.status === 204) {
      console.log("No hay datos en la BD");
      return;
    }

    let tableData = await respuesta.json();
    console.log(tableData);

    // Agregar los datos al localStorage
    localStorage.setItem("productos", JSON.stringify(tableData));

    // Agregar productos al HTML
    tableData.forEach((dato, i) => {
      contenedorProducts.innerHTML += `
        <div class="col-md-3 py-3 py-md-0">
          <div class="card">
            <img src="${dato.imagen}" alt="${dato.nombre}">
            <div class="card-body">
              <h3>${dato.nombre}</h3>
              <p>${dato.descripcion}</p>
              <h5>$${dato.stock}
                <span class="btn-product" onclick="getInfoProduct(${i})">
                  <i class="fa-solid fa-basket-shopping"></i>
                </span>
              </h5>
            </div>
          </div>
        </div>
      `;
    });
  } catch (error) {
    console.log(error);
  }
};
