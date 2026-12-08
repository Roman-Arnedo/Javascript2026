
class Producto {
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    mostrar() {
        console.log(`El producto ${this.nombre} sale $${this.precio} y quedan ${this.stock} unidades en stock.`);
    }
}


const producto1 = new Producto(1, "YSL MYSELF", 275000, 3);
const producto2 = new Producto(2, "STRONGER WITH YOU", 236500, 2);
const producto3 = new Producto(3, "9PM NIGHT OUT", 120000, 4);

const productos = [producto1, producto2, producto3];


const opcion = prompt(`LA TALLA - GESTION DE PERFUMES

1. Buscar perfume por ID
2. Filtrar perfumes por precio
3. Mostrar nombres de perfumes
4. Calcular valor del inventario
5. Salir

Ingresá una opción:`);


if (opcion == 1) {

    const idBuscado = Number(prompt("Ingresá el ID del perfume que querés buscar"));

    const perfumeEncontrado = productos.find(producto => producto.id === idBuscado);

    if (perfumeEncontrado) {
        console.log(perfumeEncontrado);
    } else {
        alert("No se encontró ningún perfume con ese ID");
    }

} else if (opcion == 2) {

    const precioMinimo = Number(prompt("Ingresa el precio minimo para el perfume que buscas"));

    const productosCaros = productos.filter(producto => producto.precio > precioMinimo);

    console.log(productosCaros);

} else if (opcion == 3) {

    console.log("Elegiste mostrar nombres de perfumes");

    const nombresBuscados = productos.map(producto => producto.nombre);

    console.log(nombresBuscados);

} else if (opcion == 4) {

    console.log("Elegiste calcular inventario");

    const valorInventario = productos.reduce((acumulador, producto) => {
        return acumulador + (producto.precio * producto.stock);
    }, 0);

    console.log(valorInventario);

} else if (opcion == 5) {

    console.log("Salir");

} else {

    console.log("Opción inválida");

}
