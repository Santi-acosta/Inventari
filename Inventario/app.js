document.addEventListener("DOMContentLoaded", mostrarProductos);

function obtenerProductos() {
    return JSON.parse(localStorage.getItem("productos")) || [];
}

function guardarEnLocalStorage(productos) {
    localStorage.setItem("productos", JSON.stringify(productos));
}

function guardarProducto() {
    let id = document.getElementById("productoId").value;
    let nombre = document.getElementById("nombre").value;
    let precio = document.getElementById("precio").value;
    let cantidad = document.getElementById("cantidad").value;

    if (nombre === "" || precio === "" || cantidad === "") {
        alert("Todos los campos son obligatorios");
        return;
    }

    let productos = obtenerProductos();

    if (id === "") {
        let nuevoProducto = {
            id: Date.now(),
            nombre,
            precio,
            cantidad
        };
        productos.push(nuevoProducto);
    } else {
        productos = productos.map(producto => {
            if (producto.id == id) {
                producto.nombre = nombre;
                producto.precio = precio;
                producto.cantidad = cantidad;
            }
            return producto;
        });
    }

    guardarEnLocalStorage(productos);
    limpiarFormulario();
    mostrarProductos();
}

function mostrarProductos() {
    let tabla = document.getElementById("tablaProductos");
    tabla.innerHTML = "";

    let productos = obtenerProductos();

    productos.forEach(producto => {
        tabla.innerHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>$${producto.precio}</td>
                <td>${producto.cantidad}</td>
                <td>
                    <button class="btn-edit" onclick="editarProducto(${producto.id})">Editar</button>
                    <button class="btn-delete" onclick="eliminarProducto(${producto.id})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

function editarProducto(id) {
    let productos = obtenerProductos();
    let producto = productos.find(p => p.id == id);

    document.getElementById("productoId").value = producto.id;
    document.getElementById("nombre").value = producto.nombre;
    document.getElementById("precio").value = producto.precio;
    document.getElementById("cantidad").value = producto.cantidad;
}

function eliminarProducto(id) {
    let productos = obtenerProductos();
    productos = productos.filter(producto => producto.id != id);
    guardarEnLocalStorage(productos);
    mostrarProductos();
}

function limpiarFormulario() {
    document.getElementById("productoId").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("cantidad").value = "";
}