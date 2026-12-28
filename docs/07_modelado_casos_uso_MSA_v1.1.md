# MSA-DOC-07 – Modelo de casos de uso

**Código:** MSA-DOC-07  
**Versión:** 1.1  
**Fecha:** diciembre de 2026  
**Estado:** Modelo funcional revisado  
**Proyecto:** Sistema de Administración del Mantenimiento (MSA)  
**Documentos relacionados:** MSA-DOC-04 Matriz de requisitos; MSA-DOC-05 Especificación de Requisitos de Software; MSA-DOC-06 Arquitectura inicial.

## 1. Propósito

Identificar los actores que interactúan con el MSA, delimitar las funciones del sistema y describir las principales interacciones que convierten los requisitos funcionales en comportamientos verificables. Este documento sirve de base para los diagramas de actividad, el diseño detallado y el futuro modelo de datos.

El modelo representa el comportamiento esperado del producto. No describe procedimientos oficiales de una organización ni implica que las funcionalidades estén implementadas.

## 2. Alcance

Se modelan los requisitos funcionales MSA-RF-001 a MSA-RF-024, clasificados como primera versión en DOC-04. Los requisitos MSA-RF-025 a MSA-RF-027 se mantienen como evolutivos y no se consideran comprometidos para la primera versión.

El modelo cubre activos y hojas de vida, documentos, planes preventivos, programación, calendario, órdenes de trabajo, asignación, ejecución, soportes, legalización, reprogramación, historial, indicadores, reportes, usuarios, roles, permisos y parámetros.

## 3. Referencias y trazabilidad

| Documento | Relación |
|---|---|
| MSA-DOC-04 – Matriz de requisitos | Línea base de identificadores, actores, prioridades, procesos, alcance y criterios de aceptación. |
| MSA-DOC-05 – ERS | Detalle de flujos, precondiciones, resultados esperados y reglas funcionales. |
| MSA-DOC-06 – Arquitectura inicial | Organización modular, API REST y responsabilidades técnicas generales. |

Los identificadores se expresan con su prefijo completo `MSA-RF-XXX` para evitar ambigüedades y mantener trazabilidad documental.

## 4. Actores del sistema

Un actor representa un rol o proceso que interactúa con el sistema. Los perfiles describen responsabilidades funcionales y no necesariamente cargos laborales únicos. Los permisos efectivos se aplican mediante la configuración de roles y permisos del MSA.

| Actor | Descripción | Responsabilidades según DOC-04 |
|---|---|---|
| Líder de mantenimiento | Coordina y supervisa la gestión del mantenimiento. | Gestionar o consultar activos y planes según permisos; revisar programación; asignar responsables; consultar órdenes; revisar/legalizar; reprogramar; consultar indicadores y reportes. |
| Asistente administrativo | Apoya la administración de información y la operación administrativa. | Gestionar activos, documentos, planes, programación, órdenes, soportes, indicadores y reportes dentro de los permisos asignados. |
| Técnico de mantenimiento | Ejecuta actividades y registra sus resultados. | Consultar activos, calendario, órdenes e historial según permisos; registrar ejecución, materiales y soportes. |
| Administrador del sistema | Administra las cuentas y el control de acceso. | Crear, consultar, actualizar, activar/desactivar usuarios y administrar roles y permisos. |
| Sistema / servicio de programación | Proceso automatizado responsable de operaciones internas de programación. | Generar ocurrencias preventivas a partir de planes activos y frecuencias; asignar consecutivos; aplicar restricciones de estado y protección de órdenes. |

**Precisiones:** el actor “Sistema” de DOC-04 se representa mediante responsabilidades automatizadas del backend o un servicio programado. El Asistente administrativo también aparece como actor de MSA-RF-006 en la matriz; su intervención operativa exacta (por ejemplo, supervisión o solicitud de generación) deberá concretarse en el diseño de interacción, sin asumir que puede modificar reglas de recurrencia. El Administrador autorizado participa en correcciones excepcionales de órdenes legalizadas, pero no sustituye al usuario con permiso de legalización.

## 5. Límite del sistema

El límite comprende la aplicación web MSA, su API y los módulos backend que ejecutan reglas de negocio y persisten información. Los usuarios y los procesos automatizados interactúan mediante las interfaces y operaciones definidas.

Quedan fuera del alcance inicial la integración con proveedores externos de mensajería para recordatorios, el inventario integral y la analítica avanzada. El registro de materiales consumidos en una orden sí forma parte de la primera versión, pero no implica control de existencias.

## 6. Catálogo general de casos de uso

| ID | Caso de uso | Actor(es) | Requisitos relacionados | Alcance |
|---|---|---|---|---|
| CU-01 | Gestionar activos y hojas de vida | Asistente; Líder | MSA-RF-001 | Primera versión |
| CU-02 | Consultar detalle del activo | Líder; Asistente; Técnico autorizado | MSA-RF-002 | Primera versión |
| CU-03 | Gestionar documentos del activo | Asistente; Líder | MSA-RF-003 | Primera versión |
| CU-04 | Gestionar planes preventivos, actividades y frecuencias | Líder; Asistente | MSA-RF-004, MSA-RF-005 | Primera versión |
| CU-05 | Generar programación preventiva | Sistema/servicio de programación; Asistente administrativo | MSA-RF-006 | Primera versión |
| CU-06 | Consultar calendario y filtrar programación | Líder; Asistente; Técnico (calendario según permisos) | MSA-RF-007, MSA-RF-008 | Primera versión |
| CU-07 | Crear orden de trabajo y asignar consecutivo | Asistente; Líder autorizado; Sistema | MSA-RF-009, MSA-RF-010 | Primera versión |
| CU-08 | Asignar responsables a una orden | Líder; Asistente autorizado | MSA-RF-011 | Primera versión |
| CU-09 | Consultar órdenes de trabajo | Líder; Asistente; Técnico autorizado | MSA-RF-012 | Primera versión |
| CU-10 | Registrar ejecución, materiales y soportes | Técnico; Líder autorizado; Asistente (soportes según permisos) | MSA-RF-013, MSA-RF-014, MSA-RF-015 | Primera versión |
| CU-11 | Revisar y legalizar una orden; protegerla después de legalización | Líder/usuario legalizador; Administrador autorizado (corrección excepcional); Sistema | MSA-RF-016, MSA-RF-017 | Primera versión |
| CU-12 | Reprogramar mantenimiento | Líder; Asistente autorizado | MSA-RF-018 | Primera versión |
| CU-13 | Consultar historial de mantenimiento | Líder; Asistente; Técnico autorizado | MSA-RF-019 | Primera versión |
| CU-14 | Consultar indicadores de mantenimiento | Líder; Asistente autorizado | MSA-RF-020 | Primera versión |
| CU-15 | Consultar reportes básicos | Líder; Asistente | MSA-RF-021 | Primera versión |
| CU-16 | Administrar usuarios | Administrador del sistema | MSA-RF-022 | Primera versión |
| CU-17 | Administrar roles y permisos | Administrador del sistema | MSA-RF-023 | Primera versión |
| CU-18 | Gestionar parámetros y catálogos | Administrador; Líder autorizado | MSA-RF-024 | Primera versión |

### 6.1 Distinción de permisos para calendario y filtros

MSA-RF-007 permite la consulta del calendario al Líder, Asistente y Técnico según permisos. MSA-RF-008 identifica al Líder y al Asistente como actores de consulta y filtrado. Por tanto, el Técnico podrá consultar el calendario cuando esté autorizado, pero no se le atribuye automáticamente el acceso a todos los filtros de programación.

### 6.2 Casos evolutivos fuera de la primera versión

| Requisito | Capacidad | Condición |
|---|---|---|
| MSA-RF-025 | Enviar recordatorios automáticos | Evolutivo; requiere integración con un proveedor de mensajería. |
| MSA-RF-026 | Gestionar inventario de materiales | Evolutivo; comprende existencias, ubicaciones y movimientos, no solo el registro de consumo en OT. |
| MSA-RF-027 | Ampliar analítica de mantenimiento | Evolutivo; corresponde a capacidades avanzadas posteriores a los indicadores básicos. |

## 7. Relaciones y dependencias funcionales

- CU-01 permite disponer de activos para CU-04.
- CU-04 define planes, actividades y frecuencias que utiliza CU-05.
- CU-05 genera ocurrencias que se consultan mediante CU-06.
- CU-06 permite localizar actividades programadas que pueden originar CU-07.
- CU-07 crea la orden y solicita al sistema la asignación única del consecutivo.
- CU-08 permite asignar responsables a una orden existente.
- CU-09 permite localizar órdenes para ejecución, revisión o consulta.
- CU-10 registra ejecución, materiales y soportes.
- CU-11 revisa la información, registra la legalización y aplica la protección posterior.
- CU-12 modifica una ocurrencia pendiente y conserva la trazabilidad.
- CU-13, CU-14 y CU-15 consultan información operativa e histórica.
- CU-16 y CU-17 administran usuarios y permisos que condicionan los demás casos.
- CU-18 mantiene valores de referencia usados por los módulos.

La autenticación y autorización son condiciones transversales. No se modelan como casos de uso de negocio separados en este documento.

## 8. Diagrama general de casos de uso

El diagrama presenta una vista funcional resumida. Las asociaciones expresan participación funcional, no implican que todos los actores tengan acceso irrestricto.

```mermaid
flowchart LR
    L[Líder de mantenimiento]
    A[Asistente administrativo]
    T[Técnico de mantenimiento]
    AD[Administrador del sistema]
    S((Sistema / servicio de programación))

    subgraph MSA["Sistema MSA"]
      U1([CU-01 Gestionar activos])
      U2([CU-02 Consultar activo])
      U3([CU-03 Gestionar documentos])
      U4([CU-04 Gestionar planes])
      U5([CU-05 Generar programación])
      U6([CU-06 Consultar calendario y filtros])
      U7([CU-07 Crear OT y consecutivo])
      U8([CU-08 Asignar responsables])
      U9([CU-09 Consultar OT])
      U10([CU-10 Registrar ejecución y soportes])
      U11([CU-11 Revisar, legalizar y proteger OT])
      U12([CU-12 Reprogramar])
      U13([CU-13 Consultar historial])
      U14([CU-14 Consultar indicadores])
      U15([CU-15 Consultar reportes])
      U16([CU-16 Administrar usuarios])
      U17([CU-17 Administrar roles y permisos])
      U18([CU-18 Gestionar parámetros])
    end

    L --- U1
    L --- U2
    L --- U4
    L --- U6
    L --- U7
    L --- U8
    L --- U9
    L --- U11
    L --- U12
    L --- U13
    L --- U14
    L --- U15
    L --- U18

    A --- U1
    A --- U2
    A --- U3
    A --- U4
    A --- U5
    A --- U6
    A --- U7
    A --- U8
    A --- U9
    A --- U10
    A --- U12
    A --- U13
    A --- U14
    A --- U15

    T --- U2
    T --- U6
    T --- U9
    T --- U10
    T --- U13

    AD --- U11
    AD --- U16
    AD --- U17
    AD --- U18
    S --- U5
    S --- U7
    S --- U11
```

## 9. Especificación de casos de uso principales

Los siguientes casos se describen con mayor detalle porque representan el flujo central de mantenimiento. Los casos restantes permanecen identificados en el catálogo y se detallarán cuando su diseño de interacción lo requiera.

### CU-01 – Gestionar activos y hojas de vida

- **Objetivo:** mantener el registro maestro de activos y sus datos técnicos principales.
- **Actores:** Asistente administrativo; Líder de mantenimiento.
- **Requisito:** MSA-RF-001.
- **Precondiciones:** usuario autenticado, contexto organizacional válido y permiso para gestionar activos.
- **Disparador:** selección del módulo de activos.
- **Flujo principal:** (1) el usuario abre el módulo; (2) el sistema presenta los activos autorizados; (3) el usuario crea o selecciona un registro; (4) ingresa o modifica identificación, ubicación y características técnicas; (5) el sistema valida obligatoriedad, formatos y reglas de identificación; (6) guarda y confirma.
- **Alternativas:** datos inválidos impiden guardar; duplicados se rechazan según la regla de identificación; usuario sin permiso no puede modificar.
- **Postcondición:** activo registrado o actualizado. La desactivación conserva el historial y no elimina físicamente el registro.

### CU-04 – Gestionar planes preventivos, actividades y frecuencias

- **Objetivo:** definir planes y sus parámetros de programación asociados a activos.
- **Actores:** Líder; Asistente administrativo.
- **Requisitos:** MSA-RF-004, MSA-RF-005.
- **Precondiciones:** activos registrados y permiso para gestionar planes.
- **Flujo principal:** (1) consultar o crear plan; (2) asociar uno o varios activos; (3) registrar actividades; (4) definir frecuencia/regla de recurrencia y parámetros; (5) validar; (6) guardar y activar cuando corresponda.
- **Alternativas:** un plan incompleto no puede activarse; la desactivación conserva la información y debe impedir nuevas ocurrencias conforme a una regla de corte que se concretará.
- **Postcondición:** plan y actividades guardados; los planes activos válidos quedan disponibles para programación.

### CU-05 – Generar programación preventiva

- **Objetivo:** generar ocurrencias a partir de planes activos.
- **Actores:** Sistema/servicio de programación; Asistente administrativo conforme a la participación indicada en DOC-04.
- **Requisito:** MSA-RF-006.
- **Precondiciones:** planes activos con actividades y frecuencias válidas; horizonte de programación definido.
- **Flujo principal:** (1) el proceso identifica planes aplicables; (2) calcula ocurrencias según las reglas de frecuencia; (3) verifica si ya existen; (4) registra las nuevas ocurrencias; (5) deja los resultados disponibles en calendario.
- **Alternativas:** sin planes aplicables termina sin crear registros; ocurrencias existentes no se duplican; planes inválidos se omiten y se reportan para revisión.
- **Postcondición:** ocurrencias válidas registradas una sola vez.
- **Pendiente:** definir periodicidad, horizonte, mecanismo de disparo y acción concreta del Asistente en este proceso.

### CU-06 – Consultar calendario y filtrar programación

- **Objetivo:** visualizar actividades programadas y localizarlas por criterios autorizados.
- **Actores:** Líder y Asistente para consulta y filtros; Técnico para consulta de calendario según permisos.
- **Requisitos:** MSA-RF-007, MSA-RF-008.
- **Precondiciones:** autenticación y permiso de consulta.
- **Flujo principal:** (1) el sistema presenta el calendario; (2) el usuario selecciona fecha o aplica filtros disponibles; (3) el sistema consulta ocurrencias autorizadas; (4) presenta resultados y detalle.
- **Alternativas:** sin resultados se presenta estado vacío; filtros sin coincidencia informan ausencia de registros; los registros no autorizados no se exponen.
- **Postcondición:** consulta autorizada sin modificación de datos.
- **Regla de actor:** la participación del Técnico corresponde a RF-007; los filtros de RF-008 se limitan a Líder y Asistente.

### CU-07 – Crear orden de trabajo y asignar consecutivo

- **Objetivo:** registrar una OT programada o no programada cuando esté permitido y asignarle consecutivo único.
- **Actores:** Asistente; Líder según permisos; Sistema para la asignación automática.
- **Requisitos:** MSA-RF-009, MSA-RF-010.
- **Precondiciones:** usuario autorizado y activo existente habilitado.
- **Flujo principal:** (1) iniciar creación; (2) seleccionar activo y origen/actividad; (3) completar datos iniciales; (4) validar; (5) el sistema asigna consecutivo único y registra la orden transaccionalmente; (6) confirma el resultado.
- **Alternativas:** datos incompletos requieren corrección; conflicto concurrente no puede producir duplicados; modalidad no programada sin permiso se rechaza.
- **Postcondición:** orden registrada con identificador, consecutivo, activo, origen y estado inicial.

### CU-08 – Asignar responsables a una orden

- **Objetivo:** asociar uno o más responsables habilitados.
- **Actores:** Líder; Asistente autorizado.
- **Requisito:** MSA-RF-011.
- **Precondiciones:** orden existente en estado que permite asignación y permiso.
- **Flujo principal:** consultar orden; seleccionar usuarios habilitados; validar estado, actividad y ámbito organizacional; guardar asignación y trazabilidad.
- **Alternativas:** usuarios inactivos o fuera del ámbito se rechazan; estados incompatibles impiden el cambio.
- **Postcondición:** responsables vigentes asociados y cambio trazable.

### CU-10 – Registrar ejecución, materiales y soportes

- **Objetivo:** registrar trabajo realizado, tiempos, resultados, materiales y evidencias.
- **Actores:** Técnico y Líder autorizado para ejecución; Asistente, Técnico y Líder para adjuntar soportes según DOC-04 y permisos.
- **Requisitos:** MSA-RF-013, MSA-RF-014, MSA-RF-015.
- **Precondiciones:** orden existente, accesible por el usuario y no legalizada.
- **Flujo principal:** (1) consultar orden; (2) revisar activo y actividades; (3) registrar actividades, fechas, tiempos, observaciones y resultados; (4) registrar materiales y cantidades; (5) adjuntar soportes; (6) validar y guardar; (7) dejar la orden disponible para revisión conforme a sus estados.
- **Alternativas:** datos incompletos requieren corrección; archivos no permitidos se rechazan; órdenes legalizadas no admiten edición ordinaria.
- **Postcondición:** ejecución, materiales y soportes quedan vinculados a la orden con trazabilidad de usuario y fecha.
- **Límite:** el registro de materiales no representa control de inventario.

### CU-11 – Revisar, legalizar y proteger una orden

- **Objetivo:** revisar la información y formalizar el cierre, protegiendo la orden después de legalizada.
- **Actores:** Líder o usuario autorizado para legalizar; Administrador autorizado para correcciones excepcionales; Sistema para aplicar restricciones.
- **Requisitos:** MSA-RF-016, MSA-RF-017.
- **Precondiciones:** orden con información requerida y usuario autorizado.
- **Flujo principal:** (1) consultar ejecución, materiales y soportes; (2) verificar integridad; (3) solicitar legalización; (4) validar permisos y estado; (5) registrar usuario y fecha/hora; (6) bloquear modificaciones ordinarias.
- **Alternativas:** información insuficiente devuelve la orden para ajuste; orden legalizada no repite legalización; usuario no autorizado es rechazado.
- **Corrección excepcional:** solo mediante mecanismo autorizado, con registro de quién, cuándo, qué se corrigió y motivo. La política concreta de corrección debe definirse en diseño.
- **Postcondición:** orden legalizada y protegida.

### CU-12 – Reprogramar mantenimiento

- **Objetivo:** cambiar fecha de una ocurrencia pendiente con justificación.
- **Actores:** Líder; Asistente autorizado.
- **Requisito:** MSA-RF-018.
- **Precondiciones:** ocurrencia pendiente y usuario autorizado.
- **Flujo principal:** consultar ocurrencia; indicar nueva fecha y motivo; validar; registrar fecha anterior/nueva, motivo, usuario y fecha/hora; actualizar calendario.
- **Alternativas:** ocurrencia que no está pendiente o datos inválidos impiden el cambio.
- **Postcondición:** nueva fecha visible y registro de reprogramación conservado.

## 10. Reglas generales derivadas del modelo

1. Todo caso protegido requiere autenticación y autorización en el backend.
2. Las consultas y operaciones respetan el aislamiento por organización.
3. Desactivar activos o usuarios no elimina el historial asociado.
4. La generación de ocurrencias evita duplicados para una misma regla y periodo.
5. La asignación de consecutivos mantiene unicidad ante concurrencia.
6. Una orden legalizada no se modifica mediante el flujo ordinario.
7. La reprogramación conserva fecha anterior, nueva fecha, motivo y responsable.
8. El registro de materiales no equivale a gestionar inventario.
9. Indicadores y reportes solo exponen información autorizada.
10. Los estados, recurrencias, transiciones y criterios de cierre se precisarán en el modelado de actividades y reglas de negocio.

## 11. Aspectos que se concretarán en el diseño siguiente

- Diagramas de actividad de planificación, programación, creación/asignación de OT, ejecución, legalización y reprogramación.
- Catálogo y transiciones de estados de planes, ocurrencias y órdenes.
- Regla de recurrencia, horizonte y periodicidad de generación.
- Datos obligatorios, validaciones y restricciones de cada formulario.
- Modelo entidad-relación con entidades, atributos, cardinalidades, claves y restricciones.
- Diccionario de datos y trazabilidad entre requisitos, casos de uso y entidades.

## 12. Criterios de revisión del modelo

- Los 24 requisitos funcionales de primera versión están asociados a uno o más casos de uso.
- Los actores reflejan los perfiles indicados en DOC-04 y los permisos se mantienen condicionados a autorización.
- RF-025 a RF-027 permanecen fuera del alcance inicial.
- Los flujos respetan las reglas de la ERS.
- Se consideran permisos, integridad, concurrencia, trazabilidad e historial.
- El modelo puede servir como entrada para los diagramas de actividad y el diseño de datos.

## 13. Control de cambios

| Versión | Fecha | Descripción |
|---|---|---|
| 1.0 | Diciembre de 2026 | Emisión inicial del modelo de casos de uso. |
| 1.1 | Diciembre de 2026 | Ajuste de actores, permisos por requisito, trazabilidad y alcance conforme a DOC-04 y DOC-05. |

---

**Fin del documento MSA-DOC-07.**
