const gaseosas = ["coca", "sprite", "fanta"]
const bebidasSinGas = ["agua", "jugo"]
bebidasSinGas.push("levite")
gaseosas.unshift("pepsi")
let eliminar = gaseosas.pop()
const bebidas = gaseosas.concat(bebidasSinGas)
bebidas.splice(2, 1, "7up")

function recorrer(array) {

    for (let i = 0; i < array.length; i++) {
        console.log("Producto: " + array[i])
    }

}

let busqueda = prompt("Ingrese el producto que está buscando \n Opciones disponibles: \n Pepsi, Coca, 7up, Agua, Jugo, Levite")

if (busqueda == null) {
    alert("Busqueda cancelada")
} else {
    busqueda = busqueda.toLowerCase()
    if (bebidas.includes(busqueda)) {
        console.log("El producto que busca se encuentra en el numero: " + bebidas.indexOf(busqueda))
    }
}


while (busqueda != null && !bebidas.includes(busqueda)) {

    busqueda = prompt("Producto no encontrado. Intente nuevamente")

    if (busqueda == null) {
        alert("Busqueda cancelada")
    } else {
        busqueda = busqueda.toLowerCase()
        if (bebidas.includes(busqueda)) {
            console.log("El producto que busca se encuentra en el numero: " + bebidas.indexOf(busqueda))
        }
    }
}

recorrer(bebidas)
console.log("Se ha eliminado por falta de stock el elemento: " + eliminar)

