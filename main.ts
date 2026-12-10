//  El conversor rural
//  Calcula cuantos kilos de lena de pino hacen falta para cada producto del pueblo.
//  Kilos de lena que vale una unidad (o un kg) de cada producto
let LENA_GALLINA = 6
let LENA_PATATA = 2 / 1.5
let LENA_CABRA = 5
let LENA_HUEVO = 3 / 12
let LENA_CABALLO = 12
//  Redondea un numero a dos decimales
function redondear(valor: number): number {
    return Math.round(valor * 100) / 100
}

//  Devuelve los kilos de lena que vale una cantidad de producto
function calcular_lena(cantidad: number, lena_por_unidad: number): number {
    return redondear(cantidad * lena_por_unidad)
}

//  Muestra el menu principal y devuelve la opcion elegida
function mostrar_menu(): number {
    game.showLongText(`MERCADO DE TRUEQUE

1. Gallina
2. Patatas (kg)
3. Cabra
4. Huevos
5. Caballo
0. Salir`, DialogLayout.Full)
    return game.askForNumber("Elige una opcion (0-5)", 1)
}

//  Pide la cantidad (submenu) y devuelve -1 si no es valida
function pedir_cantidad(nombre_producto: any, solo_enteros: any): number {
    let cantidad = game.askForNumber("Cantidad de " + nombre_producto + "?", 4)
    if (!(cantidad > 0)) {
        game.splash("Error!", "Tiene que ser mayor que 0")
        return -1
    }
    
    if (solo_enteros && cantidad != Math.floor(cantidad)) {
        game.splash("Error!", "Solo unidades enteras")
        return -1
    }
    
    return cantidad
}

//  Hace el intercambio de un producto y muestra el resultado
function hacer_intercambio(nombre_producto: any, lena_por_unidad: number, solo_enteros: any) {
    let lena: number;
    let cantidad = pedir_cantidad(nombre_producto, solo_enteros)
    if (cantidad > 0) {
        lena = calcular_lena(cantidad, lena_por_unidad)
        game.splash("" + cantidad + " " + nombre_producto, "= " + ("" + lena) + " kg de lena")
    }
    
}

