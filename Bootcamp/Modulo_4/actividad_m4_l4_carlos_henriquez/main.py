
from modelos import Alumno, Profesor, Asignatura, Curso

def main():
    print("Iniciando Sistema Educacional...\n")


    profe_python = Profesor("11.111.111-1", "Milton Valdebenito Kelly", "m.valdebenito@sustantiva.cl", "Informática", "Desarrollo Backend")
    alumno1 = Alumno("22.222.222-2", "Carlos Felipe Henríquez", "carlos.henriquez@gmail.com", "MAT-2026", "Ingeniería")
    asignatura_prog = Asignatura("PRG101", "Programación Full Stack", 10)

   
    curso_python = Curso(1, 2026, asignatura_prog)
    profe_python.asignar_curso(curso_python)
    curso_python.agregar_alumno(alumno1)

  
    print("--- Probando Polimorfismo ---")
 
    print(profe_python.get_datos_contacto())
    print(alumno1.get_datos_contacto())

  
    prueba1 = curso_python.crear_evaluacion("Prueba Teórica Python", 0.4)
    proyecto_final = curso_python.crear_evaluacion("Proyecto Django", 0.6)

    print("\n--- Probando Sobrecarga de Métodos ---")
    profe_python.calificar_alumno(prueba1, 5.5) 
    
    
    profe_python.calificar_alumno(proyecto_final, 6.0, 0.5) 
   
    curso_python.generar_acta_notas()

if __name__ == "__main__":
    main()