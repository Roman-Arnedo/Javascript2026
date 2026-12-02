class Producto {
    constructor(id, nombre, precio, stock) {
        this.id = id
        this.nombre = nombre
        this.precio = precio
        this.stock = stock
    }

    mostrar() {
        console.log(`El producto ${this.nombre} sale $${this.precio} y quedan ${this.stock} unidades en stock.`)
    }

    vender(cantidad){
        if (cantidad <= 0) {
            console.log("La cantidad debe ser mayor a cero")
            return
        }

        if(this.stock > 0 && cantidad <= this.stock){
            console.log(`El total de su compra es ${this.precio * cantidad} `)
            this.stock = this.stock - cantidad
        } else {
            console.log("No hay stock disponible")
        }
        
    }
}

const producto1 = new Producto(1, "YSL MYSELF", 275000, 3)
const producto2 = new Producto(2, "STRONGER WITH YOU", 236500, 2)
const producto3 = new Producto (3, "9PM NIGHT OUT", 120000, 4)

producto1.vender(3)
producto1.mostrar()
producto2.mostrar()
producto3.mostrar()
