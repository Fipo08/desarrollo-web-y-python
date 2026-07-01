# Definición de mis listas de datos
nombres_meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", 
                 "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"]

dias_por_mes = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

try:
    opcion = int(input("Introduce el número de mes (1-12): "))

    # Valido que el número corresponda a un mes real
    if 1 <= opcion <= 12:
        # Resto 1 a la opción porque los índices de la lista parten de 0
        nombre = nombres_meses[opcion - 1]
        dias = dias_por_mes[opcion - 1]
        print(f"El mes {opcion} es {nombre} y tiene {dias} días.")
    else:
        print("Ese mes no existe. Por favor usa números del 1 al 12.")

except ValueError:
    print("Error: Debes ingresar un número entero.")