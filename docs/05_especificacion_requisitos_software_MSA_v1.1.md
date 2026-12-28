# MSA – Sistema de Administración del Mantenimiento
## Especificación de Requisitos de Software (ERS)

- **Identificador:** MSA-DOC-05
- **Versión:** 1.1
- **Fecha:** Diciembre de 2026
- **Estado:** Especificación alineada con la línea base MSA-DOC-04
- **Documentos relacionados:** MSA-DOC-01, MSA-DOC-02, MSA-DOC-03 y MSA-DOC-04

## 1. Introducción

### 1.1 Propósito
Este documento especifica los requisitos funcionales y no funcionales del MSA. Define los servicios que debe proporcionar el producto, sus actores, restricciones y criterios generales de verificación. Servirá como referencia para el diseño detallado, la implementación y las pruebas.

### 1.2 Alcance
MSA es una aplicación web para apoyar la administración del mantenimiento de activos y equipos. Comprende gestión de hojas de vida, planificación preventiva, programación, órdenes de trabajo, registro de ejecución, legalización, reprogramaciones, historial e indicadores básicos. Se plantea como producto modular con posibilidad de evolución multi organización.

### 1.3 Convenciones
- Los identificadores RF y RNF corresponden a MSA-DOC-04.
- **Primera versión** indica alcance inicial propuesto; **Evolutivo** identifica capacidades posteriores.
- Los requisitos describen el comportamiento esperado, no funcionalidades ya implementadas.
- Los permisos efectivos se determinan mediante roles y autorizaciones configurables.

### 1.4 Referencias
- MSA-DOC-01 – Caracterización del proceso de mantenimiento.
- MSA-DOC-02 – Informe de elicitación de requisitos.
- MSA-DOC-03 – Mapa de procesos del sistema MSA.
- MSA-DOC-04 – Matriz de requisitos funcionales y no funcionales.

## 2. Descripción general

### 2.1 Perspectiva del producto
MSA se concibe como una aplicación web con backend modular y API REST. La interfaz consumirá los servicios del backend y la persistencia se realizará en una base de datos relacional. La arquitectura tecnológica de referencia se desarrolla en MSA-DOC-06.

### 2.2 Funciones principales
1. Administrar activos y hojas de vida.
2. Definir planes y actividades de mantenimiento preventivo.
3. Generar y consultar programación mediante calendario.
4. Crear, numerar, asignar y consultar órdenes de trabajo.
5. Registrar ejecución, materiales reportados y soportes.
6. Revisar y legalizar órdenes, protegiendo su historial.
7. Reprogramar actividades y consultar historial por activo.
8. Consultar indicadores y reportes básicos.
9. Administrar usuarios, roles, permisos, parámetros y catálogos.

### 2.3 Tipos de usuario

| Actor | Responsabilidades principales |
|---|---|
| Líder de mantenimiento | Supervisar programación, consultar indicadores, revisar órdenes y ejecutar acciones autorizadas. |
| Asistente administrativo | Mantener activos, planes, programación, órdenes y documentación según permisos. |
| Técnico de mantenimiento | Consultar órdenes asignadas y registrar ejecución, tiempos, materiales, observaciones y soportes. |
| Administrador del sistema | Administrar cuentas, roles, permisos y parámetros generales de la organización. |

### 2.4 Entorno operativo
- Aplicación web accesible mediante navegadores modernos.
- Backend expuesto mediante API REST.
- Base de datos relacional MySQL.
- Acceso sujeto a autenticación y permisos.
- Despliegue con conectividad y mecanismos de respaldo.

### 2.5 Restricciones y dependencias
- Separación lógica de datos por organización.
- La programación depende de planes activos y reglas de frecuencia.
- Mensajería externa es evolutiva y depende de proveedor.
- La gestión integral de inventario no forma parte del alcance mínimo inicial.
- La asignación de técnicos será manual en la primera versión.
- Los permisos de legalización serán configurables.

## 3. Requisitos funcionales detallados

### MSA-RF-001 – Gestionar activos y hojas de vida
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Crear, consultar, actualizar y desactivar activos conservando identificación y datos técnicos.

**Actor(es):** Asistente; Líder

**Precondición:** Usuario autenticado y autorizado.

**Flujo principal:** El usuario abre Activos, registra o selecciona un activo, diligencia o modifica los datos y guarda. El sistema valida campos y permisos.

**Resultado esperado:** El activo queda disponible para consulta y asociación con planes. La desactivación conserva el historial.

### MSA-RF-002 – Consultar detalle del activo
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Presentar identificación, ubicación, características técnicas, estado y documentos del activo.

**Actor(es):** Líder; Asistente; Técnico autorizado

**Precondición:** El activo existe y el usuario tiene permiso de consulta.

**Flujo principal:** El usuario busca el activo y abre su hoja de vida. El sistema valida acceso y presenta información vigente y relaciones disponibles.

**Resultado esperado:** Se muestra la información permitida; la consulta no habilita edición.

### MSA-RF-003 – Gestionar documentos del activo
**Prioridad:** Media | **Alcance:** Primera versión
**Descripción:** Adjuntar, consultar y descargar documentos asociados a la hoja de vida, con restricciones de formato y tamaño.

**Actor(es):** Asistente; Líder

**Precondición:** Activo existente y permiso de gestión documental.

**Flujo principal:** El usuario abre la hoja de vida, selecciona un archivo, incorpora sus datos descriptivos y lo guarda. El sistema valida y asocia el archivo.

**Resultado esperado:** El documento queda vinculado al activo y disponible para usuarios autorizados.

### MSA-RF-004 – Gestionar planes de mantenimiento preventivo
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Crear, consultar, modificar, activar y desactivar planes asociados a activos.

**Actor(es):** Líder; Asistente autorizado

**Precondición:** Activo existente y permiso sobre planes.

**Flujo principal:** El usuario crea o edita un plan, lo asocia al activo, define sus datos y guarda. El sistema valida la configuración.

**Resultado esperado:** El plan queda registrado y, si está activo, puede generar programación.

### MSA-RF-005 – Definir frecuencia y actividades del plan
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Definir actividades preventivas y frecuencia o regla de recurrencia de cada plan.

**Actor(es):** Líder; Asistente autorizado

**Precondición:** Plan en creación o edición.

**Flujo principal:** El usuario agrega actividades, define frecuencia y parámetros, valida y guarda.

**Resultado esperado:** Las actividades y frecuencias quedan disponibles para programar. Las reglas detalladas se precisarán en diseño.

### MSA-RF-006 – Generar programación preventiva
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Generar ocurrencias desde planes activos dentro de un horizonte configurable.

**Actor(es):** Sistema; Asistente autorizado

**Precondición:** Planes activos con actividades y frecuencias válidas.

**Flujo principal:** El sistema consulta planes, calcula ocurrencias, verifica duplicados y registra nuevas ocurrencias.

**Resultado esperado:** Las ocurrencias quedan disponibles en calendario sin duplicarse para la misma combinación plan-periodo.

### MSA-RF-007 – Consultar calendario de mantenimiento
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Mostrar actividades programadas en calendario y permitir consultar detalle por fecha.

**Actor(es):** Líder; Asistente; Técnico autorizado

**Precondición:** Existen ocurrencias y el usuario tiene permiso.

**Flujo principal:** El usuario abre calendario, selecciona periodo y fecha; el sistema presenta las actividades autorizadas y su detalle.

**Resultado esperado:** Se visualizan actividades y estados de programación.

### MSA-RF-008 – Consultar y filtrar programación
**Prioridad:** Media | **Alcance:** Primera versión
**Descripción:** Filtrar programación por activo, periodo, estado o responsable.

**Actor(es):** Líder; Asistente

**Precondición:** Permiso de consulta de programación.

**Flujo principal:** El usuario aplica criterios; el sistema valida alcance y presenta coincidencias.

**Resultado esperado:** Solo se muestran registros autorizados para el usuario y su organización.

### MSA-RF-009 – Crear orden de trabajo
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Crear órdenes asociadas a ocurrencias o no programadas cuando esté autorizado.

**Actor(es):** Asistente; Líder autorizado

**Precondición:** Activo existente y permiso de creación.

**Flujo principal:** El usuario selecciona una ocurrencia o nueva orden, diligencia datos, valida y confirma. El sistema crea la orden.

**Resultado esperado:** La orden queda registrada con identificador, estado inicial y consecutivo.

### MSA-RF-010 – Asignar consecutivo a la orden
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Asignar automáticamente un consecutivo único a cada orden.

**Actor(es):** Sistema

**Precondición:** Solicitud de creación validada.

**Flujo principal:** El sistema genera o reserva el consecutivo dentro de una transacción y guarda la orden.

**Resultado esperado:** Cada orden tiene consecutivo único. El ámbito del consecutivo se define en diseño.

### MSA-RF-011 – Asignar responsables a la orden
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Asignar manualmente uno o más responsables habilitados a una orden.

**Actor(es):** Líder; Asistente autorizado

**Precondición:** Orden existente y permiso de asignación.

**Flujo principal:** El usuario selecciona responsables habilitados y confirma; el sistema registra la asignación.

**Resultado esperado:** Los responsables quedan asociados y pueden consultar la orden según permisos.

### MSA-RF-012 – Consultar órdenes de trabajo
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Listar y consultar órdenes por consecutivo, activo, fecha, estado o responsable.

**Actor(es):** Líder; Asistente; Técnico autorizado

**Precondición:** Usuario autenticado con permiso.

**Flujo principal:** El usuario consulta el módulo, aplica filtros y abre una orden; el sistema valida acceso.

**Resultado esperado:** Se presenta información de la orden sin exponer datos no autorizados.

### MSA-RF-013 – Registrar ejecución de la orden
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Registrar actividades ejecutadas, fechas, tiempos, observaciones y resultados.

**Actor(es):** Técnico asignado; Líder autorizado

**Precondición:** Orden en estado que admite ejecución.

**Flujo principal:** El usuario abre la orden, registra datos de ejecución y guarda; el sistema conserva usuario y fecha.

**Resultado esperado:** La ejecución queda asociada a la orden para revisión.

### MSA-RF-014 – Registrar materiales utilizados
**Prioridad:** Media | **Alcance:** Primera versión
**Descripción:** Registrar materiales o repuestos reportados en una orden, con cantidad y observaciones.

**Actor(es):** Técnico; Líder autorizado

**Precondición:** Orden admite registro de ejecución.

**Flujo principal:** El usuario agrega material, cantidad y unidad cuando aplique, y guarda.

**Resultado esperado:** Los materiales reportados quedan asociados a la orden. No se descuentan existencias en la primera versión.

### MSA-RF-015 – Adjuntar soportes de ejecución
**Prioridad:** Media | **Alcance:** Primera versión
**Descripción:** Adjuntar evidencias documentales o fotográficas a una orden.

**Actor(es):** Técnico; Asistente; Líder

**Precondición:** Orden existente y permiso para adjuntar.

**Flujo principal:** El usuario selecciona archivo, incorpora descripción y guarda; el sistema valida tipo y tamaño.

**Resultado esperado:** El soporte queda vinculado y disponible para consulta autorizada.

### MSA-RF-016 – Revisar y legalizar orden
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Revisar ejecución y registrar legalización por usuario autorizado.

**Actor(es):** Líder o usuario autorizado

**Precondición:** Orden con ejecución registrada y pendiente de revisión.

**Flujo principal:** El usuario revisa actividades, tiempos y soportes; legaliza o devuelve con motivo. El sistema registra usuario y fecha.

**Resultado esperado:** La orden queda legalizada o devuelta con trazabilidad.

### MSA-RF-017 – Controlar cambios posteriores a la legalización
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Impedir modificaciones ordinarias de órdenes legalizadas y auditar correcciones excepcionales.

**Actor(es):** Sistema; Administrador autorizado

**Precondición:** Orden legalizada.

**Flujo principal:** Ante intento de modificación el sistema verifica estado y permisos, bloquea cambios ordinarios y audita excepciones autorizadas.

**Resultado esperado:** La información legalizada permanece protegida.

### MSA-RF-018 – Reprogramar mantenimiento
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Cambiar fecha de ocurrencia pendiente conservando motivo, fecha anterior y nueva fecha.

**Actor(es):** Líder; Asistente autorizado

**Precondición:** Ocurrencia pendiente y permiso de reprogramación.

**Flujo principal:** El usuario indica nueva fecha y motivo; el sistema valida, registra el cambio y actualiza calendario.

**Resultado esperado:** La nueva fecha se refleja en programación y el cambio queda trazable.

### MSA-RF-019 – Consultar historial de mantenimiento
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Consolidar y consultar intervenciones asociadas a cada activo.

**Actor(es):** Líder; Asistente; Técnico autorizado

**Precondición:** Activo existente.

**Flujo principal:** El usuario abre el historial; el sistema recupera órdenes e intervenciones relacionadas y presenta su cronología.

**Resultado esperado:** Se dispone de historial basado en los registros fuente.

### MSA-RF-020 – Consultar indicadores de mantenimiento
**Prioridad:** Media | **Alcance:** Primera versión
**Descripción:** Presentar indicadores básicos calculados con datos registrados y fórmulas definidas.

**Actor(es):** Líder; Asistente autorizado

**Precondición:** Datos disponibles y permiso de consulta.

**Flujo principal:** El usuario selecciona periodo; el sistema obtiene datos, aplica fórmula controlada y presenta resultado y definición.

**Resultado esperado:** El indicador muestra resultado reproducible y periodo.

### MSA-RF-021 – Consultar reportes básicos
**Prioridad:** Media | **Alcance:** Primera versión
**Descripción:** Consultar reportes básicos de activos, programación, órdenes e historial con filtros.

**Actor(es):** Líder; Asistente

**Precondición:** Permiso de consulta.

**Flujo principal:** El usuario selecciona reporte y filtros; el sistema presenta resultados autorizados.

**Resultado esperado:** El reporte respeta filtros y permisos. Exportación se definirá en diseño.

### MSA-RF-022 – Administrar usuarios
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Crear, consultar, actualizar, activar y desactivar cuentas de una organización.

**Actor(es):** Administrador

**Precondición:** Privilegios de administración.

**Flujo principal:** El administrador registra o selecciona cuenta, modifica datos permitidos y guarda.

**Resultado esperado:** La cuenta queda con estado actualizado; desactivarla no elimina su historial.

### MSA-RF-023 – Administrar roles y permisos
**Prioridad:** Alta | **Alcance:** Primera versión
**Descripción:** Asignar roles y permisos para controlar acceso a funciones y datos.

**Actor(es):** Administrador

**Precondición:** Permiso de administración de seguridad.

**Flujo principal:** El administrador modifica roles o permisos; el sistema valida y guarda la configuración.

**Resultado esperado:** El backend aplica permisos y evita elevación de privilegios desde el cliente.

### MSA-RF-024 – Gestionar parámetros y catálogos
**Prioridad:** Media | **Alcance:** Primera versión
**Descripción:** Administrar catálogos y parámetros requeridos por los módulos.

**Actor(es):** Administrador; Líder autorizado

**Precondición:** Permiso sobre el catálogo.

**Flujo principal:** El usuario autorizado crea, consulta, actualiza o desactiva valores; el sistema valida dependencias.

**Resultado esperado:** Los catálogos quedan actualizados sin alterar indebidamente datos históricos.

### MSA-RF-025 – Enviar recordatorios automáticos
**Prioridad:** Media | **Alcance:** Evolutivo
**Descripción:** Como evolución, enviar recordatorios diarios de mantenimiento pendiente a los responsables mediante un servicio de mensajería configurado.

**Actor(es):** Sistema; Líder

**Precondición:** Integración configurada y reglas activas.

**Flujo principal:** El sistema identifica pendientes, determina destinatarios, solicita envío y registra resultado.

**Resultado esperado:** El intento queda registrado. No es requisito obligatorio de primera versión.

### MSA-RF-026 – Gestionar inventario de materiales
**Prioridad:** Media | **Alcance:** Evolutivo
**Descripción:** Como evolución, gestionar existencias, ubicaciones, movimientos y disponibilidad de materiales vinculados al mantenimiento.

**Actor(es):** Almacén; Asistente; Líder

**Precondición:** Módulo habilitado y catálogos configurados.

**Flujo principal:** El usuario registra movimientos; el sistema valida, actualiza saldos y conserva trazabilidad.

**Resultado esperado:** Se controlan saldos y movimientos. No está en el alcance mínimo inicial.

### MSA-RF-027 – Ampliar analítica de mantenimiento
**Prioridad:** Baja | **Alcance:** Evolutivo
**Descripción:** Como evolución, incorporar indicadores avanzados y análisis comparativos.

**Actor(es):** Líder; Dirección autorizada

**Precondición:** Indicadores y fuentes de datos definidos.

**Flujo principal:** El usuario selecciona análisis; el sistema calcula métricas documentadas y presenta resultados.

**Resultado esperado:** Los resultados muestran definición, filtros y periodo.

## 4. Requisitos no funcionales

### MSA-RNF-001 – Seguridad y autenticación
**Prioridad:** Alta | **Alcance:** Primera versión
**Requisito:** Las funciones protegidas requieren autenticación; las credenciales se almacenan mediante mecanismos criptográficos adecuados, nunca en texto plano.

**Verificación:** Pruebas de autenticación y revisión del almacenamiento de credenciales.

### MSA-RNF-002 – Autorización por roles y permisos
**Prioridad:** Alta | **Alcance:** Primera versión
**Requisito:** El backend verifica roles y permisos en cada operación protegida; ocultar opciones en interfaz no es control suficiente.

**Verificación:** Pruebas de acceso permitido y denegado por perfil y operación.

### MSA-RNF-003 – Aislamiento de organizaciones
**Prioridad:** Alta | **Alcance:** Primera versión
**Requisito:** Los datos de cada organización permanecen aislados. El servidor determina el contexto autorizado y no confía en un organizationId libre enviado por el cliente.

**Verificación:** Pruebas de intentos de acceso cruzado entre organizaciones.

### MSA-RNF-004 – Integridad de datos y transacciones
**Prioridad:** Alta | **Alcance:** Primera versión
**Requisito:** Las operaciones críticas mantienen consistencia ante errores y concurrencia, especialmente consecutivos y cambios de estado.

**Verificación:** Pruebas de concurrencia, unicidad y reversión de transacciones.

### MSA-RNF-005 – Trazabilidad y auditoría
**Prioridad:** Alta | **Alcance:** Primera versión
**Requisito:** Se conserva usuario, fecha y acción de eventos relevantes, como asignaciones, reprogramaciones y legalizaciones.

**Verificación:** Inspección de auditoría para eventos definidos.

### MSA-RNF-006 – Protección del historial
**Prioridad:** Alta | **Alcance:** Primera versión
**Requisito:** Las órdenes legalizadas y registros históricos no se eliminan físicamente mediante operaciones ordinarias.

**Verificación:** Pruebas de restricciones de eliminación.

### MSA-RNF-007 – Usabilidad
**Prioridad:** Media | **Alcance:** Primera versión
**Requisito:** Formularios y pantallas utilizan etiquetas comprensibles, validaciones claras y navegación coherente.

**Verificación:** Pruebas de tareas representativas y revisión de mensajes.

### MSA-RNF-008 – Rendimiento
**Prioridad:** Media | **Alcance:** Primera versión
**Requisito:** Las consultas frecuentes responden adecuadamente al volumen esperado; metas cuantitativas se establecen mediante perfilamiento.

**Verificación:** Pruebas con datos representativos y registro de tiempos.

### MSA-RNF-009 – Disponibilidad y recuperación
**Prioridad:** Alta | **Alcance:** Primera versión / despliegue
**Requisito:** La solución debe contar con procedimientos de respaldo y recuperación de la base de datos y archivos asociados, con periodicidad y objetivos de recuperación definidos para el entorno de despliegue.

**Verificación:** Prueba documentada de restauración e integridad.

### MSA-RNF-010 – Mantenibilidad y modularidad
**Prioridad:** Alta | **Alcance:** Primera versión
**Requisito:** El backend se organiza en módulos de dominio con responsabilidades claras y bajo acoplamiento.

**Verificación:** Revisión de estructura, dependencias y pruebas aisladas.

### MSA-RNF-011 – Interoperabilidad mediante API
**Prioridad:** Alta | **Alcance:** Primera versión
**Requisito:** El backend expone servicios mediante API REST y documenta contratos con OpenAPI/Swagger.

**Verificación:** Verificación de endpoints y documentación OpenAPI.

### MSA-RNF-012 – Validación de entradas
**Prioridad:** Alta | **Alcance:** Primera versión
**Requisito:** Los datos se validan en servidor; solicitudes y archivos tienen límites y tipos permitidos.

**Verificación:** Pruebas con entradas válidas, inválidas y límites.

### MSA-RNF-013 – Gestión de fechas y zona horaria
**Prioridad:** Alta | **Alcance:** Primera versión
**Requisito:** Las fechas se procesan consistentemente considerando la zona horaria configurada para la organización.

**Verificación:** Pruebas de persistencia, conversión y visualización.

### MSA-RNF-014 – Compatibilidad de interfaz
**Prioridad:** Media | **Alcance:** Primera versión
**Requisito:** La interfaz web debe funcionar en versiones vigentes de navegadores modernos de escritorio y adaptarse a resoluciones habituales de uso.

**Verificación:** Pruebas en navegadores y resoluciones acordados.

### MSA-RNF-015 – Documentación y control de cambios
**Prioridad:** Media | **Alcance:** Primera versión
**Requisito:** Requisitos, contratos API, decisiones arquitectónicas y cambios se mantienen documentados y versionados.

**Verificación:** Inspección del repositorio y del historial de cambios.

## 5. Reglas generales de negocio
1. Un activo debe contar con identificación suficiente para distinguirlo dentro de su organización.
2. Los planes preventivos activos son la fuente para generar ocurrencias programadas.
3. La generación de ocurrencias debe evitar duplicados para el mismo plan y periodo.
4. Cada orden debe disponer de un consecutivo único dentro del ámbito que se defina.
5. La asignación inicial de responsables será manual.
6. Una orden legalizada queda protegida contra edición ordinaria; cualquier corrección excepcional debe quedar auditada.
7. Una reprogramación conserva fecha anterior, fecha nueva, motivo, usuario y fecha del cambio.
8. El historial de un activo se construye a partir de órdenes y ejecuciones relacionadas.
9. Registrar materiales utilizados no implica movimientos de inventario en la primera versión.
10. Los indicadores se calculan mediante fórmulas definidas y controladas; no se ejecutan expresiones arbitrarias.
11. Las operaciones respetan organización, roles y permisos del usuario autenticado.

## 6. Interfaces externas
### 6.1 Interfaz de usuario
La interfaz ofrecerá acceso a activos, planes, calendario, órdenes, historial, indicadores y administración, mostrando únicamente acciones permitidas. Los detalles visuales y prototipos se definirán en el diseño de interfaz.

### 6.2 Interfaz de software
El backend expondrá recursos mediante API REST. Rutas, esquemas de solicitud y respuesta, códigos de estado y autenticación se documentarán en OpenAPI/Swagger.

### 6.3 Interfaz de almacenamiento
La persistencia utilizará MySQL. La estructura física, entidades, relaciones, restricciones e índices se especificarán en el modelo entidad-relación y el diccionario de datos; esta ERS no fija columnas ni cardinalidades que requieren diseño detallado.

### 6.4 Servicios externos
La mensajería SMS u otros canales se consideran integración evolutiva. Proveedor, credenciales, costos, reintentos y tratamiento de fallos deberán definirse antes de incorporarla.

## 7. Datos e información gestionada
A nivel conceptual, MSA gestionará organizaciones, usuarios y permisos; activos y documentos; planes y actividades preventivas; ocurrencias programadas y reprogramaciones; órdenes, responsables, ejecuciones, materiales reportados y soportes; historial; indicadores y parámetros. La definición formal de entidades y relaciones se realizará en el modelo de datos.

## 8. Criterios generales de aceptación
- Los usuarios autorizados pueden completar el flujo desde el registro del activo hasta la consulta de historial.
- Los planes activos generan programación sin duplicar ocurrencias.
- Las órdenes reciben consecutivos únicos y permiten registrar responsables y ejecución.
- La legalización protege la información y conserva trazabilidad.
- Las reprogramaciones conservan motivo y fechas.
- Los usuarios solo acceden a funciones y datos autorizados.
- Los indicadores básicos presentan resultados reproducibles.
- Las operaciones críticas mantienen integridad ante errores y concurrencia.

## 9. Trazabilidad y relación con el diseño
Los identificadores mantienen correspondencia con MSA-DOC-04. Estos requisitos serán utilizados para elaborar casos de uso, diagramas de actividad, modelo entidad-relación, diccionario de datos, contratos API, diseño de módulos y casos de prueba. Los cambios deberán reflejarse en la matriz y artefactos afectados.

## 10. Supuestos y decisiones pendientes de diseño
- Definir el ámbito del consecutivo de órdenes (organización, sede u otro).
- Precisar estados y transiciones de activos, planes, ocurrencias y órdenes.
- Establecer reglas de recurrencia, horizonte de programación y días no laborables.
- Determinar campos obligatorios y catálogos técnicos.
- Definir política de archivos, almacenamiento, tamaño, formatos y retención.
- Establecer metas cuantitativas de rendimiento, disponibilidad y recuperación.
- Definir formato y alcance de exportación de reportes.

Estas decisiones se resolverán durante el diseño detallado y no invalidan la línea base de requisitos aquí descrita.

## 11. Control de cambios
| Versión | Fecha | Descripción |
|---|---|---|
| 1.1 | Diciembre de 2026 | Alineación de nombres, prioridades, alcance y contenido con MSA-DOC-04. |
