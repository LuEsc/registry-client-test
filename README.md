# Examen | Client Management | Angular

## Overview

Este proyecto es una aplicación de gestión de clientes que permite crear, editar, eliminar y listar clientes.
sigue de manera simplificada el feature-driven arquitectura para poder separar con claridad y modular la aplicacion. se hizo la migracion de este proyecto a arranque con standalone components eliminando el uso de modulos, para mejor claridad y legibilidad, aprovechando la simplicidad de este enfoque, permitiendo que cada componente declare sus propias dependencias, reduciendo el tamano de configuracion de modulos, mejorando asi la experiencia de desarrollo

## Estructura de proyecto

    src/app/
    ├── features/                    # Feature modules
    │   └── clients/                 # Client management feature
    ├── interfaces/                  # TypeScript interfaces and types
    ├── services/                    # Application services
    ├── shared/                      # Shared utilities and resources
    └── utils/                       # Utility functions and classes

## Explicacion de la estructura

### features/

Contiene modulos de caracteristicas de la logica del negocio organizados por dominio.

### features/clients

Funcionalidad de gestion de clientes que contiene:

- **Components**: Componentes Dumb (o solo UI).
- **Componente contenedor**: Componente Smart que gestiona el estado y la logica de negocio.

Proposito: Encapsular toda la funcionalidad relacionada con clientes en un solo lugar. Siguiendo el principio de responsabilidad unica y cohesion.

### Shared

Contiene componentes y utilidades compartidas que pueden ser utilizados por otros modulos.

- **footer**: componente con proyeccion de contenido que lo hace flexible para ser utilizado en cualquier parte de la aplicacion e incorporar contenido personalizado, manteniendo una base de estilos y estructura.
- **notification-message**: componente que muestra notificaciones de manera centralizada y consistente en toda la aplicacion.
- **notification-service**: servicio que maneja la logica de notificaciones.
- **header**: componente con proyeccion de contenido que lo hace flexible para ser utilizado en cualquier parte de la aplicacion e incorporar contenido personalizado, manteniendo una base de estilos y estructura.
- **form-field-error**: componente que muestra errores de validacion de formularios de manera centralizada y consistente en toda la aplicacion.

### interfaces/

Contiene interfaces y tipos de datos que pueden ser utilizados por otros modulos.

- **Client**: interface que define la estructura de un cliente.

### services/

Contiene servicios de aplicacion que pueden ser utilizados por otros modulos.

- **ClientService**: servicio que maneja la logica de negocio de clientes.

### utils/

Contiene utilidades y herramientas que pueden ser utilizados por otros modulos.

- **message.constants**: archivo que contiene constantes de mensajes que se utilizan en toda la aplicacion.
- **idGenerator**: archivo que contiene una funcion que genera un id unico para cada cliente.
- **local-storage**: archivo que contiene funciones necesarios que maneja el almacenamiento de datos en el localStorage.

### components/

Contiene componentes que pueden ser utilizados por otros modulos.

- **client-details-dialog**: componente que muestra los detalles de un cliente.
- **client-form**: componente que muestra el formulario de creacion y edicion de un cliente.
- **client-list**: componente que muestra la lista de clientes.
- **confirmation-dialog**: componente que muestra un dialogo de confirmacion.

## Instalacion de dependencias

Para instalar las dependencias, se debe ejecutar el siguiente comando:

```bash
npm install
```

## Ejecucion

Para ejecutar el proyecto, se debe ejecutar el siguiente comando:

```bash
ng serve
```
