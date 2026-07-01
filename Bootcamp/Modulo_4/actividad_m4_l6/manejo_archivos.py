# carlos henriquez

# 1. Escribir en un archivo
print("1. Escribiendo en el archivo datos.txt...")
with open('datos.txt', 'w') as archivo:
    archivo.write("Línea 1: Hola, mundo!\n")
    archivo.write("Línea 2: Esto es un ejemplo de manejo de archivos.\n")
    archivo.write("Línea 3: Python es genial para esto.\n")
print("Archivo creado y escrito.")

# 2. Leer el archivo completo
print("\n2. Leyendo el archivo completo...")
with open('datos.txt', 'r') as archivo:
    contenido = archivo.read()
    print("Contenido del archivo:")
    print(contenido)

# 3. Leer línea por línea
print("\n3. Leyendo línea por línea...")
with open('datos.txt', 'r') as archivo:
    primera_linea = archivo.readline()
    print("Primera línea:", primera_linea.strip())
    print("Resto de líneas:")
    for linea in archivo:
        print(linea.strip())

# 4. Añadir contenido 
print("\n4. Añadiendo contenido en modo append...")
with open('datos.txt', 'a') as archivo:
    archivo.write("Línea 4: Esta es una línea añadida.\n")
print("Contenido añadido.")

# Verificar 
print("Verificando el contenido actual:")
with open('datos.txt', 'r') as archivo:
    contenido_actual = archivo.read()
    print(contenido_actual)

# 5. Atributos y cierre
print("\n5. Atributos del archivo y cierre...")
archivo = open('datos.txt', 'r')
print(f"Nombre del archivo: {archivo.name}")
print(f"¿Está cerrado?: {archivo.closed}")
print(f"Modo de apertura: {archivo.mode}")
archivo.close()
print(f"Después de cerrar, ¿está cerrado?: {archivo.closed}")

# Usando with 
print("\nUsando with para apertura automática:")
with open('datos.txt', 'r') as archivo_with:
    print(f"Nombre: {archivo_with.name}, Cerrado: {archivo_with.closed}, Modo: {archivo_with.mode}")
print(f"Después de with, ¿está cerrado?: {archivo_with.closed}")