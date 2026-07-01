
class Persona:
    def __init__(self, rut, nombre, correo):
       
       
        self._rut = rut
        self._nombre = nombre
        self._correo = correo

    def get_nombre(self):
        return self._nombre

    def get_datos_contacto(self):
        return f"Nombre: {self._nombre} | Correo: {self._correo}"


class Alumno(Persona):
    def __init__(self, rut, nombre, correo, numero_matricula, carrera):
   
        super().__init__(rut, nombre, correo) 
        
        
        self.__numero_matricula = numero_matricula
        self.__carrera = carrera
        
        
        self.cursos_inscritos = [] 

    def inscribir_curso(self, curso):
        self.cursos_inscritos.append(curso)
        return True

    
    def get_datos_contacto(self):
        return f"[Alumno] {self._nombre} | Matrícula: {self.__numero_matricula} | Correo: {self._correo}"


class Profesor(Persona):
    def __init__(self, rut, nombre, correo, departamento, especialidad):
       
        super().__init__(rut, nombre, correo) 
        self.__departamento = departamento
        self.__especialidad = especialidad
        self.cursos_dictados = []

    def asignar_curso(self, curso):
        self.cursos_dictados.append(curso)

    
    def calificar_alumno(self, evaluacion, nota_base, nota_extra=0):
        nota_final = nota_base + nota_extra
        evaluacion.asignar_nota(nota_final)
        print(f"El profesor {self._nombre} asignó un {nota_final} a la evaluación '{evaluacion.titulo}'.")

    
    def get_datos_contacto(self):
        return f"[Profesor] {self._nombre} | Depto: {self.__departamento} | Correo: {self._correo}"


class Asignatura:
    def __init__(self, codigo, nombre, creditos):
        self.__codigo = codigo
        self.__nombre = nombre
        self.__creditos = creditos

    def get_detalles_asignatura(self):
        return f"{self.__codigo} - {self.__nombre} ({self.__creditos} créditos)"


class Evaluacion:
    def __init__(self, titulo, ponderacion):
        self.titulo = titulo
        self.__ponderacion = ponderacion
        self.__nota_obtenida = 0.0

    def asignar_nota(self, nota):
        self.__nota_obtenida = nota

    def get_nota(self):
        return self.__nota_obtenida


class Curso:
    def __init__(self, semestre, anio, asignatura):
        self.__semestre = semestre
        self.__anio = anio
        self.asignatura = asignatura 
        self.alumnos = [] 
        
   
        self.evaluaciones = [] 

    def agregar_alumno(self, alumno):
        self.alumnos.append(alumno)
        
        alumno.inscribir_curso(self)
        return True

    def crear_evaluacion(self, titulo, ponderacion):
      
        nueva_evaluacion = Evaluacion(titulo, ponderacion)
        self.evaluaciones.append(nueva_evaluacion)
        return nueva_evaluacion

    def generar_acta_notas(self):
        print(f"\n--- ACTA DE NOTAS: {self.asignatura.get_detalles_asignatura()} ---")
        for alumno in self.alumnos:
            print(f"Alumno: {alumno.get_nombre()}")
            for eval in self.evaluaciones:
                print(f"  - {eval.titulo}: {eval.get_nota()}")
        print("--------------------------------------------------")