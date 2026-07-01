

• ¿Qué diferencia notaste entre write() y append()?
La diferencia principal es que write() sobrescribe el contenido existente del archivo (en modo 'w'), eliminando todo lo que había antes, mientras que append() ('a') añade contenido al final del archivo sin borrar lo existente. Write() es útil para crear o reemplazar archivos, mientras que append() es ideal para agregar información sin perder datos previos.

• ¿Qué ventaja tiene usar with open(...) frente a abrir y cerrar manualmente?
Usar with open(...) asegura que el archivo se cierre automáticamente al salir del bloque with, incluso si ocurre una excepción. Esto previene fugas de recursos y errores comunes como olvidar cerrar el archivo manualmente con .close(). Hace el código más limpio, seguro y menos propenso a errores, siguiendo las mejores prácticas de Python.