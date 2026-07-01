 #carlos felipe henriquez ancavil
 # me tome la livertad de poner condiciones por si el usuario no ingresa lo solicitado la primera vez


### 1. Decisión simple ###
print("--- Ejercicio 1 ---")
# repetimos hasta que ingrese algo válido
while True:
    try:
        edad_usuario = int(input("Ingresa tu edad: "))
        
        # filtramos edades raras
        if edad_usuario < 0:
            print("Error: La edad no puede ser negativa. Intenta de nuevo.")
        else:
            if edad_usuario >= 18:
                print("Eres mayor de edad")
            else:
                print("Eres menor de edad")
            break 

    except ValueError:
        # por si escribe letras
        print("Error: Ingresa solo números enteros.")


### 2. Decisión múltiple con elif ###
print("\n--- Ejercicio 2 ---")
while True:
    try:
        calificacion_obtenida = int(input("Ingresa una calificación (entre 1 y 7): "))

        # revisamos que no se salga del rango
        if calificacion_obtenida < 1 or calificacion_obtenida > 7:
            print("Error: La nota debe estar entre 1 y 7. Intenta de nuevo.")
        else:
            # todo bien, vemos qué nota sacó
            if calificacion_obtenida == 7:
                print("Excelente")
            elif calificacion_obtenida == 6:
                print("Muy bien")
            elif calificacion_obtenida == 5:
                print("Bien")
            elif calificacion_obtenida == 4:
                print("Suficiente")
            else:
                print("Insuficiente")
            break  # salimos del bucle

    except ValueError:
        print("Error: Ingresa un número válido.")


### 3. Condiciones anidadas ###
print("\n--- Ejercicio 3 ---")
while True:
    try:
        numero_ingresado = int(input("Ingresa un número entero: "))

        # descartamos los negativos primero
        if numero_ingresado >= 0:
            # separamos el cero de los positivos
            if numero_ingresado == 0:
                print("Es cero")
            else:
                print("Número positivo")
        else:
            print("Número negativo")
        
        break  

    except ValueError:
        print("Error: Se esperaba un número entero.")


### 4. Condición de borde ###
print("\n--- Ejercicio 4 ---")
while True:
    try:
        numero_rango = int(input("Ingresa un número entre 1 y 100: "))

        # ¿está justo en los extremos?
        if numero_rango == 1 or numero_rango == 100:
            print("Estás en un límite permitido")
        # ¿está al medio?
        elif numero_rango > 1 and numero_rango < 100:
            print("Dentro del rango")
        else:
            # se pasó de los límites
            print("Fuera del rango")
            
        break  

    except ValueError:
        print("Error: No ingresaste un número válido.")