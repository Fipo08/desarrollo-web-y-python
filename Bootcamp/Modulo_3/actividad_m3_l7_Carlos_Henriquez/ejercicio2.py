notas = []
contador = 1

# Uso un bucle para pedir las 5 notas exactamente
while contador <= 5:
    try:
        valor = float(input(f"Ingresa la nota {contador} (0-10): "))
        
        # Valido que la nota sea legal (entre 0 y 10)
        if 0 <= valor <= 10:
            notas.append(valor)
            contador += 1
        else:
            print("La nota debe estar entre 0 y 10.")
    except ValueError:
        print("Entrada inválida. Por favor ingresa un número.")

# Muestro los resultados usando funciones integradas
print("-" * 30)
print(f"Notas registradas: {notas}")
print(f"Nota Media: {sum(notas) / 5}")
print(f"Nota más Alta: {max(notas)}")
print(f"Nota más Baja: {min(notas)}")