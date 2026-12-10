# El conversor rural
# Un carrito recoge lena en el bosque y la lleva a la tienda del pueblo,
# donde la cambia por productos.

@namespace
class SpriteKind:
    Tienda = SpriteKind.create()


# Kilos de lena que vale una unidad (o un kg) de cada producto
LENA_GALLINA = 6
LENA_PATATA = 2 / 1.5
LENA_CABRA = 5
LENA_HUEVO = 3 / 12
LENA_CABALLO = 12

# Kilos de lena que da cada arbol recogido
LENA_POR_TRONCO = 2

# Kilos de lena que lleva el carrito
lena_total = 0


# Indica si el carrito esta dentro de la tienda
en_tienda = False


# Redondea un numero a dos decimales
def redondear(valor):
    return Math.round(valor * 100) / 100


# Devuelve los kilos de lena que vale una cantidad de producto
def calcular_lena(cantidad, lena_por_unidad):
    return redondear(cantidad * lena_por_unidad)


# Muestra el menu principal y devuelve la opcion elegida
def mostrar_menu():
    game.show_long_text("TIENDA DEL PUEBLO\nTienes " + str(lena_total) + " kg de lena\n\n1. Gallina\n2. Patatas (kg)\n3. Cabra\n4. Huevos\n5. Caballo\n0. Salir de la tienda", DialogLayout.FULL)
    return game.ask_for_number("Elige una opcion (0-5)", 1)


# Pide la cantidad (submenu) y devuelve -1 si no es valida
def pedir_cantidad(nombre_producto, solo_enteros):
    cantidad = game.ask_for_number("Cantidad de " + nombre_producto + "?", 4)
    if not (cantidad > 0):
        game.splash("Error!", "Tiene que ser mayor que 0")
        return -1
    if solo_enteros and cantidad != Math.floor(cantidad):
        game.splash("Error!", "Solo unidades enteras")
        return -1
    return cantidad



# Hace el intercambio de un producto si hay lena suficiente
def hacer_intercambio(nombre_producto, lena_por_unidad, solo_enteros):
    global lena_total
    cantidad = pedir_cantidad(nombre_producto, solo_enteros)
    if cantidad > 0:
        lena = calcular_lena(cantidad, lena_por_unidad)
        if lena > lena_total:
            game.splash("Te falta lena!", "Necesitas " + str(lena) + " kg")
        else:
            lena_total = redondear(lena_total - lena)
            info.set_score(lena_total)
            game.splash(str(cantidad) + " " + nombre_producto, "= " + str(lena) + " kg de lena")


# Menu de la tienda: se repite hasta que el usuario elige salir
def abrir_tienda():
    salir = False
    while not salir:
        opcion = mostrar_menu()
        if opcion == 1:
            hacer_intercambio("gallinas", LENA_GALLINA, True)
        elif opcion == 2:
            hacer_intercambio("kg patatas", LENA_PATATA, False)
        elif opcion == 3:
            hacer_intercambio("cabras", LENA_CABRA, True)
        elif opcion == 4:
            hacer_intercambio("huevos", LENA_HUEVO, True)
        elif opcion == 5:
            hacer_intercambio("caballos", LENA_CABALLO, True)
        elif opcion == 0:
            salir = True
        else:
            game.splash("Opcion no valida", "Elige de 0 a 5")


# Crea el carrito que maneja el jugador
def crear_carrito():
    carrito = sprites.create(sprites.vehicle.car_red_right, SpriteKind.player)
    carrito.set_position(20, 60)
    controller.move_sprite(carrito)
    carrito.set_stay_in_screen(True)


# Crea un arbol de lena en un sitio al azar
def crear_tronco():
    tronco = sprites.create(sprites.castle.tree_pine, SpriteKind.food)
    tronco.set_position(randint(10, 110), randint(10, 110))


# Crea la tienda del pueblo en la esquina de abajo a la derecha
def crear_tienda():
    tienda = sprites.create(sprites.castle.house_red, SpriteKind.Tienda)
    tienda.set_position(136, 96)
    tienda.say_text("Tienda")

# Al tocar un arbol: suma lena y el arbol aparece en otro sitio
def recoger_tronco(carrito, tronco):
    global lena_total
    lena_total = lena_total + LENA_POR_TRONCO
    info.set_score(lena_total)
    tronco.set_position(randint(10, 110), randint(10, 110))

# Al llegar a la tienda: abre el menu y despues aparta el carrito
def entrar_tienda(carrito, tienda):
    global en_tienda
    if not en_tienda:
        en_tienda = True
        abrir_tienda()
        carrito.set_position(20, 60)
        en_tienda = False    

# Prepara la pantalla y los personajes del juego
def iniciar_juego():
    scene.set_background_color(7)
    game.set_dialog_text_color(6)
    game.splash("El conversor rural", "Recoge lena y ve a la tienda")
    crear_carrito()
    crear_tienda()
    for i in range(5):
        crear_tronco()
    info.set_score(0)
    sprites.on_overlap(SpriteKind.player, SpriteKind.food, recoger_tronco)
    sprites.on_overlap(SpriteKind.player, SpriteKind.Tienda, entrar_tienda)


iniciar_juego()