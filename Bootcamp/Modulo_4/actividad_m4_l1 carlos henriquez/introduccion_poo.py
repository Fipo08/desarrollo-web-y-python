# Introducción a POO - Actividad M4 L1
# Carlos Henríquez

# 1. Exploración teórica

# ¿Qué es la programación orientada a objetos?
# La POO organiza el código en clases y objetos, modelando el mundo real con datos y comportamientos agrupados.

# ¿En qué se diferencia de la programación estructurada?
# Estructurada usa funciones sobre datos separados; POO une datos (atributos) y funciones (métodos) en objetos.

# Ejemplo de la vida cotidiana: un auto
# Auto es objeto con atributos (color, modelo) y métodos (encender, acelerar).

# 2. Definición de una clase simple

class Perro:
    def __init__(self, nombre, edad, raza):
        # 4. Encapsulamiento
        self._nombre = nombre
        self._edad = edad
        self._raza = raza
    
    def ladrar(self):
        print("¡Guau!")
    
    # 4. mostrar_info devuelve texto del estado
    def mostrar_info(self):
        return f"Nombre: {self._nombre}, Edad: {self._edad}, Raza: {self._raza}"

# 2. Instancia y llamar métodos
mi_perro = Perro("Fido", 3, "Labrador")
mi_perro.ladrar()
print(mi_perro.mostrar_info())

# 3. Diferenciar conceptos

# Clase, instancia y objeto:
# Clase: plantilla (Perro)
# Instancia/objeto: copia concreta (mi_perro)

# Atributo y estado:
# Atributo: variable del objeto (_nombre)
# Estado: valores actuales de atributos

# Método y comportamiento:
# Método: función del objeto (ladrar)
# Comportamiento: lo que el objeto puede hacer (ladrar hace imprimir)

# 4. Abstracción:
# Ocultar detalles internos, exponer solo esencial. Aquí Perro usa _ para proteger datos, mostrar_info da info sin revelar estructura interna.
