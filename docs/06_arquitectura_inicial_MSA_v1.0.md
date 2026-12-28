# MSA-DOC-06 – Arquitectura inicial del sistema MSA

**Versión:** 1.0  
**Fecha:** diciembre de 2026  
**Estado:** Arquitectura inicial de referencia  
**Proyecto:** Sistema de Administración del Mantenimiento (MSA)

## 1. Propósito

Este documento establece la arquitectura inicial de referencia del Sistema de Administración del Mantenimiento (MSA). Define los principios, componentes, tecnologías, responsabilidades modulares y criterios técnicos que orientarán el diseño detallado y la implementación.

La arquitectura se plantea como una línea base técnica evolutiva. Las decisiones podrán ajustarse mediante control de cambios cuando el análisis detallado, las pruebas o las necesidades del producto lo justifiquen.

## 2. Alcance

La arquitectura cubre la aplicación web MSA, su backend, API REST, persistencia de datos, seguridad, pruebas y estrategia general de despliegue. El frontend será una aplicación desacoplada que consumirá la API.

El sistema está orientado inicialmente a apoyar la gestión del mantenimiento de activos y equipos, incluyendo hojas de vida, planes preventivos, programación, órdenes de trabajo, ejecución, legalización, historial e indicadores básicos.

Este documento no constituye un diseño físico definitivo de base de datos ni reemplaza los diagramas de análisis, el modelo entidad-relación o la especificación detallada de cada módulo.

## 3. Contexto y alcance funcional de la solución

El flujo principal que debe soportar la solución es:

1. Registrar y mantener la información de los activos.
2. Definir planes de mantenimiento preventivo y sus actividades.
3. Generar ocurrencias de mantenimiento de acuerdo con la planificación.
4. Consultar la programación en un calendario.
5. Crear órdenes de trabajo y asignar responsables.
6. Registrar la ejecución, tiempos, materiales y soportes.
7. Revisar y legalizar las órdenes.
8. Consultar el historial e indicadores de mantenimiento.

La solución debe permitir que las funciones se organicen por módulos y evolucionen sin convertir cada capacidad funcional en una aplicación independiente.

## 4. Principios arquitectónicos

| Principio | Aplicación en MSA |
|---|---|
| API-first | Los contratos de la API se diseñan y documentan antes de acoplar la interfaz de usuario a la implementación. |
| Modularidad | Cada módulo agrupa una capacidad del negocio y expone interfaces explícitas. |
| Separación de responsabilidades | Controladores, servicios de aplicación, entidades y mecanismos de persistencia tienen responsabilidades diferenciadas. |
| Bajo acoplamiento | Los módulos evitan depender directamente de detalles internos de otros módulos. |
| Seguridad por diseño | Autenticación, autorización, validación y aislamiento organizacional se consideran desde la arquitectura. |
| Integridad de datos | Las operaciones críticas se ejecutan con transacciones y reglas del lado del servidor. |
| Trazabilidad | Los cambios relevantes y las operaciones sensibles deben poder auditarse. |
| Evolución controlada | Las funcionalidades futuras se incorporan sin comprometer el alcance inicial. |
| Pruebas | La lógica de negocio debe poder verificarse mediante pruebas automatizadas. |

## 5. Estilo arquitectónico

Se adopta inicialmente un **monolito modular** para el backend, implementado con NestJS sobre Node.js y TypeScript.

En este enfoque, el sistema se despliega inicialmente como una aplicación backend principal, pero su código se divide en módulos con límites y responsabilidades definidos. Esto reduce la complejidad operativa frente a una arquitectura de microservicios y mantiene la posibilidad de extraer componentes en el futuro si existe una necesidad real.

No se plantea iniciar el proyecto con microservicios. La separación modular debe ser suficiente para organizar el dominio, facilitar las pruebas y permitir el crecimiento.

### 5.1 Vista lógica general

```mermaid
flowchart TB
    U[Usuarios del MSA] --> FE[Aplicación web / Frontend desacoplado]
    FE --> API[API REST]
    API --> AUTH[Autenticación y autorización]
    API --> APP[Backend NestJS - Monolito modular]
    APP --> MOD[ Módulos de negocio ]
    MOD --> ORM[TypeORM]
    ORM --> DB[(MySQL)]
    APP --> DOC[OpenAPI / Swagger]
    APP --> LOG[Auditoría y registros técnicos]
```

La documentación OpenAPI/Swagger describe los contratos disponibles; no es un componente de ejecución separado del backend.

## 6. Arquitectura tecnológica

| Capa / responsabilidad | Tecnología prevista | Función |
|---|---|---|
| Entorno de ejecución backend | Node.js | Ejecutar la aplicación del servidor. |
| Lenguaje backend | TypeScript | Tipado estático y organización del código. |
| Framework backend | NestJS | Estructura modular, inyección de dependencias y construcción de la API. |
| Comunicación | REST / JSON sobre HTTP(S) | Intercambio entre frontend y backend. |
| Persistencia | MySQL | Almacenamiento relacional de la información. |
| Acceso a datos | TypeORM | Mapeo objeto-relacional y gestión de persistencia. |
| Contrato y documentación API | OpenAPI / Swagger | Documentar endpoints, parámetros, esquemas y respuestas. |
| Control de versiones | Git y GitHub | Historial de cambios y colaboración. |
| Pruebas | Vitest, sujeto a integración por módulo | Automatizar pruebas unitarias y de integración. |
| Contenedores | Docker, previsto | Estandarizar entornos de desarrollo y despliegue cuando se incorpore. |

La tecnología del frontend se mantiene desacoplada y pendiente de decisión definitiva. La arquitectura no debe depender de un framework específico de interfaz.

## 7. Organización del backend

El backend se organizará por módulos de dominio. Cada módulo tendrá una responsabilidad funcional delimitada y podrá contener controladores, servicios, DTO, entidades, repositorios o adaptadores, según corresponda.

### 7.1 Módulos funcionales previstos

| Módulo | Responsabilidad principal |
|---|---|
| organizations | Organizaciones y contexto de aislamiento de datos. |
| users | Administración de usuarios. |
| auth | Inicio de sesión, autenticación y emisión/validación de credenciales. |
| assets | Activos, hojas de vida y documentos asociados. |
| maintenance-plans | Planes preventivos, frecuencias y actividades. |
| maintenance-scheduling | Generación y consulta de programación y calendario. |
| work-orders | Órdenes de trabajo, asignación, ejecución, revisión y legalización. |
| materials | Catálogo de materiales y registro de materiales utilizados. |
| indicators | Definición y consulta de indicadores básicos. |
| reports | Consultas y reportes operativos. |
| documents | Gestión lógica de documentos y soportes, coordinada con almacenamiento. |

Los módulos de notificaciones, inventario integral y analítica avanzada se consideran capacidades evolutivas. Su incorporación dependerá de la priorización y de la evolución del alcance.

### 7.2 Reglas de organización

- Los controladores reciben solicitudes HTTP, validan el contrato de entrada y delegan el caso de uso.
- Los servicios contienen la coordinación de la lógica de aplicación y las reglas de negocio.
- Los DTO definen y validan los datos de entrada y salida de la API.
- Las entidades TypeORM representan el modelo persistente que se defina en el diseño de datos.
- La lógica de un módulo no debe acceder de forma arbitraria a tablas o detalles internos de otro módulo.
- Las dependencias entre módulos deben ser explícitas y mantenerse orientadas a contratos públicos.
- Las operaciones que involucren varios cambios relacionados deben definir límites transaccionales.

## 8. Arquitectura de datos y persistencia

MySQL será el motor relacional y TypeORM será la herramienta de mapeo objeto-relacional.

El modelo físico se definirá después de elaborar y revisar el modelo entidad-relación y el diccionario de datos. Por tanto, este documento no fija todavía todas las tablas, columnas, índices ni restricciones físicas.

### 8.1 Criterios de persistencia

- Usar claves primarias y relaciones explícitas.
- Definir restricciones de integridad en la base de datos cuando corresponda.
- Utilizar transacciones en operaciones críticas, especialmente en la generación de consecutivos y legalización de órdenes.
- Mantener trazabilidad de cambios relevantes.
- Evitar la eliminación física de registros que formen parte del historial operativo; aplicar estados o mecanismos de conservación según el diseño.
- Gestionar fechas y horas con una política consistente, considerando la zona horaria de Colombia para la presentación y programación.
- Diseñar índices a partir de consultas y patrones de acceso identificados.

### 8.2 Migraciones

La evolución del esquema de base de datos se realizará mediante migraciones versionadas. La opción `synchronize` de TypeORM debe permanecer deshabilitada en entornos controlados; los cambios estructurales se aplicarán mediante migraciones revisadas.

## 9. API REST y contratos

La API será la frontera de comunicación entre el frontend y el backend. Los endpoints se organizarán por recursos y capacidades de negocio.

Criterios iniciales:

- Usar métodos HTTP de acuerdo con la semántica de la operación.
- Mantener formatos JSON consistentes.
- Definir DTO y validaciones del lado del servidor.
- Aplicar códigos HTTP adecuados y respuestas de error previsibles.
- Documentar endpoints, parámetros, esquemas y respuestas mediante OpenAPI/Swagger.
- Considerar versionamiento de API cuando sea necesario introducir cambios incompatibles.
- No confiar en identificadores de organización, roles o permisos enviados por el cliente sin validación del servidor.

## 10. Seguridad y control de acceso

La seguridad será transversal a todos los módulos.

### 10.1 Autenticación y autorización

- El acceso a funciones protegidas requiere una identidad autenticada.
- La autorización se resolverá mediante roles y permisos asociados al usuario.
- Los perfiles funcionales previstos incluyen líder de mantenimiento, asistente administrativo, técnico de mantenimiento y administrador del sistema.
- Los permisos efectivos se validarán en el backend; ocultar controles en el frontend no constituye autorización.

### 10.2 Aislamiento por organización

La solución contempla separación de información por organización. El contexto organizacional debe obtenerse y verificarse en el servidor a partir de la identidad y las reglas de acceso; no debe aceptarse como confiable un `organizationId` arbitrario enviado por el cliente.

### 10.3 Auditoría

Se deben registrar las operaciones sensibles y los cambios relevantes, incluyendo la identidad que ejecuta la acción, la fecha y hora, el tipo de operación y la referencia al registro afectado. El detalle final de eventos y retención se precisará durante el diseño.

## 11. Reglas transversales de negocio que condicionan la arquitectura

1. **Consecutivos de órdenes:** la asignación debe evitar duplicados ante solicitudes concurrentes y realizarse de forma transaccional.
2. **Legalización:** una orden legalizada debe quedar protegida frente a modificaciones ordinarias. Cualquier corrección posterior debe seguir un mecanismo autorizado y auditable.
3. **Historial:** los registros históricos de mantenimiento deben conservar su trazabilidad.
4. **Reprogramación:** deben conservarse la fecha anterior, la nueva fecha, el motivo y el usuario responsable.
5. **Validación:** las reglas críticas se ejecutan en el backend, independientemente de las validaciones de interfaz.
6. **Indicadores:** las fórmulas configurables deben evaluarse mediante un mecanismo controlado; no se debe ejecutar código arbitrario suministrado por usuarios.
7. **Fechas:** las reglas de calendario deben considerar una zona horaria definida y evitar inconsistencias entre almacenamiento, servidor y presentación.

## 12. Integración con el frontend

El frontend será una aplicación web independiente que consumirá exclusivamente los contratos publicados por la API para las operaciones del sistema.

Esta separación permite cambiar o evolucionar la tecnología de interfaz sin trasladar reglas de negocio al cliente. La interfaz podrá encargarse de presentación, navegación y validaciones de experiencia de usuario, pero las decisiones de seguridad, integridad y autorización permanecerán en el backend.

La tecnología específica del frontend, su estructura de componentes y su estrategia de despliegue se definirán en una decisión técnica posterior.

## 13. Pruebas y calidad técnica

La estrategia de pruebas se desarrollará progresivamente:

- **Unitarias:** verificar servicios, reglas de negocio y funciones aisladas.
- **Integración:** comprobar interacción entre módulos, persistencia y transacciones.
- **API:** validar contratos, códigos de respuesta, autorización y escenarios de error.
- **Regresión:** comprobar que los cambios no deterioren funciones existentes.

Vitest es la herramienta prevista para automatización de pruebas, sujeto a la configuración definitiva del proyecto. Las pruebas deben contemplar escenarios de permisos, aislamiento organizacional, concurrencia de consecutivos y protección de órdenes legalizadas.

## 14. Despliegue y operación

La solución se preparará para ejecutarse en entornos diferenciados de desarrollo, pruebas y producción.

Criterios previstos:

- Configuración por variables de entorno y secretos fuera del repositorio.
- No versionar credenciales, archivos `.env` ni datos sensibles.
- Ejecutar migraciones de forma controlada antes o durante las liberaciones.
- Mantener registros técnicos que faciliten diagnóstico.
- Definir procedimientos de respaldo y recuperación de MySQL.
- Evaluar Docker para estandarizar entornos y facilitar despliegues.
- Documentar el procedimiento de instalación y actualización cuando se concrete la infraestructura.

La infraestructura, proveedor de alojamiento, dominio, certificados, monitoreo y política de respaldos quedan sujetos a definición en la etapa de implementación.

## 15. Estado de implementación y decisiones

### 15.1 Estado conocido al elaborar este documento

| Elemento | Estado |
|---|---|
| Estructura modular inicial de NestJS | Creada. |
| Conexión de backend con MySQL | Probada correctamente. |
| TypeORM | Configurado en el proyecto. |
| Entidades definitivas | Pendientes del modelo de datos. |
| Migraciones de base de datos | Pendientes. |
| Modelo entidad-relación | Pendiente de diseño y revisión. |
| Módulos funcionales completos | Pendientes de implementación progresiva. |
| Frontend | Tecnología y estructura definitiva pendientes. |
| Docker | Previsto; verificar configuración efectiva antes de declararlo implementado. |
| Pruebas automatizadas | Herramienta prevista; cobertura por desarrollar. |

### 15.2 Decisiones pendientes

- Definir y revisar el modelo entidad-relación y el diccionario de datos.
- Establecer los contratos detallados de cada módulo y sus endpoints.
- Definir el mecanismo concreto de autenticación y gestión de sesiones/tokens.
- Precisar la política de almacenamiento de archivos y soportes.
- Seleccionar la tecnología del frontend.
- Definir infraestructura y estrategia de despliegue.
- Precisar política de respaldos, recuperación y retención de auditoría.

Estas decisiones no impiden establecer la arquitectura inicial, pero deberán resolverse antes de implementar las capacidades que dependan de ellas.

## 16. Trazabilidad con los requisitos

La arquitectura proporciona la organización técnica para implementar los requisitos funcionales y no funcionales definidos en la matriz de requisitos DOC-04 y desarrollados en la ERS DOC-05.

La relación detallada entre cada requisito, módulo, componente, endpoint, entidad y prueba se completará progresivamente durante el diseño detallado. Los requisitos evolutivos deben conservar su clasificación y no se consideran automáticamente incluidos en la primera versión.

## 17. Control de cambios

| Versión | Fecha | Descripción |
|---|---|---|
| 1.0 | Diciembre de 2026 | Emisión inicial de la arquitectura de referencia del MSA. |

---

**Fin del documento MSA-DOC-06.**
