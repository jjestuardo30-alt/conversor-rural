# El conversor rural
# Calcula cuantos kilos de lena de pino hacen falta para cada producto del pueblo.

# Kilos de lena que vale una unidad (o un kg) de cada producto
LENA_GALLINA = 6
LENA_PATATA = 2 / 1.5
LENA_CABRA = 5
LENA_HUEVO = 3 / 12
LENA_CABALLO = 12


# Redondea un numero a dos decimales
def redondear(valor):
    return Math.round(valor * 100) / 100


# Devuelve los kilos de lena que vale una cantidad de producto
def calcular_lena(cantidad, lena_por_unidad):
    return redondear(cantidad * lena_por_unidad)


# Muestra el menu principal y devuelve la opcion elegida
def mostrar_menu():
    game.show_long_text("MERCADO DE TRUEQUE\n\n1. Gallina\n2. Patatas (kg)\n3. Cabra\n4. Huevos\n5. Caballo\n0. Salir", DialogLayout.FULL)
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



# Hace el intercambio de un producto y muestra el resultado
def hacer_intercambio(nombre_producto, lena_por_unidad, solo_enteros):
    cantidad = pedir_cantidad(nombre_producto, solo_enteros)
    if cantidad > 0:
        lena = calcular_lena(cantidad, lena_por_unidad)
        game.splash(str(cantidad) + " " + nombre_producto, "= " + str(lena) + " kg de lena")

