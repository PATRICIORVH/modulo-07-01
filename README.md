# Módulo 7 - Lección 01: Ejercicio Práctico - Node + pg

Se creó una aplicación desarrollada con **Node.js y PostgreSQL**, que permite conectarse a una base de datos local utilizando el paquete **pg**.

El sistema incluye un **backend con endpoints GET** para consultar datos y un **frontend simple** que permite visualizar la información de finanzas y clientes desde el navegador.

### Objetivo de la aplicación

El objetivo de este proyecto es implementar una aplicación en Node.js que se conecte a PostgreSQL utilizando pool de conexiones.

Además se implementa un frontend básico para mostrar los datos obtenidos desde la base de datos.



## Paso 1 – Inicializar proyecto Node

Se creó la carpeta del proyecto y se inicia Node utilizando el comando:

npm init -y

También se instalan los paquetes necesarios para trabajar con PostgreSQL y variables de entorno.

![Paso 1](img/01.paso-1-node.png)



## Paso 2 – Crear archivo .gitignore

En este paso se crea el archivo **.gitignore** para evitar subir archivos que no son necesarios al repositorio.

![Paso 2](img/02.paso-2-.gitignore.png)



## Paso 3 – Configurar archivo .env

Se crea el archivo **.env** para guardar los datos de conexión a PostgreSQL.

Aquí se configuran el host, puerto, usuario, contraseña, base de datos y también el `DATABASE_URL`.

![Paso 3](img/03.paso-3-.env.png)



## Paso 4 – Crear servidor en Node

Se crea el archivo **server.js** donde se configura el servidor utilizando el módulo `http`.

Se importan los paquetes necesarios y se crean los pools de conexión para PostgreSQL.

![Paso 4](img/04.paso-4-serverjs.png)

![Paso 4](img/04.1.paso-4-serverjs.png)



## Paso 5 – Conectar con PostgreSQL

Se trabaja la conexión del servidor con PostgreSQL y se agregan las funciones necesarias para inicializar las tablas.

También se prepara la lógica para trabajar con la base de datos reutilizada.

![Paso 5](img/05.paso5-serverjs.png)



## Paso 6 – Probar endpoints GET

Se prueban los endpoints GET para devolver la información en formato JSON desde PostgreSQL.

Endpoint de finanzas:

![Paso 6](img/06.1.get-finanzas.png)

Endpoint de clientes:

![Paso 6](img/06.get-clientes.png)



## Paso 7 – Crear páginas HTML

Se crean las páginas HTML para mostrar la información desde el navegador.

Se trabajan las vistas de:
- `clientes.html`
- `finanzas.html`

![Paso 7](img/07.1-clientes.png)

![Paso 7](img/07.2.finanzas.png)



## Paso 8 – Crear página principal y navegación

Se agrega la página principal `index.html` y se deja la navegación entre las distintas vistas del proyecto.

También se ajusta el servidor para servir correctamente los archivos HTML, CSS y JS.

![Paso 8](img/07.3.index.png)

![Paso 8](img/08.paso-8-navegador.png)



## Paso 9 – Crear JavaScript del frontend

Se crean los archivos JavaScript del frontend para consumir los endpoints usando `fetch()` y mostrar los datos en pantalla.

Vista clientes:

![Paso 9](img/09-paso-9-clientes.png)

Vista finanzas:

![Paso 9](img/09-paso-9-finanzas.png)



## Paso 10 – Agregar estilos CSS

En este paso se crea el archivo **style.css** para mejorar el diseño visual de las páginas.

Se aplica estilo tanto a la tabla de finanzas como a la lista de clientes.

Finanzas con estilos:

![Paso 10](img/10.1.stylecss-finanzas.png)

Clientes con estilos:

![Paso 10](img/10.2.stylecss-clientes.png)



## Paso 11 – Resultado final

Finalmente el proyecto queda funcionando correctamente tanto en backend como en frontend.

Se puede acceder a la página principal, a la vista de finanzas y a la vista de clientes desde el navegador.

Pantalla principal:

![Paso 11](img/11.1.final-principal.png)

Pantalla finanzas:

![Paso 11](img/11.2.final-finanzas.png)

Pantalla clientes:

![Paso 11](img/11.3.final-clientes.png)



## Archivos del proyecto

**server.js**: Archivo principal del servidor donde se implementa la conexión con PostgreSQL y las rutas del sistema.

**package.json**: Archivo de configuración del proyecto Node que contiene las dependencias utilizadas.

**package-lock.json**: Archivo generado automáticamente por npm que registra las versiones exactas de las dependencias.

**node_modules/**: Carpeta que contiene todas las librerías instaladas con npm.

**public/index.html**: Página principal del proyecto.

**public/finanzas.html**: Vista que muestra la información de finanzas en una tabla.

**public/clientes.html**: Vista que muestra la información de clientes en una lista.

**public/js/finanzas.js**: Archivo JavaScript que consume el endpoint `/finanzas`.

**public/js/clientes.js**: Archivo JavaScript que consume el endpoint `/clientes`.

**public/css/style.css**: Archivo de estilos del frontend.

**img/**: Carpeta que contiene las capturas de pantalla utilizadas como evidencia del desarrollo paso a paso.



## Autor

Patricio Valenzuela



## Repositorio GitHub

https://github.com/PATRICIORVH/modulo-07-01

