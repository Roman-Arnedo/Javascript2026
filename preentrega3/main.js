

const calcularIva = (precioSinIVa)=>{
    return precioSinIVa *1.21
}

let stockDisponible = false

    while(!stockDisponible){
        let stock = prompt("Hay stock del producto que desea? \n Ingrese 1 si hay stock disponible \n Ingrese 2 si no hay stock")

        if (stock === null) {
         alert("Operacion cancelada")
        break
        }

        stock = Number(stock)

        if(stock === 1){
            alert("Hay stock")
            stockDisponible = true

            let precio = Number(prompt("Ingrese el precio de su producto"))

            while (Number.isNaN(precio)) {
                precio = Number(prompt("Error. Ingrese un precio válido (solo números)"));
            }

            let cantidadValida = false

            while(!cantidadValida){

                let cantidad = Number(prompt ("Ingrese la cantidad que quiere del producto seleccionado. \n Como maximo puede llevar 3 unidades. \n Ingrese un numero del 1 al 3"))
                if (cantidad === 1 || cantidad === 2 || cantidad === 3){

                cantidadValida = true
                
                function multiplicarPrecio (precioProducto, cantidadProducto){
                    return precioProducto * cantidadProducto
                }

                let precioNeto = multiplicarPrecio(precio, cantidad)

                let precioMasIva = calcularIva(precioNeto)

                const desglosarIva = () =>{
                    let numeroSinIva = precioNeto
                    let numeroConIva = precioNeto * 0.21
                    return [numeroSinIva, numeroConIva] 
                }

                let [numero1, numero2] = desglosarIva()
                console.log("Subtotal: " + "$" + numero1)
                console.log("IVA: " + "$" + numero2)

                console.log("Total a pagar: $" + precioMasIva)



                } else {
                    cantidadValida = false
                    alert("Por favor, ingrese una opcion valida")
                }
            }

        } else if (stock === 2){
            alert("No hay stock")
            break
        } else{
            alert("Ingrese una opcion valida")
        }
    }