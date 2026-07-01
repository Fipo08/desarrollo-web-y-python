#carlos henriquez -
class Editorial:
    def __init__(self, nombre, ciudad):
        self.nombre = nombre
        self.ciudad = ciudad

class Autor:
    def __init__(self, nombre, pais):
        self.nombre = nombre
        self.pais = pais

class Libro:
    def __init__(self, titulo, autor, anio_publicacion):
        self.titulo = titulo
        self.autor = autor
        self.anio_publicacion = anio_publicacion
        self.editorial = Editorial("Editorial Ejemplo", "Ciudad Ejemplo")

    def mostrar_info(self):
        print(f"Título: {self.titulo}")
        print(f"Autor: {self.autor.nombre} ({self.autor.pais})")
        print(f"Año: {self.anio_publicacion}")
        print(f"Editorial: {self.editorial.nombre} ({self.editorial.ciudad})")

    def get_titulo(self):
        return self.titulo

    def set_titulo(self, nuevo_titulo):
        self.titulo = nuevo_titulo

    def get_anio_publicacion(self):
        return self.anio_publicacion

    def set_anio_publicacion(self, nuevo_anio):
        self.anio_publicacion = nuevo_anio

    def resumen(self, texto=None):
        if texto is None:
            print("Libro sin resumen disponible")
        else:
            print(f"Resumen: {texto}")

if __name__ == "__main__":
    autor1 = Autor("Gabriel García Márquez", "Colombia")
    libro1 = Libro("Cien años de soledad", autor1, 1967)

    libro1.mostrar_info()
    print("\n" + "="*40 + "\n")

    print(f"Título original: {libro1.get_titulo()}")
    libro1.set_titulo("Nuevo título del libro")
    print(f"Nuevo título: {libro1.get_titulo()}")

    print(f"Año original: {libro1.get_anio_publicacion()}")
    libro1.set_anio_publicacion(1970)
    print(f"Nuevo año: {libro1.get_anio_publicacion()}")

    print("\n" + "="*40 + "\n")

    libro1.resumen()
    libro1.resumen("Esta es una historia mágica sobre una familia...")

