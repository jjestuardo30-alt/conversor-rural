
Lena_Gallina = 6
Lena_patata = 2 / 1.5
Lena_cabra = 5
Lena_huevo = 3 / 12
Lena_caballo = 12

# redondear
def redondear(valor: number):
    return Math.round(valor * 100) / 100

# Kilos de Leña que equivalen a un producto o a un kilo
def calcular_lena(cantidad: number, lena_por_unidad: number):
    return redondear(cantidad * lena_por_unidad)
