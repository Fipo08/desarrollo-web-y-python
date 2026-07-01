#Carlos Felipe Henriquez Ancavil
### 1. Crear estructuras ###
print("--- 1. Creando mis estructuras ---")

# mi lista: ordenada y modificable
lista_tecnologias = ["HTML", "CSS", "Python", "Js"]

# mi tupla: ordenada pero inmutable (no cambia)
tupla_servidor = ("localhost", 8080, "producción")

# mi set: sin orden y sin elementos repetidos
set_juegos = {"WoW", "LoL", "Pokémon"}

# mi diccionario: pares de clave y valor
dict_perfil = {"nombre": "Carlos Felipe", "edad": 30, "ciudad": "Coelemu"}

print("Mi lista:", lista_tecnologias)
print("Mi tupla:", tupla_servidor)
print("Mi set:", set_juegos)
print("Mi diccionario:", dict_perfil)


### 2. Acceder a elementos ###
print("\n--- 2. Accediendo a mis datos ---")

# imprimo el segundo elemento (índice 1)
print(f"Segundo elemento de mi lista: {lista_tecnologias[1]}")

# accedo al valor usando su clave
print(f"Mi ciudad es: {dict_perfil['ciudad']}")

# no puedo usar set_juegos[0] porque los sets no tienen índice ni orden interno


### 3. Contar e iterar ###
print("\n--- 3. Contando y recorriendo ---")

# mido la cantidad de elementos con len()
print(f"Tamaños -> Lista: {len(lista_tecnologias)}, Tupla: {len(tupla_servidor)}, Set: {len(set_juegos)}, Dict: {len(dict_perfil)}")

print("\nRecorriendo mi lista:")
for tech in lista_tecnologias:
    print(tech)

print("\nRecorriendo mi tupla:")
for config in tupla_servidor:
    print(config)

print("\nRecorriendo mi set:")
for juego in set_juegos:
    print(juego)

print("\nRecorriendo mi diccionario:")
# extraigo clave y valor al mismo tiempo con .items()
for clave, valor in dict_perfil.items():
    print(f"{clave}: {valor}")


### 4. Modificar estructuras ###
print("\n--- 4. Modificando mis estructuras ---")

# agrego al final de mi lista
lista_tecnologias.append("React")

# agrego un elemento a mi set
set_juegos.add("Minecraft")

# elimino CSS de mi lista
lista_tecnologias.remove("CSS")

# creo una nueva clave en mi diccionario
dict_perfil["perfil"] = "Frontend"

print("Estructuras actualizadas:")
print(f"Lista: {lista_tecnologias}\nSet: {set_juegos}\nDict: {dict_perfil}")

# intento modificar mi tupla para forzar el error
print("\nIntentando modificar mi tupla...")
try:
    tupla_servidor[0] = "127.0.0.1"
except TypeError as error:
    # capturo el error: las tuplas son de solo lectura
    print(f"Error esperado: {error}")