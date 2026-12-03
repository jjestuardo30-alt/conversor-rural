# Kilos de Leña que equivalen a un producto o a un kilo
Lena_Gallina = 6
Lena_patata = 2 / 1.5
Lena_cabra = 5
Lena_huevo = 3 / 12
Lena_caballo = 12

# redondear
def redondear(valor: number):
    return Math.round(valor * 100) / 100

# Devuelve los kilos de lena que vale una cantidad de producto
def calcular_lena(cantidad, lena_por_unidad):
    return redondear(cantidad * lena_por_unidad)
