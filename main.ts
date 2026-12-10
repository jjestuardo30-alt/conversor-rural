//  El conversor rural
//  Un carrito recoge lena en el bosque y la lleva a la tienda del pueblo,
//  donde la cambia por productos.
namespace SpriteKind {
    export const Tienda = SpriteKind.create()
}

//  Kilos de lena que vale una unidad (o un kg) de cada producto
let LENA_GALLINA = 6
let LENA_PATATA = 2 / 1.5
let LENA_CABRA = 5
let LENA_HUEVO = 3 / 12
let LENA_CABALLO = 12
//  Kilos de lena que da cada arbol recogido
let LENA_POR_TRONCO = 2
//  Kilos de lena que lleva el carrito
let lena_total = 0
//  Indica si el carrito esta dentro de la tienda
let en_tienda = false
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
    game.showLongText(`TIENDA DEL PUEBLO
Tienes ` + ("" + lena_total) + ` kg de lena

1. Gallina
2. Patatas (kg)
3. Cabra
4. Huevos
5. Caballo
0. Salir de la tienda`, DialogLayout.Full)
    return game.askForNumber("Elige una opcion (0-5)", 1)
}

//  Pide la cantidad (submenu) y devuelve -1 si no es valida
function pedir_cantidad(nombre_producto: string, solo_enteros: boolean): number {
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

//  Hace el intercambio de un producto si hay lena suficiente
function hacer_intercambio(nombre_producto: string, lena_por_unidad: number, solo_enteros: boolean) {
    let lena: number;
    
    let cantidad = pedir_cantidad(nombre_producto, solo_enteros)
    if (cantidad > 0) {
        lena = calcular_lena(cantidad, lena_por_unidad)
        if (lena > lena_total) {
            game.splash("Te falta lena!", "Necesitas " + ("" + lena) + " kg")
        } else {
            lena_total = redondear(lena_total - lena)
            info.setScore(lena_total)
            game.splash("" + cantidad + " " + nombre_producto, "= " + ("" + lena) + " kg de lena")
        }
        
    }
    
}

//  Menu de la tienda: se repite hasta que el usuario elige salir
function abrir_tienda() {
    let opcion: number;
    let salir = false
    while (!salir) {
        opcion = mostrar_menu()
        if (opcion == 1) {
            hacer_intercambio("gallinas", LENA_GALLINA, true)
        } else if (opcion == 2) {
            hacer_intercambio("kg patatas", LENA_PATATA, false)
        } else if (opcion == 3) {
            hacer_intercambio("cabras", LENA_CABRA, true)
        } else if (opcion == 4) {
            hacer_intercambio("huevos", LENA_HUEVO, true)
        } else if (opcion == 5) {
            hacer_intercambio("caballos", LENA_CABALLO, true)
        } else if (opcion == 0) {
            salir = true
        } else {
            game.splash("Opcion no valida", "Elige de 0 a 5")
        }
        
    }
}

//  Crea el carrito que maneja el jugador
function crear_carrito() {
    let carrito = sprites.create(sprites.vehicle.carRedRight, SpriteKind.Player)
    carrito.setPosition(20, 60)
    controller.moveSprite(carrito)
    carrito.setStayInScreen(true)
}

//  Crea un arbol de lena en un sitio al azar
function crear_tronco() {
    let tronco = sprites.create(sprites.castle.treePine, SpriteKind.Food)
    tronco.setPosition(randint(10, 110), randint(10, 110))
}

//  Crea la tienda del pueblo en la esquina de abajo a la derecha
function crear_tienda() {
    let tienda = sprites.create(sprites.castle.houseRed, SpriteKind.Tienda)
    tienda.setPosition(136, 96)
    tienda.sayText("Tienda")
}

//  Al tocar un arbol: suma lena y el arbol aparece en otro sitio
//  Al llegar a la tienda: abre el menu y despues aparta el carrito
//  Prepara la pantalla y los personajes del juego
function iniciar_juego() {
    scene.setBackgroundColor(7)
    game.setDialogTextColor(6)
    game.splash("El conversor rural", "Recoge lena y ve a la tienda")
    crear_carrito()
    crear_tienda()
    for (let i = 0; i < 5; i++) {
        crear_tronco()
    }
    info.setScore(0)
    sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function recoger_tronco(carrito: Sprite, tronco: Sprite) {
        
        lena_total = lena_total + LENA_POR_TRONCO
        info.setScore(lena_total)
        tronco.setPosition(randint(10, 110), randint(10, 110))
    })
    sprites.onOverlap(SpriteKind.Player, SpriteKind.Tienda, function entrar_tienda(carrito: Sprite, tienda: Sprite) {
        
        if (!en_tienda) {
            en_tienda = true
            abrir_tienda()
            carrito.setPosition(20, 60)
            en_tienda = false
        }
        
    })
}

iniciar_juego()
