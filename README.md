# Conversor de unidades de datos
 
Web app sencilla para convertir entre bytes, kilobytes, megabytes, gigabytes, terabytes, petabytes y exabytes.
Deployed on https://jacobodev.github.io/conversor-unidades-datos/

## Funciones
 
- Conversión instantánea.
- Sistema binario: 1 KB = 1024 B.
- Sistema decimal: 1 KB = 1000 B.
- Bytes y bits (1 B = 8 b), por ejemplo 100 Mb = 12,5 MB. Los símbolos distinguen mayúsculas: `MB` es megabytes y `Mb` megabits.
- Intercambio rápido de unidades.
- Copia del resultado.
- Diseño responsive para móvil y ordenador.
 
## Ejecutar
 
La app usa módulos ES, así que hay que servir la carpeta con cualquier servidor estático (abrir `index.html` directamente con `file://` puede fallar en algunos navegadores):
 
```bash
python3 -m http.server 8000
```
 
Después entra en <http://localhost:8000>.
 
## Pruebas
 
La lógica de conversión vive en `converter.mjs` y se prueba con el ejecutor de pruebas integrado en Node (sin instalar nada):
 
```bash
node --test
```
 
## Tecnologías
 
HTML, CSS y JavaScript sin dependencias.
 
## Autor
 
Jacobo Pereira Lacomba.