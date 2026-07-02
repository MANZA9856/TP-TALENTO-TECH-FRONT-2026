const contenedor = document.querySelector('.productos-container');
const productos = [
    {
        id: 1,
        nombre: 'Smartphone último modelo',
        categoria: 'Celulares',
        precio: 299.99,
        imagen: '../img/productos/calular.jpg'
    },
    {
        id: 2,
        nombre: 'Auriculares inalámbricos',
        categoria: 'Audio',
        precio: 89.99,
        imagen: '../img/productos/auriculares.jpg'
    },
    {
        id: 3,
        nombre: 'Remera estampada premium',
        categoria: 'Moda',
        precio: 39.99,
        imagen: '../img/productos/f7.jpg'
    },
    {
        id: 4,
        nombre: 'Campera impermeable',
        categoria: 'Moda',
        precio: 129.99,
        imagen: '../img/productos/f6.jpg'
    },
    {
        id: 5,
        nombre: 'Tablet 10" Full HD',
        categoria: 'Tablets',
        precio: 349.99,
        imagen: '../img/productos/tablet.jpg'
    },
    {
        id: 6,
        nombre: 'Kit accesorios gaming',
        categoria: 'Accesorios',
        precio: 59.99,
        imagen: '../img/productos/n6.jpg'
    },
    {
        id: 7,
        nombre: 'Proyector portátil HD',
        categoria: 'Video',
        precio: 199.99,
        imagen: '../img/productos/proyector.jpg'
    },
    {
        id: 8,
        nombre: 'Smart TV 55" 4K',
        categoria: 'TV',
        precio: 799.99,
        imagen: '../img/productos/television.jpg'
    }
];

function renderizarProductos(listaProductos) {
    const cardsHTML = listaProductos.map(({ id, nombre, categoria, precio, imagen }) => {
        return `
            <div class="producto">
                <img src="${imagen}" alt="${nombre}">
                <div class="producto-descripcion">
                    <span>${categoria}</span>
                    <h5>${nombre}</h5>
                    <h4>$${precio.toFixed(2)}</h4>
                </div>
                <button class="btn-descripcion" type="button">Ver descripción</button>
                <a href="#" class="carrito" data-id="${id}">
                    <i class="fal fa-shopping-cart"></i> Agregar
                </a>
            </div>
        `;
    });

    contenedor.innerHTML = cardsHTML.join('');
}

renderizarProductos(productos);

contenedor.addEventListener('click', (evento) => {
    const botonAgregar = evento.target.closest('.carrito');

    if (!botonAgregar) {
        return;
    }

    evento.preventDefault();

    const productoId = Number(botonAgregar.dataset.id);
    const productoSeleccionado = productos.find((producto) => producto.id === productoId);

    if (productoSeleccionado) {
        agregarAlCarrito(productoSeleccionado);
    }
});



// ----------------------------------------------- //
// agregar productos
function agregarAlCarrito(producto) {
    // Recuperar el carrito actual o empezar con uno vacío
    let carrito = JSON.parse(localStorage.getItem('carritoDeCompras')) || [];

    // Buscar si el producto ya existe en el carrito
    const indiceExistente = carrito.findIndex(item => item.id === producto.id);

    if (indiceExistente !== -1) {
        // El producto ya está: aumentar cantidad
        carrito[indiceExistente].cantidad++;
    } else {
        // El producto no está: agregarlo con cantidad 1
        carrito.push({
            id: producto.id,
            title: producto.nombre,
            price: producto.precio,
            image: producto.imagen,
            cantidad: 1
        });
    }

    // Guardar el carrito actualizado
    localStorage.setItem('carritoDeCompras', JSON.stringify(carrito));
    alert(`${producto.nombre} agregado al carrito!`);
}