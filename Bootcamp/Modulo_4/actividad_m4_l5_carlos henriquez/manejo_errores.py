# carlos henriquez

# 1. Captura básica de errores
def dividir_numeros():
    try:
        num1 = float(input("Ingresa el primer número: "))
        num2 = float(input("Ingresa el segundo número: "))
        resultado = num1 / num2
        print(f"El resultado es: {resultado}")
    except ZeroDivisionError:
        print("Error: No se puede dividir por cero.")
    except ValueError:
        print("Error: Ingresa solo números válidos.")

# 2. Múltiples excepciones (ya incluido en la función anterior)

# 3. Excepciones personalizadas
class EdadInvalidaError(Exception):
    pass

def validar_edad(edad):
    if edad < 0:
        raise EdadInvalidaError("La edad no puede ser negativa.")
    else:
        print("Edad válida.")

# 4. Limpieza de recursos
def simular_archivo():
    try:
        print("Abriendo archivo...")
        # Simular un error
        raise ValueError("Error simulado en el archivo")
    except ValueError as e:
        print(f"Error: {e}")
    finally:
        print("Cerrando archivo...")

# Ejecución de las funciones
if __name__ == "__main__":
    print("=== División de números ===")
    dividir_numeros()
    
    print("\n=== Validación de edad ===")
    try:
        edad = int(input("Ingresa tu edad: "))
        validar_edad(edad)
    except EdadInvalidaError as e:
        print(f"Error: {e}")
    except ValueError:
        print("Error: Ingresa un número entero para la edad.")
    
    print("\n=== Simulación de archivo ===")
    simular_archivo()