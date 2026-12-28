# MSA-DOC-08 – Modelado de actividades de los procesos principales

**Código:** MSA-DOC-08  
**Versión:** 1.0  
**Fecha:** diciembre de 2026  
**Estado:** Modelo de comportamiento de referencia  
**Proyecto:** Sistema de Administración del Mantenimiento (MSA)  
**Documentos relacionados:** MSA-DOC-04 Matriz de requisitos; MSA-DOC-05 ERS; MSA-DOC-06 Arquitectura inicial; MSA-DOC-07 Modelo de casos de uso.

## 1. Propósito

Representar mediante diagramas de actividad los flujos principales del MSA, incluyendo las acciones de los usuarios, las decisiones del sistema, los resultados y las excepciones relevantes. Estos modelos detallan los casos de uso del DOC-07 y sirven como insumo para definir estados, reglas de negocio, operaciones de API y posteriormente las entidades y relaciones de datos.

Los diagramas describen el comportamiento esperado del producto; no constituyen procedimientos oficiales de una organización ni evidencian funcionalidades ya implementadas.

## 2. Alcance

Este documento modela seis procesos funcionales de la primera versión:

1. Definición y activación de planes preventivos.
2. Generación de programación y consulta del calendario.
3. Creación de órdenes y asignación de responsables.
4. Registro de ejecución, materiales y soportes.
5. Revisión, legalización y protección de órdenes.
6. Reprogramación de mantenimiento.

La gestión de activos, usuarios, roles, permisos, documentos de activos, historial, indicadores y reportes se mantienen en el catálogo del DOC-07. Sus flujos se detallarán cuando sea necesario para el diseño de formularios, API o datos.

Las capacidades evolutivas MSA-RF-025 a MSA-RF-027 no se incorporan a estos flujos como funciones de primera versión.

## 3. Convenciones de modelado

- **Inicio / fin:** inicio o terminación del flujo.
- **Actividad:** acción realizada por un actor o por el sistema.
- **Decisión:** condición que conduce a rutas alternativas.
- **Carril lógico:** responsabilidad del usuario o del sistema. En los diagramas Mermaid se representan mediante subgráficos cuando resulta útil.
- **Excepción:** condición que impide continuar o requiere corrección.
- **Pendiente de definición:** regla que no está especificada con suficiente detalle en DOC-04 o DOC-05 y que no debe inventarse durante el modelado.

Los diagramas Mermaid incluidos en este archivo son editables y pueden visualizarse desde GitHub.

## 4. Relación con requisitos y casos de uso

| Diagrama | Proceso | Casos de uso | Requisitos principales |
|---|---|---|---|
| DA-01 | Definición y activación de planes preventivos | CU-04 | MSA-RF-004, MSA-RF-005 |
| DA-02 | Generación de programación y consulta de calendario | CU-05, CU-06 | MSA-RF-006, MSA-RF-007, MSA-RF-008 |
| DA-03 | Creación y asignación de órdenes | CU-07, CU-08 | MSA-RF-009, MSA-RF-010, MSA-RF-011 |
| DA-04 | Ejecución de orden y registro de materiales/soportes | CU-09, CU-10 | MSA-RF-012, MSA-RF-013, MSA-RF-014, MSA-RF-015 |
| DA-05 | Revisión, legalización y protección | CU-11 | MSA-RF-016, MSA-RF-017 |
| DA-06 | Reprogramación de mantenimiento | CU-12 | MSA-RF-018 |

## 5. DA-01 – Definición y activación de planes preventivos

**Objetivo:** registrar un plan preventivo asociado a activos, con actividades y parámetros de frecuencia suficientes para generar programación.

**Actores:** Líder de mantenimiento; Asistente administrativo autorizado.

**Precondiciones:** usuario autenticado y autorizado; activos relacionados existentes.

**Resultado esperado:** plan guardado y, si cumple las validaciones y es activado, disponible para el proceso de generación de programación.

```mermaid
flowchart TD
    A([Inicio]) --> B[Usuario abre planificación preventiva]
    B --> C[Consultar planes existentes o crear plan]
    C --> D[Seleccionar uno o varios activos]
    D --> E[Registrar actividades preventivas]
    E --> F[Definir frecuencia y parámetros]
    F --> G{¿Información completa y válida?}
    G -- No --> H[Mostrar validaciones y solicitar corrección]
    H --> E
    G -- Sí --> I[Guardar plan]
    I --> J{¿Activar el plan?}
    J -- No --> K[Conservar plan inactivo]
    J -- Sí --> L[Activar plan]
    L --> M[Dejar disponible para programación]
    K --> N([Fin])
    M --> N
```

**Reglas y controles:**
- Un plan no puede activarse si carece de actividades o parámetros mínimos requeridos.
- La frecuencia debe almacenarse como una regla estructurada, no como texto libre sin interpretación.
- La asociación de un plan a uno o varios activos está contemplada en MSA-RF-004.
- Desactivar un plan debe impedir nuevas ocurrencias conforme a una regla de corte que se definirá.

**Pendientes:** precisar si las actividades del plan son comunes para todos los activos asociados o si pueden variar por activo; definir parámetros mínimos de frecuencia; establecer qué ocurre con ocurrencias futuras ya generadas cuando se desactiva o modifica un plan.

## 6. DA-02 – Generación de programación y consulta del calendario

**Objetivo:** crear ocurrencias de mantenimiento preventivo sin duplicados y permitir su consulta en el calendario.

**Actores:** Sistema/servicio de programación; Asistente administrativo según participación definida en DOC-04; Líder, Asistente y Técnico para consulta según permisos.

**Precondiciones:** existen planes activos válidos; se ha definido el horizonte de programación.

**Resultado esperado:** ocurrencias registradas y disponibles para consulta; el calendario presenta únicamente la información autorizada.

```mermaid
flowchart TD
    A([Inicio del proceso]) --> B[Identificar planes activos]
    B --> C{¿Hay planes aplicables?}
    C -- No --> Z([Fin sin nuevas ocurrencias])
    C -- Sí --> D[Leer actividades, frecuencia y parámetros]
    D --> E{¿Datos del plan válidos?}
    E -- No --> F[Registrar incidencia para revisión]
    F --> Y{¿Quedan planes por procesar?}
    E -- Sí --> G[Calcular ocurrencias dentro del horizonte]
    G --> H[Verificar ocurrencias existentes]
    H --> I{¿La ocurrencia ya existe?}
    I -- Sí --> Y
    I -- No --> J[Registrar ocurrencia]
    J --> Y
    Y -- Sí --> D
    Y -- No --> K[Finalizar generación]
    K --> L[Usuario abre calendario]
    L --> M[Seleccionar fecha o filtros permitidos]
    M --> N[Consultar ocurrencias autorizadas]
    N --> O{¿Hay resultados?}
    O -- Sí --> P[Mostrar calendario y detalle]
    O -- No --> Q[Mostrar calendario sin resultados]
    P --> R([Fin de consulta])
    Q --> R
```

**Reglas y controles:**
- La generación debe evitar duplicados para una misma regla, activo y periodo aplicable.
- La operación debe ser segura ante ejecuciones repetidas o concurrentes.
- El calendario respeta aislamiento organizacional y permisos.
- MSA-RF-007 permite consulta de calendario al Técnico según permisos; MSA-RF-008 atribuye filtros al Líder y al Asistente.
- El proceso debe registrar incidencias de planes que no puedan procesarse.

**Pendientes:** definir periodicidad del proceso, horizonte, regla de cálculo de próxima fecha, tratamiento de fechas no laborables, efecto de cambios de frecuencia, clave funcional de no duplicidad y si el Asistente inicia o únicamente supervisa la generación.

## 7. DA-03 – Creación y asignación de órdenes de trabajo

**Objetivo:** crear una orden relacionada con una actividad programada o no programada autorizada, asignarle un consecutivo único y registrar responsables.

**Actores:** Asistente administrativo; Líder según permisos; Sistema para consecutivo; Líder o Asistente autorizado para asignación.

**Precondiciones:** usuario autenticado y autorizado; activo existente; cuando la orden provenga de programación, ocurrencia disponible.

**Resultado esperado:** orden registrada con consecutivo único y, cuando se realice la asignación, responsables vinculados.

```mermaid
flowchart TD
    A([Inicio]) --> B[Usuario inicia creación de OT]
    B --> C[Seleccionar activo]
    C --> D{¿Proviene de programación?}
    D -- Sí --> E[Seleccionar ocurrencia programada]
    D -- No --> F{¿Tiene permiso para OT no programada?}
    F -- No --> X[Rechazar operación e informar]
    F -- Sí --> G[Registrar origen y justificación requerida]
    E --> H[Completar datos iniciales de la OT]
    G --> H
    H --> I{¿Datos válidos?}
    I -- No --> J[Mostrar errores y solicitar corrección]
    J --> H
    I -- Sí --> K[Solicitar consecutivo único]
    K --> L{¿Asignación transaccional exitosa?}
    L -- No --> M[Reintentar de forma controlada o informar error]
    M --> X
    L -- Sí --> N[Guardar OT con estado inicial]
    N --> O{¿Asignar responsables ahora?}
    O -- No --> P[Dejar OT sin asignación inicial]
    O -- Sí --> Q[Seleccionar responsables habilitados]
    Q --> R{¿Responsables válidos y autorizados?}
    R -- No --> S[Informar y solicitar selección válida]
    S --> Q
    R -- Sí --> T[Guardar asignaciones y auditoría]
    P --> U[Confirmar creación]
    T --> U
    U --> V([Fin])
    X --> V
```

**Reglas y controles:**
- La asignación de consecutivo es automática, única y protegida ante concurrencia.
- La creación y asignación del consecutivo deben ejecutarse dentro de una operación consistente.
- Las órdenes no programadas requieren autorización.
- Los responsables deben estar habilitados y dentro del ámbito organizacional permitido.
- La asignación de responsables es manual según MSA-RF-011.

**Pendientes:** definir ámbito de unicidad del consecutivo (por organización, por año u otro); formato del consecutivo; datos obligatorios de una OT; estados iniciales; si la asignación de responsables es obligatoria antes de guardar o puede realizarse después.

## 8. DA-04 – Ejecución de orden y registro de materiales y soportes

**Objetivo:** registrar las actividades ejecutadas, tiempos, observaciones, resultados, materiales utilizados y soportes asociados a una OT.

**Actores:** Técnico; Líder autorizado; Asistente, Técnico y Líder para soportes según permisos.

**Precondiciones:** orden existente, accesible por el usuario y no legalizada.

**Resultado esperado:** ejecución y evidencias registradas en la orden, listas para revisión según el flujo de estados.

```mermaid
flowchart TD
    A([Inicio]) --> B[Usuario consulta órdenes autorizadas]
    B --> C[Seleccionar orden]
    C --> D{¿Orden permite registrar ejecución?}
    D -- No --> X[Informar restricción de estado o permiso]
    D -- Sí --> E[Consultar activo y actividades de la OT]
    E --> F[Registrar actividades, fechas, tiempos y resultados]
    F --> G[Registrar materiales y cantidades utilizadas]
    G --> H{¿Adjuntar soportes?}
    H -- Sí --> I[Seleccionar archivos permitidos]
    I --> J{¿Archivos válidos?}
    J -- No --> K[Informar formato o tamaño no permitido]
    K --> I
    J -- Sí --> L[Asociar soportes a la OT]
    H -- No --> M[Continuar sin adjuntos]
    L --> N[Validar información de ejecución]
    M --> N
    N --> O{¿Datos completos y válidos?}
    O -- No --> P[Mostrar errores y solicitar corrección]
    P --> F
    O -- Sí --> Q[Guardar ejecución y trazabilidad]
    Q --> R[Dejar OT disponible para revisión]
    R --> S([Fin])
    X --> S
```

**Reglas y controles:**
- El usuario solo registra ejecución si tiene permiso y la orden admite cambios.
- Los materiales se registran como consumo reportado; no se descuentan existencias en esta versión.
- Los soportes respetan límites de tamaño, formato y permisos.
- Debe registrarse usuario y fecha de la operación.
- Una orden legalizada no admite modificaciones ordinarias.

**Pendientes:** definir si la ejecución se registra en una sola captura o en avances parciales; campos obligatorios por tipo de intervención; unidades y catálogo inicial de materiales; formatos, tamaños máximos y almacenamiento de archivos; si se permiten varios técnicos por registro.

## 9. DA-05 – Revisión, legalización y protección de órdenes

**Objetivo:** revisar la información de ejecución, registrar la legalización y proteger la orden frente a modificaciones ordinarias.

**Actores:** Líder o usuario autorizado para legalizar; Sistema para validar estado y bloquear cambios; Administrador autorizado únicamente para correcciones excepcionales conforme a política pendiente.

**Precondiciones:** orden en estado que permite revisión y con información requerida registrada.

**Resultado esperado:** orden legalizada, con usuario y fecha/hora, protegida frente a cambios ordinarios.

```mermaid
flowchart TD
    A([Inicio]) --> B[Usuario autorizado consulta órdenes pendientes de revisión]
    B --> C[Seleccionar orden]
    C --> D[Revisar ejecución, tiempos, materiales y soportes]
    D --> E{¿Información completa y consistente?}
    E -- No --> F[Devolver para ajuste con observaciones]
    F --> G[Responsable corrige información]
    G --> D
    E -- Sí --> H[Solicitar legalización]
    H --> I{¿Usuario autorizado y estado válido?}
    I -- No --> J[Rechazar operación e informar]
    I -- Sí --> K[Registrar legalización, usuario y fecha/hora]
    K --> L[Proteger OT contra cambios ordinarios]
    L --> M[Conservar historial y auditoría]
    M --> N([Fin])
    J --> N
```

**Reglas y controles:**
- Solo usuarios autorizados pueden legalizar.
- La legalización debe registrarse con usuario y fecha/hora.
- La orden legalizada queda protegida frente a cambios ordinarios.
- Las correcciones excepcionales deben ser autorizadas y auditables; no se debe habilitar una edición libre que elimine la evidencia anterior.
- La política de corrección excepcional debe respetar MSA-RF-017.

**Pendientes:** definir catálogo de estados y transiciones; datos mínimos para legalizar; si la devolución para ajuste cambia el estado o crea una observación; rol exacto que autoriza correcciones excepcionales; si la corrección genera una nueva versión o un registro complementario.

## 10. DA-06 – Reprogramación de mantenimiento

**Objetivo:** cambiar la fecha de una ocurrencia pendiente, conservando el motivo y la trazabilidad del cambio.

**Actores:** Líder; Asistente autorizado; Sistema para validar y registrar.

**Precondiciones:** ocurrencia existente en estado pendiente; usuario con permiso.

**Resultado esperado:** nueva fecha reflejada en el calendario y registro histórico de la reprogramación.

```mermaid
flowchart TD
    A([Inicio]) --> B[Usuario consulta programación]
    B --> C[Seleccionar ocurrencia]
    C --> D{¿Ocurrencia pendiente y reprogramable?}
    D -- No --> X[Informar que no admite reprogramación]
    D -- Sí --> E[Mostrar fecha vigente]
    E --> F[Ingresar nueva fecha y motivo]
    F --> G{¿Fecha y motivo válidos?}
    G -- No --> H[Informar errores y solicitar corrección]
    H --> F
    G -- Sí --> I[Registrar fecha anterior, nueva fecha, motivo y usuario]
    I --> J[Actualizar fecha de la ocurrencia]
    J --> K[Refrescar calendario]
    K --> L([Fin])
    X --> L
```

**Reglas y controles:**
- Solo se reprograman ocurrencias pendientes y autorizadas.
- El motivo es obligatorio conforme a MSA-RF-018.
- Deben conservarse fecha anterior, nueva fecha, usuario y fecha/hora del cambio.
- El calendario debe reflejar la nueva fecha.
- La reprogramación no debe borrar la evidencia de fechas anteriores.

**Pendientes:** definir límites temporales permitidos, tratamiento de fechas pasadas/no laborables, cantidad de reprogramaciones permitidas y efecto sobre una OT ya creada para la ocurrencia.

## 11. Reglas transversales identificadas

| Código | Regla | Implicación para diseño |
|---|---|---|
| RT-01 | Autorización en backend | Los casos de uso deben validar permisos en cada operación protegida. |
| RT-02 | Aislamiento organizacional | Consultas, relaciones y operaciones deben restringir registros al contexto autorizado. |
| RT-03 | Integridad de consecutivos | La generación debe ser transaccional y contar con restricción de unicidad. |
| RT-04 | Prevención de ocurrencias duplicadas | La programación debe identificar una ocurrencia de forma estable para impedir duplicados. |
| RT-05 | Protección de órdenes legalizadas | Deben controlarse las transiciones y modificaciones posteriores. |
| RT-06 | Trazabilidad de reprogramación | Debe conservarse el antes/después y los datos del responsable. |
| RT-07 | Conservación de historial | La desactivación y los cambios de estado no deben destruir registros históricos. |
| RT-08 | Materiales sin inventario | El detalle de consumo no debe implicar existencias ni movimientos de almacén en la primera versión. |
| RT-09 | Validación de archivos | Los soportes deben cumplir formatos, tamaños y permisos. |
| RT-10 | Gestión consistente de fechas | La programación debe utilizar una zona horaria definida y fechas coherentes. |

## 12. Decisiones pendientes antes del modelo entidad-relación

Los diagramas permiten identificar información que el sistema necesita conservar, pero no fijan todavía las tablas o entidades. Antes de elaborar el DOC-09 deben resolverse, como mínimo:

1. **Estados:** catálogo y transiciones de planes, ocurrencias y órdenes.
2. **Planes:** asociación uno-a-varios o varios-a-varios entre planes y activos; alcance de actividades por activo.
3. **Frecuencias:** estructura para expresar intervalos, recurrencia, fechas de inicio/fin y excepciones.
4. **Programación:** horizonte, periodicidad del proceso y clave para evitar ocurrencias duplicadas.
5. **Órdenes:** ámbito y formato del consecutivo; origen programado/no programado; datos mínimos.
6. **Asignaciones:** posibilidad de múltiples responsables y conservación del historial de asignaciones.
7. **Ejecución:** avances parciales o registro único; tiempos y actividades; relación con técnicos.
8. **Materiales:** campos necesarios para registrar material, cantidad, unidad y observaciones sin inventario.
9. **Soportes:** metadatos, ubicación física, tamaño, tipo, permisos y ciclo de vida del archivo.
10. **Legalización:** datos mínimos, devolución para ajustes y mecanismo de corrección excepcional.
11. **Reprogramación:** límites, historial y relación con órdenes ya creadas.
12. **Organizaciones y usuarios:** alcance de pertenencia y reglas de aislamiento multi-organización.

Estas decisiones deben documentarse antes de definir las entidades definitivas. Cuando alguna decisión dependa del cliente o de una regla operativa no confirmada, debe registrarse como decisión pendiente y no resolverse mediante una suposición técnica.

## 13. Uso de este documento en el diseño de datos

A partir de los diagramas se identifican conceptos candidatos que deberán analizarse en el modelo entidad-relación, sin asumir todavía que cada concepto será una tabla independiente:

- Activo y documento de activo.
- Plan preventivo, actividad del plan y regla de frecuencia.
- Ocurrencia programada y registro de reprogramación.
- Orden de trabajo y asignación de responsables.
- Registro de ejecución, material utilizado y soporte documental.
- Evento de legalización, auditoría e historial.
- Organización, usuario, rol y permiso.
- Indicador, definición de indicador y resultado calculado.

La existencia, cardinalidad, atributos y normalización de estos conceptos se determinarán en DOC-09 y DOC-10.

## 14. Criterios de revisión

El modelado de actividades se considerará consistente cuando:

- Cada diagrama tenga correspondencia con casos de uso y requisitos de DOC-04/DOC-05.
- Se representen las rutas principales y las excepciones relevantes.
- Las decisiones no contradigan los permisos y reglas de seguridad.
- Los procesos de programación, consecutivos, legalización y reprogramación contemplen integridad y trazabilidad.
- Las reglas pendientes estén identificadas explícitamente.
- Los diagramas puedan utilizarse para derivar estados, operaciones, datos y pruebas.

## 15. Control de cambios

| Versión | Fecha | Descripción |
|---|---|---|
| 1.0 | Diciembre de 2026 | Emisión inicial de diagramas de actividad de los procesos principales del MSA. |

---

**Fin del documento MSA-DOC-08.**
