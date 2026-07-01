## Resumen actividad 5

### Que ventajas tiene el ORM frente a SQL tradicional

El ORM es mas facil de usar porque trabajas con objetos de Python en vez de escribir SQL a mano. No tienes que preocuparte por que base de datos estas usando porque Django se encarga de adaptar las consultas. Ademas es mas seguro porque escapa los valores automaticamente y evita inyeccion SQL. Otra ventaja es que los resultados son objetos con metodos, no solo filas de datos.

### Cuando conviene usar SQL directo desde Django

A veces el ORM no es suficiente. Por ejemplo cuando necesitas hacer consultas muy complejas con subconsultas o funciones que el ORM no soporta bien. Tambien si necesitas optimizar una consulta que es muy lenta, a veces escribiendo SQL a mano se puede hacer mas rapido. Para reportes o migraciones de datos tambien es mas practico usar SQL directo.

### Dificultades que tuve

Al principio me costaron los filtros con doble guion bajo como __gt y __lt, y aveces me confundi entre exclude y filter. Con raw() tuve que asegurarme que las columnas devueltas coincidieran con el modelo o daba error. Las anotaciones con annotate tambien fueron complicadas de entender al principio, sobre todo combinarlas con values para agrupar bien. En general hay que practicar bastante para acostumbrarse.
