# MSA – Sistema de Administración del Mantenimiento
## Informe de elicitación de requisitos

**Identificador:** MSA-DOC-02  
**Versión:** 1.0  
**Fecha:** diciembre de 2026  
**Estado:** Línea base de requisitos identificados

## 1. Objetivo

Documentar el proceso de identificación y organización de las necesidades funcionales y no funcionales que debe atender el sistema MSA, tomando como referencia el proceso de mantenimiento caracterizado y la información obtenida durante el levantamiento inicial de necesidades.

## 2. Alcance

La elicitación comprende las necesidades relacionadas con la gestión de activos y sus hojas de vida, la planificación del mantenimiento preventivo, la programación de actividades, la generación y seguimiento de órdenes de trabajo, el registro de ejecución, la legalización de intervenciones y la consulta de indicadores e información histórica.

El alcance se centra en establecer una base funcional coherente para el diseño y desarrollo inicial del producto MSA.

## 3. Fuentes y técnica de recolección

Como fuente principal del levantamiento inicial se considera la entrevista realizada al ingeniero Luis Cordero, jefe de mantenimiento, complementada con el conocimiento del proceso operativo de mantenimiento y el análisis de sus actividades.

La entrevista se utiliza como antecedente del levantamiento. Debido a que no se dispone actualmente de una transcripción o formulario con las respuestas literales, este informe presenta una **síntesis funcional reconstruida** a partir de las necesidades y requisitos que se derivaron del levantamiento inicial. Por tanto, los enunciados de la sección 4 no son citas textuales ni deben atribuirse como respuestas literales del entrevistado.

## 4. Síntesis de necesidades identificadas

Las siguientes formulaciones representan la interpretación funcional de las necesidades que dieron origen al alcance del MSA. Se presentan como necesidades del proceso, no como transcripción de preguntas y respuestas.

### 4.1 Información centralizada de los equipos

**Necesidad identificada:** disponer de información organizada y consultable de los equipos y activos sujetos a mantenimiento.

**Interpretación funcional:** el sistema debe permitir registrar, consultar y actualizar la hoja de vida de cada activo, incluyendo sus datos de identificación, características técnicas, ubicación, documentación y antecedentes de mantenimiento.

**Requisito derivado:** gestión de activos y hojas de vida.

### 4.2 Planeación del mantenimiento preventivo

**Necesidad identificada:** establecer las actividades preventivas que corresponden a cada equipo y conservar la periodicidad definida para su ejecución.

**Interpretación funcional:** el sistema debe permitir crear planes de mantenimiento asociados a los activos, definir tareas y frecuencias, y utilizar esa información para generar las actividades programadas.

**Requisito derivado:** gestión de planes de mantenimiento preventivo.

### 4.3 Consulta de actividades en un calendario

**Necesidad identificada:** visualizar las actividades de mantenimiento previstas y conocer qué trabajos corresponden a una fecha determinada.

**Interpretación funcional:** el sistema debe presentar las ocurrencias programadas en un calendario y permitir consultar el detalle de las actividades de cada día.

**Requisito derivado:** programación y calendario de mantenimiento.

### 4.4 Generación y seguimiento de órdenes de trabajo

**Necesidad identificada:** formalizar los trabajos de mantenimiento mediante órdenes identificables y mantener su seguimiento durante el proceso.

**Interpretación funcional:** el sistema debe permitir generar órdenes de trabajo relacionadas con los activos y las actividades programadas, asignarles un consecutivo único y consultar su estado.

**Requisito derivado:** gestión de órdenes de trabajo.

### 4.5 Asignación de responsables

**Necesidad identificada:** identificar quién debe ejecutar cada trabajo y facilitar la consulta de las actividades asignadas.

**Interpretación funcional:** los perfiles autorizados deben poder asignar manualmente técnicos responsables a las órdenes de trabajo. El técnico debe consultar las órdenes que tiene asignadas.

**Requisito derivado:** asignación y consulta de órdenes por responsable.

### 4.6 Registro de la ejecución

**Necesidad identificada:** conservar información de lo que realmente se realizó durante una intervención de mantenimiento.

**Interpretación funcional:** el sistema debe permitir registrar las tareas ejecutadas, tiempos empleados, materiales utilizados, observaciones, resultados y soportes asociados a la intervención.

**Requisito derivado:** registro de ejecución de órdenes de trabajo.

### 4.7 Revisión y legalización

**Necesidad identificada:** diferenciar el registro de ejecución de la revisión y cierre formal de una intervención.

**Interpretación funcional:** el sistema debe permitir que los usuarios autorizados revisen la información registrada y legalicen la orden conforme a los permisos definidos.

**Requisito derivado:** revisión y legalización de órdenes de trabajo.

### 4.8 Reprogramación de actividades

**Necesidad identificada:** gestionar las actividades que no puedan ejecutarse en la fecha prevista sin perder su trazabilidad.

**Interpretación funcional:** el sistema debe permitir reprogramar una actividad, registrar el motivo y conservar la relación con la fecha y programación originales.

**Requisito derivado:** gestión de reprogramaciones.

### 4.9 Historial e indicadores de mantenimiento

**Necesidad identificada:** consultar las intervenciones realizadas y disponer de información consolidada para el seguimiento de la gestión de mantenimiento.

**Interpretación funcional:** las órdenes legalizadas deben alimentar el historial de mantenimiento de los activos. El sistema debe permitir consultar indicadores y reportes construidos a partir de la información registrada.

**Requisito derivado:** historial de mantenimiento, indicadores y reportes.

### 4.10 Control de acceso según responsabilidades

**Necesidad identificada:** organizar el acceso a las funciones y a la información de acuerdo con las responsabilidades de cada perfil.

**Interpretación funcional:** el sistema debe administrar usuarios, roles y permisos para diferenciar las acciones disponibles para el líder de mantenimiento, el asistente administrativo, el técnico y el administrador del sistema.

**Requisito derivado:** gestión de usuarios, roles y permisos.

## 5. Perfiles de usuario considerados

- **Líder de mantenimiento:** consulta la programación, supervisa las actividades, revisa información de gestión y ejecuta las acciones de aprobación o legalización que le correspondan según los permisos asignados.
- **Asistente administrativo:** registra y actualiza información de activos, planes, programación, órdenes y documentación, de acuerdo con sus permisos.
- **Técnico de mantenimiento:** consulta las órdenes asignadas y registra la ejecución, tiempos, materiales, observaciones y soportes.
- **Administrador del sistema:** administra organizaciones, usuarios, roles, permisos y parámetros generales de la plataforma.

## 6. Requisitos no funcionales identificados como criterios de producto

Además de las funciones del sistema, se consideran los siguientes criterios transversales para orientar su diseño:

- **Seguridad:** autenticación y autorización de usuarios mediante roles y permisos.
- **Trazabilidad:** conservación de la relación entre activos, planes, programación, órdenes, ejecuciones e historial.
- **Integridad de la información:** validaciones para evitar inconsistencias y proteger los registros de mantenimiento.
- **Usabilidad:** interfaces organizadas según las tareas y responsabilidades de cada perfil.
- **Mantenibilidad y escalabilidad:** arquitectura modular que permita incorporar nuevas capacidades sin acoplar innecesariamente los componentes existentes.
- **Disponibilidad y rendimiento:** operación adecuada para consultas y registros habituales del proceso de mantenimiento.

Estos criterios constituyen una línea base inicial de calidad del producto y deberán concretarse en métricas verificables durante las etapas de diseño y pruebas.

## 7. Priorización funcional inicial

La primera versión del MSA prioriza el flujo operativo principal:

1. Registrar activos y mantener sus hojas de vida.
2. Definir planes y tareas de mantenimiento preventivo.
3. Generar y consultar la programación.
4. Crear y asignar órdenes de trabajo.
5. Registrar la ejecución de las intervenciones.
6. Revisar y legalizar las órdenes.
7. Consultar el historial de mantenimiento.

La gestión avanzada de inventarios, notificaciones externas y capacidades analíticas ampliadas podrá incorporarse de forma incremental, según la evolución del producto.

## 8. Resultado del levantamiento

El levantamiento permitió estructurar un conjunto de necesidades que orienta el alcance funcional del MSA y establece la base para su especificación. Las necesidades identificadas se organizan en torno al ciclo de mantenimiento del activo: registro, planificación, programación, ejecución, legalización y consulta histórica.

## 9. Trazabilidad hacia los siguientes artefactos

Los resultados de este informe sirven como entrada para:

- El mapa de procesos del sistema MSA.
- La matriz de requisitos funcionales y no funcionales.
- La especificación de requisitos de software.
- El diseño inicial de módulos, datos y arquitectura.

## 10. Control de cambios

| Versión | Fecha | Descripción |
|---|---|---|
| 1.0 | Diciembre de 2026 | Emisión inicial del informe de elicitación y síntesis de necesidades del MSA. |
