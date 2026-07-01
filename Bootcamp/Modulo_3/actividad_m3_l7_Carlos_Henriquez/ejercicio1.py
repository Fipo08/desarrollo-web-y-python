while True:
    try:
        # Pido el número y lo convierto a entero
        n = int(input("Ingresa un número (1-100): "))

        # Valido que esté en el rango solicitado
        if n < 1 or n > 100:
            print("Error: El número debe estar entre 1 y 100. Intenta de nuevo.")
            continue # Reinicia el ciclo si está fuera de rango

        # Si llega aquí, el número es válido. Chequeo si es par o impar
        if n % 2 == 0:
            print(f"Usted ha ingresado un numero par y los números pares siguientes son:")
            # Empiezo desde n+2 para mostrar los "siguientes"
            for i in range(n + 2, 101, 2):
                print(i, end=" ")
        else:
            print(f"Usted ha ingresado un número impar y los números impares siguientes son:")
            for i in range(n + 2, 100, 2):
                print(i, end=" ")
        
        print() # Salto de línea al final
        break # Rompo el bucle porque ya terminó el proceso correctamente

    except ValueError:
        print("Eso no es un número válido. Por favor, ingresa un número entero.")