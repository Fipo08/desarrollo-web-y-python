# ecommerce_oop.py - E-commerce con Programación Orientada a Objetos

import datetime
import os

# Excepciones personalizadas
class ProductoNoEncontradoError(Exception):
    pass

class CantidadInvalidaError(Exception):
    pass

class ArchivoError(Exception):
    pass

# Clase Producto
class Producto:
    def __init__(self, id, nombre, precio, categoria):
        self.id = id
        self.nombre = nombre
        self.precio = precio
        self.categoria = categoria

    def __str__(self):
        return f"ID: {self.id} - {self.nombre} (${self.precio:.2f}) - {self.categoria}"

# Clase Catalogo
class Catalogo:
    def __init__(self):
        self.productos = []

    def agregar_producto(self, producto):
        if any(p.id == producto.id for p in self.productos):
            raise ValueError("ID de producto ya existe.")
        self.productos.append(producto)

    def actualizar_producto(self, id, nombre=None, precio=None, categoria=None):
        producto = self.buscar_por_id(id)
        if nombre:
            producto.nombre = nombre
        if precio is not None:
            producto.precio = precio
        if categoria:
            producto.categoria = categoria

    def eliminar_producto(self, id):
        producto = self.buscar_por_id(id)
        self.productos.remove(producto)

    def buscar_por_id(self, id):
        for p in self.productos:
            if p.id == id:
                return p
        raise ProductoNoEncontradoError(f"Producto con ID {id} no encontrado.")

    def listar_productos(self):
        return self.productos

    def buscar_por_termino(self, termino):
        resultados = []
        for p in self.productos:
            if termino.lower() in p.nombre.lower() or termino.lower() in p.categoria.lower():
                resultados.append(p)
        return resultados

    def guardar_a_archivo(self, archivo="catalogo.txt"):
        try:
            with open(archivo, 'w') as f:
                for p in self.productos:
                    f.write(f"{p.id},{p.nombre},{p.precio},{p.categoria}\n")
        except IOError as e:
            raise ArchivoError(f"Error al guardar catálogo: {e}")

    def cargar_desde_archivo(self, archivo="catalogo.txt"):
        if not os.path.exists(archivo):
            return  # No cargar si no existe
        try:
            with open(archivo, 'r') as f:
                self.productos = []
                for linea in f:
                    partes = linea.strip().split(',')
                    if len(partes) == 4:
                        id = int(partes[0])
                        nombre = partes[1]
                        precio = float(partes[2])
                        categoria = partes[3]
                        self.productos.append(Producto(id, nombre, precio, categoria))
        except (IOError, ValueError) as e:
            raise ArchivoError(f"Error al cargar catálogo: {e}")

# Clase Carrito
class Carrito:
    def __init__(self):
        self.items = []  # Lista de {'producto': Producto, 'cantidad': int}

    def agregar_item(self, producto, cantidad):
        if cantidad <= 0:
            raise CantidadInvalidaError("La cantidad debe ser mayor a 0.")
        for item in self.items:
            if item['producto'].id == producto.id:
                item['cantidad'] += cantidad
                return
        self.items.append({'producto': producto, 'cantidad': cantidad})

    def calcular_total(self):
        return sum(item['producto'].precio * item['cantidad'] for item in self.items)

    def listar_items(self):
        return self.items

    def vaciar(self):
        self.items = []

    def esta_vacio(self):
        return len(self.items) == 0

# Clase base Usuario
class Usuario:
    def __init__(self, nombre):
        self.nombre = nombre

# Clase Admin (hereda de Usuario)
class Admin(Usuario):
    def __init__(self, nombre, catalogo):
        super().__init__(nombre)
        self.catalogo = catalogo

    def listar_productos(self):
        productos = self.catalogo.listar_productos()
        if not productos:
            print("El catálogo está vacío.")
        else:
            print("Catálogo de productos:")
            for p in productos:
                print(p)

    def crear_producto(self):
        try:
            id = int(input("ID del producto: "))
            nombre = input("Nombre: ")
            precio = float(input("Precio: "))
            categoria = input("Categoría: ")
            producto = Producto(id, nombre, precio, categoria)
            self.catalogo.agregar_producto(producto)
            print("Producto creado exitosamente.")
        except ValueError:
            print("Error: Datos inválidos.")
        except Exception as e:
            print(f"Error: {e}")

    def actualizar_producto(self):
        try:
            id = int(input("ID del producto a actualizar: "))
            nombre = input("Nuevo nombre (dejar vacío para no cambiar): ")
            precio_str = input("Nuevo precio (dejar vacío para no cambiar): ")
            categoria = input("Nueva categoría (dejar vacío para no cambiar): ")
            precio = float(precio_str) if precio_str else None
            self.catalogo.actualizar_producto(id, nombre or None, precio, categoria or None)
            print("Producto actualizado.")
        except ProductoNoEncontradoError as e:
            print(e)
        except ValueError:
            print("Error: Datos inválidos.")
        except Exception as e:
            print(f"Error: {e}")

    def eliminar_producto(self):
        try:
            id = int(input("ID del producto a eliminar: "))
            self.catalogo.eliminar_producto(id)
            print("Producto eliminado.")
        except ProductoNoEncontradoError as e:
            print(e)
        except ValueError:
            print("Error: ID inválido.")

    def guardar_catalogo(self):
        try:
            self.catalogo.guardar_a_archivo()
            print("Catálogo guardado en catalogo.txt")
        except ArchivoError as e:
            print(e)

# Clase Cliente (hereda de Usuario)
class Cliente(Usuario):
    def __init__(self, nombre, catalogo):
        super().__init__(nombre)
        self.catalogo = catalogo
        self.carrito = Carrito()

    def ver_catalogo(self):
        productos = self.catalogo.listar_productos()
        if not productos:
            print("El catálogo está vacío.")
        else:
            print("Catálogo de productos:")
            for p in productos:
                print(p)

    def buscar_productos(self):
        termino = input("Término de búsqueda (nombre/categoría): ")
        resultados = self.catalogo.buscar_por_termino(termino)
        if not resultados:
            print("No se encontraron productos.")
        else:
            for p in resultados:
                print(p)

    def agregar_al_carrito(self):
        try:
            id = int(input("ID del producto: "))
            cantidad = int(input("Cantidad: "))
            producto = self.catalogo.buscar_por_id(id)
            self.carrito.agregar_item(producto, cantidad)
            print(f"Agregado: {producto.nombre} x{cantidad}")
        except ProductoNoEncontradoError as e:
            print(e)
        except CantidadInvalidaError as e:
            print(e)
        except ValueError:
            print("Error: Datos inválidos.")

    def ver_carrito(self):
        if self.carrito.esta_vacio():
            print("El carrito está vacío.")
        else:
            print("Carrito:")
            for item in self.carrito.listar_items():
                subtotal = item['producto'].precio * item['cantidad']
                print(f"{item['producto'].nombre} x{item['cantidad']} - ${subtotal:.2f}")
            print(f"Total: ${self.carrito.calcular_total():.2f}")

    def confirmar_compra(self):
        if self.carrito.esta_vacio():
            print("El carrito está vacío. No se puede confirmar la compra.")
            return
        try:
            with open("ordenes.txt", 'a') as f:
                f.write(f"Orden - {datetime.datetime.now()}\n")
                for item in self.carrito.listar_items():
                    f.write(f"{item['producto'].nombre} x{item['cantidad']} - ${item['producto'].precio * item['cantidad']:.2f}\n")
                total = self.carrito.calcular_total()
                f.write(f"Total: ${total:.2f}\n\n")
            print("Compra confirmada. Orden guardada en ordenes.txt")
            self.carrito.vaciar()
        except IOError as e:
            print(f"Error al guardar orden: {e}")

# Clase Tienda (aplicación principal)
class Tienda:
    def __init__(self):
        self.catalogo = Catalogo()
        self.cargar_catalogo_inicial()

    def cargar_catalogo_inicial(self):
        # Catálogo inicial desde código
        productos_iniciales = [
            Producto(1, 'Laptop Gaming ASUS ROG', 950000, 'Computadores'),
            Producto(2, 'iPhone 15 Pro 128GB', 950000, 'Smartphones'),
            Producto(3, 'Auriculares Sony WH-1000XM5', 150000, 'Audio'),
            Producto(4, 'SSD Samsung 1TB NVMe', 85000, 'Almacenamiento'),
            Producto(5, 'Mouse Gaming Logitech G Pro', 65000, 'Periféricos'),
            Producto(6, 'Monitor 27" 144Hz LG UltraGear', 280000, 'Monitores')
        ]
        for p in productos_iniciales:
            try:
                self.catalogo.agregar_producto(p)
            except ValueError:
                pass  # Ignorar si ya existe
        # Opcional: cargar desde archivo
        try:
            self.catalogo.cargar_desde_archivo()
        except ArchivoError:
            pass

    def seleccionar_rol(self):
        while True:
            print("Seleccione rol:")
            print("1. ADMIN")
            print("2. CLIENTE")
            try:
                opcion = int(input("Opción: "))
                if opcion == 1:
                    nombre = input("Nombre del admin: ")
                    return Admin(nombre, self.catalogo)
                elif opcion == 2:
                    nombre = input("Nombre del cliente: ")
                    return Cliente(nombre, self.catalogo)
                else:
                    print("Opción inválida.")
            except ValueError:
                print("Ingrese un número.")

    def menu_admin(self, admin):
        while True:
            print("\nMenú ADMIN:")
            print("1. Listar productos")
            print("2. Crear producto")
            print("3. Actualizar producto")
            print("4. Eliminar producto")
            print("5. Guardar catálogo")
            print("0. Salir")
            try:
                opcion = int(input("Opción: "))
                if opcion == 1:
                    admin.listar_productos()
                elif opcion == 2:
                    admin.crear_producto()
                elif opcion == 3:
                    admin.actualizar_producto()
                elif opcion == 4:
                    admin.eliminar_producto()
                elif opcion == 5:
                    admin.guardar_catalogo()
                elif opcion == 0:
                    break
                else:
                    print("Opción inválida.")
            except ValueError:
                print("Ingrese un número.")

    def menu_cliente(self, cliente):
        while True:
            print("\nMenú CLIENTE:")
            print("1. Ver catálogo")
            print("2. Buscar productos")
            print("3. Agregar al carrito")
            print("4. Ver carrito")
            print("5. Confirmar compra")
            print("0. Salir")
            try:
                opcion = int(input("Opción: "))
                if opcion == 1:
                    cliente.ver_catalogo()
                elif opcion == 2:
                    cliente.buscar_productos()
                elif opcion == 3:
                    cliente.agregar_al_carrito()
                elif opcion == 4:
                    cliente.ver_carrito()
                elif opcion == 5:
                    cliente.confirmar_compra()
                elif opcion == 0:
                    break
                else:
                    print("Opción inválida.")
            except ValueError:
                print("Ingrese un número.")

    def ejecutar(self):
        print("Bienvenido al E-commerce OOP")
        usuario = self.seleccionar_rol()
        if isinstance(usuario, Admin):
            self.menu_admin(usuario)
        elif isinstance(usuario, Cliente):
            self.menu_cliente(usuario)
        print("¡Hasta luego!")

if __name__ == "__main__":
    tienda = Tienda()
    tienda.ejecutar()