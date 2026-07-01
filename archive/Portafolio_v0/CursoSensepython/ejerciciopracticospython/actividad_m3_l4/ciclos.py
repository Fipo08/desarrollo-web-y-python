# Carlos Felipe Henriquez Ancavil
### 1. Uso básico de while ###
print("--- Ejercicio 1 ---")

contador_numeros = 1

# imprimimos números mientras el contador sea 5 o menos
# el ciclo termina cuando la condición (<= 5) deja de cumplirse
while contador_numeros <= 5:
    print(contador_numeros)
    contador_numeros += 1  # le sumamos 1 en cada vuelta para que no sea infinito


### 2. Uso básico de for ###
print("\n--- Ejercicio 2 ---")

lista_frutas = ["manzana", "plátano", "naranja"]

# recorremos la lista de frutas una por una
# el ciclo termina automáticamente cuando se acaban los elementos de la lista
for fruta_actual in lista_frutas:
    print(fruta_actual)


### 3. Condición en un ciclo ###
print("\n--- Ejercicio 3 ---")

# range(1, 11) genera números del 1 al 10 (el 11 es el límite )
# termina cuando recorre todos los números del rango
for numero_actual in range(1, 11):
    # si el resto de dividir por 2 es cero, es par
    if numero_actual % 2 == 0:
        print(f"{numero_actual} -> Par")
    else:
        print(f"{numero_actual} -> Impar")


### 4. Ciclo infinito controlado con break ###
print("\n--- Ejercicio 4 ---")

# ciclo infinito, solo se detiene si le damos a "break"
while True:
    try:
        numero_ingresado = int(input("Ingresa un número (0 para salir): "))
        
        if numero_ingresado == 0:
            print("Saliendo del ciclo...")
            break  # el usuario puso 0, rompemos el ciclo forzadamente
        else:
            print(f"Ingresaste el {numero_ingresado}. Seguimos...")
            
    except ValueError:
        # protección por si escriben texto
        print("Error: Solo se valen números.")


### 5. Ciclo anidado ###
print("\n--- Ejercicio 5 ---")

# ciclo externo: define qué tabla estamos viendo (del 1 al 3)
# termina al pasar la tabla del 3
for tabla_del in range(1, 4):
    print(f"--- Tabla del {tabla_del} ---")
    
    # ciclo interno: multiplica del 1 al 10
    # termina al multiplicar por 10, y luego el ciclo externo avanza
    for multiplicador_por in range(1, 11):
        resultado_multiplicacion = tabla_del * multiplicador_por
        print(f"{tabla_del} x {multiplicador_por} = {resultado_multiplicacion}")


### 6. Uso de continue ###
print("\n--- Ejercicio 6 ---")

lista_nombres = ["Ana", "Juan", "Pedro", "María", "Juan", "Luis"]

# recorremos la lista de nombres
# termina automáticamente al revisar el último nombre
for nombre_persona in lista_nombres:
    if nombre_persona == "Juan":
        # si es Juan, saltamos el resto del código y pasamos al siguiente
        continue 
    
    # esto no se imprime si el nombre fue Juan
    print(nombre_persona)