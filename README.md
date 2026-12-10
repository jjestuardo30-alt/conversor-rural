# El conversor rural

Juego hecho con MakeCode Arcade (Python). Un carrito recoge lena de pino en el bosque y la lleva a la tienda del pueblo, donde la cambia por productos mediante trueque.

## Como se juega

1. Mueve el carrito con las flechas y toca los pinos: cada uno da 2 kg de lena.
2. Lleva el carrito a la tienda (la casa roja).
3. En el menu principal elige el producto y en el submenu la cantidad.
4. La tienda calcula los kg de lena, redondeados a dos decimales, y los descuenta.
5. Elige 0 para salir de la tienda y seguir recogiendo lena.

## Tabla de conversion

| Producto | Lena necesaria |
| --- | --- |
| 1 gallina | 6 kg |
| 1,5 kg de patatas | 2 kg |
| 1 cabra | 5 kg |
| 12 huevos | 3 kg |
| 1 caballo | 12 kg |

## Control de errores

- Cantidades de 0, negativas o vacias: mensaje de error.
- Animales y huevos con decimales (media gallina): mensaje de error.
- Opciones del menu que no existen: "Opcion no valida".
- Si no llevas lena suficiente: "Te falta lena!".

## Funciones

- `redondear(valor)`: redondea a dos decimales.
- `calcular_lena(cantidad, lena_por_unidad)`: calcula la lena necesaria.
- `mostrar_menu()`: menu principal, devuelve la opcion elegida.
- `pedir_cantidad(nombre_producto, solo_enteros)`: submenu de cantidad con control de errores.
- `hacer_intercambio(nombre_producto, lena_por_unidad, solo_enteros)`: comprueba la lena, la descuenta y muestra el resultado.
- `abrir_tienda()`: bucle de la tienda hasta elegir salir.
- `crear_carrito()`, `crear_tronco()`, `crear_tienda()`: crean los sprites.
- `recoger_tronco(carrito, tronco)`: suma lena al tocar un pino.
- `entrar_tienda(carrito, tienda)`: abre la tienda al llegar.
- `iniciar_juego()`: prepara la pantalla, los sprites y las reglas.

## Capturas

<img width="365" height="432" alt="image" src="https://github.com/user-attachments/assets/d806eeb8-3fa3-4c24-9440-242f9bd59dfa" />
<img width="362" height="432" alt="image" src="https://github.com/user-attachments/assets/789ad2df-6412-4a25-8e52-b20ab99fe37e" />
<img width="367" height="432" alt="image" src="https://github.com/user-attachments/assets/2381c5df-1ade-4097-bc10-c66f37008f6d" />
<img width="367" height="430" alt="image" src="https://github.com/user-attachments/assets/ccee40c3-a2bf-43bf-94fb-69cf28040aa2" />
<img width="362" height="437" alt="image" src="https://github.com/user-attachments/assets/0748244f-9b2c-413c-ad21-f13631892f6b" />
<img width="372" height="442" alt="image" src="https://github.com/user-attachments/assets/5bb8b015-cedb-4fc4-992a-6e8d68a63365" />





