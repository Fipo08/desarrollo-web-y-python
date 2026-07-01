# Autor: Carlos Henriquez


CATALOGO = [
    {'id': 1, 'nombre': 'Laptop Gaming ASUS ROG', 'precio': 950000, 'categoria': 'Computadores'},
    {'id': 2, 'nombre': 'iPhone 15 Pro 128GB', 'precio': 950000, 'categoria': 'Smartphones'},
    {'id': 3, 'nombre': 'Auriculares Sony WH-1000XM5', 'precio': 150000, 'categoria': 'Audio'},
    {'id': 4, 'nombre': 'SSD Samsung 1TB NVMe', 'precio': 85000, 'categoria': 'Almacenamiento'},
    {'id': 5, 'nombre': 'Mouse Gaming Logitech G Pro', 'precio': 65000, 'categoria': 'Periféricos'},
    {'id': 6, 'nombre': 'Monitor 27" 144Hz LG UltraGear', 'precio': 280000, 'categoria': 'Monitores'}
]

CARRITO = []  

def mostrar_separador(titulo=""):
    """Muestra separadores visuales limpios para UX."""
    print("\n" + "="*50)
    if titulo:
        print(f"{titulo:^50}")
    print("="*50)

def mostrar_catalogo():
    """Lista todos los productos del catálogo de forma organizada."""
    mostrar_separador("CATÁLOGO DE PRODUCTOS")
    print(f"{'ID':<4} {'NOMBRE':<25} {'PRECIO':<10} {'CATEGORÍA':<15}")
    print("-" * 55)
    for producto in CATALOGO:
        print(f"{producto['id']:<4} {producto['nombre']:<25} ${producto['precio']:>9.2f} {producto['categoria']:<15}")
    print()

def buscar_producto(termino):
    """
    Busca productos por nombre o categoría.
    Retorna lista de productos coincidentes.
    """
    resultados = []
    for producto in CATALOGO:
        if (termino.lower() in producto['nombre'].lower() or 
            termino.lower() in producto['categoria'].lower()):
            resultados.append(producto)
    return resultados

def agregar_al_carrito():
    """Agrega producto al carrito validando ID y cantidad."""
    try:
        mostrar_catalogo()
        id_producto = int(input("Ingrese ID del producto: "))
        
        # Validar existencia del ID
        producto = next((p for p in CATALOGO if p['id'] == id_producto), None)
        if not producto:
            print(" Error: ID de producto no existe. Inténtelo de nuevo.")
            return
        
        cantidad = int(input("Ingrese cantidad (>0): "))
        if cantidad <= 0:
            print(" Error: La cantidad debe ser mayor a 0.")
            return
        
        # Verificar si ya existe en carrito para sumar cantidad
        for item in CARRITO:
            if item['producto']['id'] == id_producto:
                item['cantidad'] += cantidad
                print(f" Cantidad actualizada: {item['producto']['nombre']} (Total: {item['cantidad']})")
                return
        
        # Nuevo item
        CARRITO.append({'producto': producto, 'cantidad': cantidad})
        print(f" '{producto['nombre']}' agregado al carrito ({cantidad} unidades).")
        
    except ValueError:
        print(" Error: Ingrese solo números enteros válidos.")

def mostrar_carrito():
    """Muestra carrito con subtotales y total general."""
    if not CARRITO:
        print("🛒 Su carrito está vacío.")
        return
    
    mostrar_separador("CARRITO DE COMPRAS")
    print(f"{'NOMBRE':<25} {'CANT.':<6} {'PRECIO U.':<10} {'SUBTOTAL':<10}")
    print("-" * 52)
    
    total = 0
    for item in CARRITO:
        subtotal = item['producto']['precio'] * item['cantidad']
        total += subtotal
        print(f"{item['producto']['nombre']:<25} {item['cantidad']:<6} ${item['producto']['precio']:>9.2f} ${subtotal:>9.2f}")
    
    print("-" * 52)
    print(f"{'TOTAL A PAGAR:':<42} ${total:>9.2f}")
    print()

def vaciar_carrito():
    """Vacía el carrito con confirmación."""
    if not CARRITO:
        print("🛒 El carrito ya está vacío.")
        return
    
    confirmar = input("¿Está seguro de vaciar el carrito? (s/N): ").lower()
    if confirmar == 's':
        CARRITO.clear()
        print(" Carrito vaciado exitosamente.")
    else:
        print("Operación cancelada.")

def mostrar_menu():
    """Muestra el menú principal."""
    mostrar_separador("MENÚ PRINCIPAL - E-COMMERCE")
    print("1. Ver catálogo")
    print("2. Buscar producto")
    print("3. Agregar al carrito")
    print("4. Ver carrito y total")
    print("5. Vaciar carrito")
    print("0. Salir")
    print("="*50)


def main():
    """Función principal con ciclo while para menú."""
    print("¡Bienvenido al Sistema de E-commerce ")
    
    while True:
        mostrar_menu()
        
        try:
            opcion = int(input("Seleccione una opción (0-5): "))
            
            if opcion == 1:
                mostrar_catalogo()
            elif opcion == 2:
                termino = input("Ingrese término de búsqueda (nombre/categoría): ")
                resultados = buscar_producto(termino)
                if resultados:
                    print(f"\nResultados para '{termino}':")
                    for p in resultados:
                        print(f"ID: {p['id']} - {p['nombre']} (${p['precio']})")
                else:
                    print("No se encontraron productos.")
                input("\nPresione Enter para continuar...")
            elif opcion == 3:
                agregar_al_carrito()
                input("\nPresione Enter para continuar...")
            elif opcion == 4:
                mostrar_carrito()
                input("\nPresione Enter para continuar...")
            elif opcion == 5:
                vaciar_carrito()
                input("\nPresione Enter para continuar...")
            elif opcion == 0:
                mostrar_separador("¡Gracias por usar nuestro E-commerce!")
                break
            else:
                print(" Opción inválida. Elija del 0 al 5.")
                
        except ValueError:
            print(" Error: Ingrese solo números del 0 al 5.")
        
        except KeyboardInterrupt:
            print("\n\n👋 ¡Hasta luego!")
            break
    
    print("Programa finalizado.")

if __name__ == "__main__":
    main()

