# MSA – Sistema de Administración del Mantenimiento
## Mapa de procesos del sistema

**Identificador:** MSA-DOC-03  
**Versión:** 1.0  
**Fecha:** diciembre de 2026  
**Estado:** Línea base de procesos del producto

## 1. Objetivo
Representar los procesos que conforman el alcance funcional del sistema MSA y sus relaciones, desde la administración de activos hasta el seguimiento de las intervenciones de mantenimiento.

## 2. Alcance
Este mapa describe los procesos de negocio que el sistema MSA busca apoyar. Se centra en la gestión del mantenimiento preventivo y en el ciclo de las órdenes de trabajo. Incluye procesos de apoyo para usuarios, permisos, documentos, indicadores y reportes. Representa el alcance funcional del producto y no certifica ni describe procedimientos internos de una organización específica.

## 3. Clasificación de procesos
- **Estratégicos:** orientan y supervisan la gestión mediante seguimiento, indicadores y análisis.
- **Misionales u operativos:** ejecutan el ciclo principal de mantenimiento: administrar activos, planificar, programar, ejecutar y cerrar intervenciones.
- **De apoyo:** proporcionan recursos de información y control, como usuarios, permisos, documentos y catálogos.

## 4. Mapa general de procesos

```mermaid
flowchart TB
    N[Necesidades de mantenimiento] --> E[Seguimiento de la gestión]
    E --> I[Indicadores y reportes]
    A[Gestión de activos y hojas de vida] --> P[Planificación preventiva]
    P --> C[Programación y calendario]
    C --> O[Generación y asignación de órdenes]
    O --> X[Registro de ejecución]
    X --> L[Revisión y legalización]
    L --> H[Historial de mantenimiento]
    C --> R[Reprogramación]
    R --> C
    H --> E
    S[Usuarios, roles y permisos] -. controla acceso .-> A
    S -. controla acceso .-> O
    D[Documentos y soportes] -. evidencia .-> X
    K[Parámetros y catálogos] -. configura .-> P
```

## 5. Inventario de procesos

| Código | Grupo | Proceso | Propósito |
|---|---|---|---|
| PE-01 | Estratégico | Seguimiento de la gestión de mantenimiento | Supervisar la gestión mediante información consolidada. |
| PE-02 | Estratégico | Consulta de indicadores y reportes | Consultar resultados e información histórica para apoyar decisiones. |
| PM-01 | Misional | Gestión de activos y hojas de vida | Mantener la información técnica y documental de los activos. |
| PM-02 | Misional | Planificación del mantenimiento preventivo | Definir planes, tareas y frecuencias asociados a los activos. |
| PM-03 | Misional | Programación y calendario | Generar y consultar las actividades previstas según los planes. |
| PM-04 | Misional | Generación y asignación de órdenes de trabajo | Formalizar trabajos mediante órdenes identificables y asignar responsables. |
| PM-05 | Misional | Registro de ejecución | Registrar actividades, tiempos, materiales, observaciones y soportes. |
| PM-06 | Misional | Revisión y legalización | Revisar la ejecución y cerrar formalmente las órdenes por usuarios autorizados. |
| PM-07 | Misional | Historial de mantenimiento | Conservar y consultar intervenciones legalizadas por activo. |
| PM-08 | Misional | Gestión de reprogramaciones | Registrar cambios de fecha y motivos conservando trazabilidad. |
| PA-01 | Apoyo | Administración de usuarios, roles y permisos | Controlar el acceso a funciones y datos según responsabilidades. |
| PA-02 | Apoyo | Gestión de documentos y soportes | Asociar documentos técnicos y evidencias a activos y órdenes. |
| PA-03 | Apoyo | Administración de parámetros y catálogos | Mantener datos de configuración utilizados por los procesos. |

## 6. Flujo operativo principal
1. **Registrar el activo:** crear o actualizar su hoja de vida y mantener su información técnica.
2. **Definir el plan:** asociar tareas y frecuencias de mantenimiento al activo.
3. **Generar la programación:** crear las ocurrencias correspondientes según la configuración del plan.
4. **Consultar el calendario:** visualizar las actividades previstas por fecha.
5. **Crear la orden de trabajo:** formalizar la actividad mediante una orden con identificador consecutivo único.
6. **Asignar responsables:** asignar manualmente el técnico y los recursos previstos mediante perfiles autorizados.
7. **Registrar la ejecución:** documentar las tareas realizadas, tiempos, materiales, observaciones y soportes.
8. **Revisar y legalizar:** un usuario autorizado revisa la información y legaliza la orden conforme a sus permisos.
9. **Actualizar el historial:** asociar la intervención legalizada al historial del activo.

Cuando una actividad no puede ejecutarse en la fecha prevista, se registra una reprogramación con su motivo y nueva fecha, conservando la referencia a la programación original.

## 7. Participación de los perfiles

| Perfil | Procesos en los que participa |
|---|---|
| Líder de mantenimiento | Seguimiento, consulta de indicadores, supervisión de programación, revisión y legalización según permisos. |
| Asistente administrativo | Registro de activos, planes, programación, órdenes y documentación según permisos. |
| Técnico de mantenimiento | Consulta de órdenes asignadas y registro de ejecución. |
| Administrador del sistema | Administración de usuarios, roles, permisos, organizaciones y parámetros generales. |

## 8. Entradas y resultados principales

| Proceso | Entradas principales | Resultados principales |
|---|---|---|
| Gestión de activos | Datos de identificación, características y documentos | Hoja de vida del activo actualizada |
| Planificación preventiva | Activo, tareas y frecuencias | Plan de mantenimiento |
| Programación | Plan vigente y fechas de referencia | Ocurrencias programadas y calendario |
| Órdenes de trabajo | Ocurrencia o necesidad de intervención | Orden identificada y asignada |
| Ejecución | Orden asignada y recursos disponibles | Registro de ejecución y soportes |
| Legalización | Registro de ejecución | Orden legalizada |
| Historial | Orden legalizada | Historial actualizado por activo |
| Indicadores y reportes | Datos de programación, órdenes y ejecuciones | Información consolidada para seguimiento |

## 9. Límites y consideraciones funcionales
- El mapa describe procesos soportados por MSA y no reemplaza procedimientos operativos, instructivos de seguridad ni autorizaciones propias de cada organización.
- La asignación de técnicos se contempla inicialmente como una acción manual realizada por perfiles autorizados.
- La legalización y otras acciones sensibles están sujetas a los permisos asignados a cada usuario.
- El inventario avanzado, las notificaciones externas y las capacidades analíticas ampliadas podrán incorporarse incrementalmente; no son prerrequisitos del flujo operativo básico.
- Los procesos y sus reglas se detallarán en la matriz de requisitos y en la especificación de requisitos del software.

## 10. Relación con otros artefactos
Este mapa toma como referencia la caracterización del proceso de mantenimiento (MSA-DOC-01) y el informe de elicitación de requisitos (MSA-DOC-02). Sirve como entrada para la matriz de requisitos y la especificación de requisitos de software.

## 11. Control de cambios

| Versión | Fecha | Descripción |
|---|---|---|
| 1.0 | Diciembre de 2026 | Emisión inicial del mapa de procesos del sistema MSA. |
