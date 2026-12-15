# MSA – Sistema de Administración del Mantenimiento
## Caracterización del proceso de mantenimiento

**Identificador:** MSA-DOC-01  
**Versión:** 1.0  
**Fecha:** Diciembre de 2026  
**Estado:** Línea base funcional del producto

## Propósito del documento

Este documento caracteriza el proceso de mantenimiento que el producto MSA está diseñado para gestionar. Define el contexto funcional, los actores, las etapas del proceso, los registros de información y las reglas generales que sirven de base para el análisis y diseño de la solución.

MSA se presenta como un producto de software orientado a apoyar la gestión del mantenimiento de activos, inicialmente con énfasis en equipos electromecánicos y estaciones de bombeo. La caracterización describe el proceso de negocio que el producto atiende y no constituye una reproducción de procedimientos internos, formatos confidenciales ni políticas particulares de una organización.

## 1. Objetivo

Identificar y organizar las etapas, actores, entradas, actividades, decisiones, salidas e información asociada al proceso de mantenimiento de activos, con énfasis inicial en equipos electromecánicos y estaciones de bombeo, para establecer la base funcional del producto MSA y orientar la especificación de sus requisitos.

## 2. Alcance

La caracterización comprende el ciclo de gestión del mantenimiento desde la identificación y registro del activo hasta la planeación, programación, ejecución, cierre documental y seguimiento. El alcance funcional contempla mantenimiento preventivo y la gestión de órdenes correctivas.

- Registro e identificación de activos y consulta de su hoja de vida.
- Definición de planes, tareas, frecuencias y recursos de mantenimiento.
- Generación y consulta de actividades programadas.
- Creación, asignación y seguimiento de órdenes de trabajo.
- Registro de ejecución, tiempos, materiales, observaciones y soportes.
- Revisión y legalización de órdenes según los permisos del usuario.
- Actualización del historial y seguimiento mediante informes e indicadores.
- Registro y trazabilidad de actividades no ejecutadas y reprogramadas.

## 3. Contexto del producto

El MSA se concibe como una solución de software para centralizar y relacionar la información del mantenimiento, facilitar la programación de actividades, gestionar órdenes de trabajo y conservar la trazabilidad de las intervenciones realizadas sobre los activos.

El dominio funcional se fundamenta en la experiencia operativa en mantenimiento electromecánico y operación de estaciones de bombeo, así como en el análisis de las necesidades propias de la gestión del mantenimiento. El producto mantiene un enfoque general y configurable, de manera que pueda adaptarse a organizaciones que administren activos y ejecuten actividades de mantenimiento.

La caracterización se utiliza como línea base funcional del producto. Las reglas y responsabilidades aquí definidas se expresan en términos de roles del sistema y del flujo de negocio, sin atribuir a una empresa específica la aprobación de procedimientos internos.

## 4. Actores y responsabilidades

| Actor / perfil | Responsabilidades dentro del MSA |
|---|---|
| Líder de mantenimiento | Consulta la programación; supervisa el cumplimiento; revisa órdenes, historial e indicadores; gestiona decisiones operativas y autoriza las acciones que correspondan a sus permisos. |
| Asistente administrativo | Registra y actualiza activos, hojas de vida, planes, programación, órdenes y documentación de soporte, de acuerdo con los permisos asignados. |
| Técnico de mantenimiento | Consulta las órdenes asignadas y registra la ejecución, tiempos, materiales utilizados, observaciones, resultados y soportes. |
| Administrador del sistema | Administra usuarios, roles, permisos y parámetros generales de la plataforma. |

## 5. Descripción general del proceso

| Etapa | Descripción | Información / resultado |
|---|---|---|
| 1. Gestión del activo | Registrar y mantener la información de identificación y características del activo. | Activo identificado y hoja de vida. |
| 2. Planeación | Definir tareas, frecuencias, criterios y recursos aplicables al mantenimiento. | Plan de mantenimiento y tareas asociadas. |
| 3. Programación | Generar ocurrencias de mantenimiento a partir de los planes y sus frecuencias. | Actividad programada, fecha prevista, activo y estado. |
| 4. Orden de trabajo | Crear una orden relacionada con la actividad programada o con una necesidad correctiva. | Orden con consecutivo único, alcance, responsable y recursos. |
| 5. Asignación y ejecución | Asignar manualmente el personal responsable y registrar el trabajo realizado. | Tareas ejecutadas, tiempos, materiales, observaciones y soportes. |
| 6. Revisión y legalización | Revisar la información de ejecución y legalizar la orden mediante el perfil autorizado. | Orden legalizada y registro de cierre. |
| 7. Historial y seguimiento | Conservar la intervención en el historial del activo y consultar información consolidada. | Historial actualizado, reportes e indicadores. |

## 6. Flujo funcional del mantenimiento

1. El activo se registra y dispone de una hoja de vida con sus características e historial.
2. Se define un plan preventivo con tareas, frecuencias y recursos aplicables.
3. El MSA genera las ocurrencias de mantenimiento de acuerdo con el plan y la frecuencia configurada.
4. Las ocurrencias se visualizan en la programación o calendario de mantenimiento.
5. Se genera la orden de trabajo correspondiente, con un consecutivo único y trazable.
6. El responsable asigna manualmente el técnico o equipo de trabajo y los recursos requeridos.
7. El técnico ejecuta las actividades y registra resultados, tiempos, materiales, observaciones y soportes.
8. El usuario autorizado revisa la información y legaliza la orden.
9. Una vez legalizada, la intervención queda asociada al historial del activo y alimenta la información de seguimiento.
10. Cuando una actividad no se ejecuta en la fecha prevista, se registra la reprogramación, conservando el motivo y la nueva fecha.

El flujo establece el comportamiento funcional esperado del producto MSA para la gestión del mantenimiento. La configuración de permisos determina qué perfiles pueden ejecutar cada acción.

## 7. Conceptos principales del dominio

| Concepto | Definición funcional |
|---|---|
| Activo | Equipo o bien sujeto a mantenimiento, identificado y documentado mediante una hoja de vida. |
| Plan de mantenimiento | Definición de tareas, frecuencias, criterios y recursos aplicables a un activo o grupo de activos. |
| Ocurrencia programada | Instancia concreta de una actividad del plan prevista para una fecha determinada. |
| Orden de trabajo | Registro con consecutivo único que organiza y documenta la realización de un trabajo específico. |
| Ejecución | Registro de lo efectivamente realizado, incluyendo resultados, tiempos, materiales y observaciones. |
| Legalización | Acción de revisión y cierre de la orden por un usuario que dispone del permiso correspondiente. |
| Historial de mantenimiento | Conjunto trazable de intervenciones legalizadas realizadas sobre un activo. |
| Reprogramación | Cambio de la fecha prevista de una actividad no ejecutada, conservando motivo y nueva fecha. |

La separación entre plan, ocurrencia, orden, ejecución y registro histórico permite mantener la trazabilidad del ciclo de mantenimiento y distinguir la frecuencia definida de cada programación y del trabajo efectivamente realizado.

## 8. Entradas, salidas y registros

| Entradas principales | Salidas / registros del proceso |
|---|---|
| Datos de identificación y características del activo. | Hoja de vida del activo. |
| Planes, tareas, frecuencias y antecedentes. | Ocurrencias y programación de mantenimiento. |
| Necesidad de intervención preventiva o correctiva. | Orden de trabajo con consecutivo único. |
| Asignación de personal y recursos. | Asignación registrada en la orden. |
| Tiempos, materiales, observaciones y soportes. | Registro de ejecución y orden legalizada. |
| Estados, historial y datos de las intervenciones. | Historial, informes e indicadores. |

## 9. Necesidades de gestión que atiende el MSA

El producto MSA busca integrar la información que interviene en el ciclo de mantenimiento, relacionando las hojas de vida, planes, programación, órdenes de trabajo, ejecución, materiales, historial e indicadores.

- Centralizar la información técnica de los activos y sus hojas de vida.
- Relacionar cada intervención con el activo y el plan de mantenimiento correspondiente.
- Facilitar la programación y consulta de actividades preventivas.
- Gestionar órdenes de trabajo y asignaciones de personal.
- Registrar la ejecución y conservar los soportes de cada intervención.
- Controlar la reprogramación y mantener trazabilidad de los cambios.
- Consolidar información para seguimiento e indicadores de mantenimiento.

## 10. Reglas funcionales de la línea base

| ID | Regla funcional |
|---|---|
| RFN-01 | La gestión de mantenimiento se organiza alrededor de activos registrados y sus hojas de vida. |
| RFN-02 | Los planes de mantenimiento definen tareas y frecuencias a partir de las cuales se generan ocurrencias programadas. |
| RFN-03 | Las ocurrencias programadas deben poder consultarse en una vista de calendario o programación. |
| RFN-04 | La asignación de técnicos a las órdenes se realiza manualmente por los perfiles autorizados. |
| RFN-05 | Cada orden de trabajo dispone de un consecutivo único y trazable. |
| RFN-06 | La ejecución registra tareas realizadas, tiempos, materiales, observaciones y soportes. |
| RFN-07 | La legalización de órdenes está restringida a los perfiles que cuenten con el permiso correspondiente. |
| RFN-08 | La reprogramación conserva la referencia de la actividad original, el motivo del cambio y la nueva fecha. |
| RFN-09 | La información de las órdenes legalizadas se incorpora al historial del activo. |
| RFN-10 | Los indicadores y reportes utilizan información registrada en los módulos funcionales del MSA. |
| RFN-11 | El acceso a funciones y datos se controla mediante usuarios, roles y permisos. |

## 11. Relación con la especificación del producto

Esta caracterización constituye una entrada para la especificación de requisitos del MSA. Los actores, etapas, conceptos, registros y reglas funcionales descritos deberán reflejarse en los requisitos funcionales y no funcionales, historias de usuario, casos de uso, modelo de datos y contratos de API.

La trazabilidad del producto se establece entre la necesidad de gestión, la etapa del proceso, la regla funcional y el requisito de software correspondiente.

## 12. Control de cambios

| Versión | Fecha | Descripción | Estado |
|---|---|---|---|
| 1.0 | Diciembre de 2026 | Caracterización del proceso y definición de la línea base funcional del producto MSA. | Línea base del producto |
