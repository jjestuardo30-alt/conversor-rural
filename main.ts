//  Kilos de Leña que equivalen a un producto o a un kilo
let Lena_Gallina = 6
let Lena_patata = 2 / 1.5
let Lena_cabra = 5
let Lena_huevo = 3 / 12
let Lena_caballo = 12
//  redondear
function redondear(valor: number): number {
    return Math.round(valor * 100) / 100
}

//  Devuelve los kilos de lena que vale una cantidad de producto
function calcular_lena(cantidad: number, lena_por_unidad: number): number {
    return redondear(cantidad * lena_por_unidad)
}

