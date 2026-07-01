```mermaid
erDiagram
    estudiantes ||--o{ matriculas : "se_matricula"
    cursos ||--o{ matriculas : "tiene_matriculados"

    estudiantes {
        string rut PK
        string nombre
        string correo
    }

    cursos {
        string codigo PK
        string nombre
        string docente
    }

    matriculas {
        string rut FK
        string codigo FK
        date fecha_inscripcion
        int año_inscripcion
    }
```