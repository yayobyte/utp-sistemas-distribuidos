# Solución

## 1. Diseño de Comunicación y Middleware

### 1.1 Selección de paradigma de comunicación por carga de trabajo

| Carga | Mecanismo elegido | Sincronización | Acoplamiento espacial / temporal | Modelo de comunicación |
|---|---|---|---|---|
| **1. Telemetría IoT** | **MOM** (intermediario con colas y tópicos persistentes, como Kafka) | Asíncrona, no bloqueante | **Desacoplado** en ambos ejes | Grupo / **Publicador-Suscriptor** |
| **2. Imágenes PACS/DICOM** | **Sockets directos** (flujos TCP) del cliente del sistema de archivos paralelo | Síncrona a nivel de flujo (lectura por bloques) | **Acoplado** en ambos ejes | **Punto a punto** (un flujo por nodo de almacenamiento) |
| **3. Catálogo de especialistas** | **Servicio web RESTful** (frente al servicio de directorio) | Síncrona, bloqueante (petición-respuesta) | Espacial medio (se ubica por nombre), temporal **acoplado** | **Invocación remota** petición-respuesta |
| **4. Sistemas legados HIS/Facturación** | **Servicio web SOAP** (WSDL + XML Schema + WS-Security) | Síncrona, bloqueante | **Acoplado** en ambos ejes (contrato rígido) | **Invocación remota** |

**Carga 1 – Telemetría IoT → MOM (publicador-suscriptor).**
- Miles de sensores publican cada 500 ms. El sensor **no puede bloquearse** esperando a que un servidor responda: publica en el broker y sigue midiendo (comunicación asíncrona, no bloqueante).
- El broker da **desacoplamiento espacial** (el sensor no sabe qué nodos consumen sus lecturas) y **temporal** (si un nodo consumidor cae, los mensajes **se acumulan en una cola persistente** y se entregan cuando vuelve). Eso cumple el requisito de no perder mensajes.
- Una misma lectura la necesitan varios consumidores: el panel de monitoreo, el motor de alertas y el almacenamiento histórico. Con un **tópico** cada suscriptor recibe su copia sin que el sensor envíe N mensajes.
- **Descartados:** los sockets directos y RPC acoplan al sensor con un receptor concreto y vivo; si el nodo cae, la lectura se pierde o el sensor se bloquea. SOAP y REST son demasiado pesados para un dispositivo ARM que envía dos mensajes por segundo.

**Carga 2 – Imágenes médicas → sockets directos (flujo de bytes).**
- Un estudio de 2 a 50 GB es un **flujo masivo de bytes**, no un mensaje. Lo que importa es el rendimiento de E/S, así que se usan flujos TCP directos entre el cliente y cada nodo de almacenamiento, sin intermediarios.
- Es punto a punto y acoplado: el cliente sabe exactamente a qué nodos pedir cada bloque (se lo dice el servicio de directorios del SFP, ver 2.1) y ambos deben estar activos durante la transferencia.
- **Descartados:** un MOM agregaría una copia intermedia de 50 GB en el intermediario. SOAP y REST obligarían a convertir el binario a texto (XML o JSON), con más bytes y más CPU, y a pasar todo por un único servidor web. RPC sí se usa, pero solo para las operaciones **de control** (`open`, consultar la ubicación de los bloques), no para mover los datos.

**Carga 3 – Catálogo → REST.**
- Es una consulta puntual: la aplicación pregunta y **necesita la respuesta para continuar** (petición-respuesta síncrona).
- REST es **sin estado**, lo que permite poner muchas réplicas detrás de un balanceador para soportar miles de consultas por minuto, y las respuestas de consulta (`GET`) se pueden **cachear**.
- Las aplicaciones web en JavaScript lo consumen de forma nativa con JSON.
- El acoplamiento espacial es medio porque el cliente no conoce la IP del servidor: la obtiene del servicio de nombres (`catalogo.medgrid.local`).

**Carga 4 – Sistemas legados → SOAP.**
- Los sistemas en C/C++ y Java exigen **contratos de interfaz rígidos**: el **WSDL** define operaciones y tipos, y el **XML Schema (XSD)** valida cada mensaje antes de procesarlo.
- **WS-Security** permite firma y cifrado a nivel de mensaje, que es lo que piden los estándares de seguridad gubernamentales.
- SOAP es **independiente del lenguaje**. **Descartado RMI**, porque solo funciona entre JVM y no habla con C/C++. REST no tiene contrato formal obligatorio ni seguridad estandarizada a nivel de mensaje.
- El acoplamiento fuerte es aceptable porque estos sistemas cambian muy poco.

### 1.2 Estrategia de marshalling y representación externa de datos

**a. Formatos binarios frente a formatos de texto**

| Criterio | Binarios (XDR, Protocol Buffers) | Texto (JSON, XML) |
|---|---|---|
| Tamaño del mensaje | **Pequeño**: un entero ocupa 1 a 5 bytes; no viajan nombres de campos | **Grande**: números como cadenas y nombres de campo repetidos; XML aún más por las etiquetas |
| CPU para aplanar | **Baja**: copia casi directa de memoria | **Alta**: convertir números a texto y volver a parsearlos |
| Legibilidad | No legible sin herramientas | Legible por personas, fácil de depurar |
| Esquema | Obligatorio y conocido por ambos lados (`.proto`, `.x`) | Autodescriptivo; esquema opcional (JSON Schema) o estricto (XSD) |
| Heterogeneidad (endianness) | El formato fija un orden de bytes canónico: **XDR usa big-endian**; Protobuf define su propio formato de bytes independiente de la CPU. Cada lado convierte a su orden nativo | El texto no depende del orden de bytes, así que el problema no existe |
| Ideal para | Alto volumen, dispositivos limitados, baja latencia | Integración, interoperabilidad, contratos legibles |

La red mezcla sensores ARM, servidores x86 y aplicaciones en JavaScript. Por eso **nunca** se envía la representación nativa de memoria: un valor de 5 enviado por un equipo little-endian y leído como big-endian se interpretaría como 83.886.080. Siempre se usa una **representación externa acordada**.

**b. Formato para cada carga**

**Carga 1 (telemetría IoT) → Protocol Buffers (binario).**
Ejemplo ilustrativo de una lectura:

| Formato | Mensaje | Tamaño aproximado |
|---|---|---|
| JSON | `{"sensorId":"ECG-00451","ts":1764211200123,"hr":72,"spo2":98}` | ~60 bytes |
| Protocol Buffers | mismos 4 campos, etiquetados con números | ~20 bytes |

Con **10.000 sensores** que envían 2 mensajes por segundo (**20.000 mensajes/s**):

- JSON: 20.000 × 60 B = **1,2 MB/s ≈ 104 GB por día**.
- Protobuf: 20.000 × 20 B = **0,4 MB/s ≈ 35 GB por día**, un tercio del ancho de banda.

En las formas de onda del electrocardiograma, que son arreglos de muestras, la diferencia es aún mayor. Además, el sensor ARM es un procesador de bajo consumo: convertir cada número a texto gasta CPU y batería, mientras que Protobuf lo aplana casi como una copia de memoria. El servidor también ahorra CPU al deserializar 20.000 mensajes por segundo.

**Carga 4 (sistemas legados) → XML con XML Schema (dentro de SOAP).**

- Es lo que exige el contrato WSDL. El **XSD** valida tipos y campos obligatorios antes de procesar el mensaje, y los estándares de seguridad (la seguridad estandarizada de SOAP, WS-Security) operan sobre XML.
- **Costo:** XML es el formato más verboso, con mensajes varias veces más grandes que en binario, y su parseo y validación consumen más CPU.
- **Por qué se acepta:** las transacciones administrativas y de facturación son de **bajo volumen y baja frecuencia**. Aquí pesan más la validación, la interoperabilidad entre C/C++ y Java y la seguridad que el ancho de banda.

Para completar el cuadro: la carga 3 (REST hacia aplicaciones web en JavaScript) usa **JSON**, que el navegador entiende de forma nativa.

---

## 2. Arquitectura de Almacenamiento y Archivos Distribuidos/Paralelos

### 2.1 Infraestructura física (DAS vs. NAS vs. SAN) y modelo de archivos (SFD vs. SFP)

**a. Por qué DAS o NAS tradicional resultan insuficientes**

- **DAS:** los discos están conectados directamente a un servidor. Solo ese servidor accede a ellos, así que los radiólogos de otras sedes dependen de que ese equipo los comparta por la red. La capacidad está limitada por los puertos del equipo, y si el servidor cae, los estudios quedan inaccesibles (**punto único de fallo**).
- **NAS tradicional:** es un único nodo de almacenamiento al que todos acceden por la LAN. **Toda la E/S pasa por su controlador y su interfaz de red.** Ejemplo ilustrativo: una NAS con 2 × 10 GbE entrega como máximo unos **2,5 GB/s**. Si 30 radiólogos abren a la vez estudios de 20 GB, a cada uno le tocan **~83 MB/s**, y cada estudio tarda **unos 4 minutos** en cargarse. Con estudios de 50 GB tarda el doble.
- Es exactamente el problema actual de MedGrid con NFS: un **servidor central** que se convierte en cuello de botella de red y de almacenamiento, y en punto único de fallo.

**b. SFP sobre SAN frente a SFD tradicional**

| Criterio | SFD tradicional (estilo NFS/AFS) | SFP sobre SAN (estilo GFS/GPFS) |
|---|---|---|
| Objetivo | Emular un disco centralizado con un único espacio de nombres | **Rendimiento** de E/S |
| Dónde vive un archivo | Completo en un solo servidor o disco | **Partido en bloques** (*striping*) entre muchos nodos |
| Lectura | Secuencial, a través de un servidor | **En paralelo** desde todos los nodos a la vez |
| Ruta de los datos | Todo pasa por el servidor de archivos (cliente ligero) | El **servicio de directorios** del sistema de archivos (traduce el nombre del archivo a la ubicación de sus bloques) se separa de los **datos**: el cliente le pregunta dónde está cada bloque y lee **directamente** de los nodos (cliente pesado) |
| Escalabilidad | Limitada por el servidor | **Más nodos, más ancho de banda agregado** |
| Tolerancia a fallos | Depende de la replicación | Réplica de bloques o **códigos de paridad** |

**Decisión: Sistema de Archivos Paralelo sobre una red SAN.**

- **Paralelismo de E/S:** un estudio se lee simultáneamente desde N nodos, y el ancho de banda total es la suma de todos ellos. Con 16 nodos de ~1 GB/s cada uno hay ~16 GB/s en el clúster frente a los 2,5 GB/s de la NAS. Las peticiones de decenas de radiólogos se reparten entre todos los nodos, en lugar de chocar en uno solo.
- **Se elimina el servidor único:** el servicio de directorios del sistema de archivos solo responde preguntas pequeñas (dónde están los bloques, permisos) y **los gigabytes no pasan por él**. Además, ese servicio se replica para que tampoco sea un punto único de fallo.
- **La SAN** es una red dedicada solo al almacenamiento (normalmente de fibra), así que el tráfico de las imágenes no compite con el tráfico clínico de la LAN.

### 2.2 Disposición de datos (data layout) y resiliencia

**a. Estrategia de striping**

- El archivo DICOM se divide en bloques de tamaño fijo, por ejemplo **4 MB**, que se reparten por turnos entre los nodos de almacenamiento.
- Un estudio de **20 GB** produce 5.120 bloques. Con **8 nodos**, cada uno guarda 640 bloques, es decir, **2,5 GB**.

| Escenario (valores ilustrativos, 500 MB/s por nodo) | Cálculo | Tiempo de lectura |
|---|---|---|
| Archivo completo en un solo nodo | 20 GB ÷ 0,5 GB/s | **40 s** |
| Striping en 8 nodos leídos en paralelo | 2,5 GB ÷ 0,5 GB/s por nodo, los 8 a la vez (4 GB/s en total) | **5 s** |
| Mismo caso, cliente limitado a 10 GbE (1,25 GB/s) | 20 GB ÷ 1,25 GB/s | **16 s**: el límite pasa a ser la red del cliente, no los discos |

Beneficios:
- La **tasa de transferencia efectiva** se multiplica por el número de nodos, hasta el límite de la red del cliente.
- La carga se **reparte**: si varios radiólogos leen estudios distintos, sus peticiones caen en todos los nodos y no se forma un "punto caliente".
- El visor puede mostrar los primeros cortes mientras llegan los demás bloques.
- Los bloques grandes (MB) mantienen pequeña la tabla de ubicaciones del servicio de directorios del sistema de archivos.

**b. Tolerancia a fallos: replicación frente a paridad**

| Criterio | Replicación (mirroring, 3 copias) | Paridad distribuida N+M (ej. 8+2) |
|---|---|---|
| Espacio útil | **33 %** (1 PB útil requiere 3 PB) | **80 %** (1 PB útil requiere 1,25 PB) |
| Fallos tolerados | 2 nodos | 2 nodos |
| Reconstrucción al caer un nodo | **Barata**: copiar el bloque desde otra réplica | **Costosa**: leer 8 bloques y calcular para reconstruir 1 (8 veces más tráfico, más CPU) |
| Lectura con un nodo caído | Normal: se lee la otra copia | **Modo degradado**: se reconstruye al vuelo, más lento |
| Escrituras pequeñas | Simples | Costosas: cada cambio obliga a recalcular la paridad |

**Decisión para MedGrid: paridad distribuida 8+2 como esquema principal, con replicación solo donde se necesita velocidad.**

- Los estudios pesan de 2 a 50 GB y se acumulan durante años (retención legal de la historia clínica). Con replicación triple, el costo en discos se **triplicaría**. Con 8+2 se tolera la misma caída de dos nodos usando **2,4 veces menos disco**.
- **El punto débil de la paridad casi no afecta a MedGrid:** un estudio DICOM **no se modifica** después de adquirirlo (ver 2.3), así que no hay escrituras pequeñas que obliguen a recalcular la paridad. Se escribe una vez y se lee muchas veces.
- La paridad se **rota** entre todos los nodos, de modo que ningún disco concentra la paridad ni se vuelve punto único de fallo. Y se usan **dos** bloques de paridad para tolerar dos fallos, como se vio en clase.
- Se usa **replicación** (3 copias) para lo pequeño y crítico: la información del **servicio de directorios** del sistema de archivos, las **anotaciones** de los radiólogos y los **estudios recientes** (últimos días), que decenas de radiólogos leen a la vez y no deben entrar en modo degradado.

### 2.3 Coherencia de caché y semántica de concurrencia

**a. Semántica de uso concurrente**

Elección: **archivos inmutables** para la imagen, y **transacciones atómicas** para las anotaciones.

- La imagen DICOM adquirida **nunca se modifica**: es evidencia clínica y legal. Las anotaciones no se escriben dentro de la imagen, sino como **objetos nuevos y versionados** asociados al estudio.
- Cuando un radiólogo guarda, se crea una **nueva versión** de la capa de anotaciones con una **transacción atómica**: se registra completa o no se registra.

Consecuencias de la elección:
- **No hay actualizaciones perdidas:** si dos radiólogos anotan a la vez, quedan **dos versiones**, una de cada uno (con autor y hora). El visor las muestra como capas.
- **Trazabilidad completa:** se sabe quién anotó qué y cuándo, lo que es obligatorio en un contexto médico-legal.
- **La caché se vuelve trivial para la imagen:** un bloque inmutable que ya está en caché **siempre es válido**, así que no hay que verificarlo (ver b).
- **Costo:** se guardan más versiones (aunque las anotaciones pesan KB frente a GB de la imagen) y no se puede "editar en el sitio".

Por qué no las otras:
- **Semántica UNIX:** cada escritura debería verse al instante en todos los lectores. Con radiólogos en ciudades distintas, cada anotación tendría que viajar por la WAN y coordinarse con bloqueos. Es carísimo y lento con archivos de decenas de GB.
- **Semántica de sesión (write-on-close):** cada radiólogo trabaja en su copia, y al cerrar, **el último que guarda sobrescribe al otro**. Se perderían las anotaciones de un médico, lo que es inaceptable clínicamente.
- **Transacciones atómicas sobre todo el archivo:** serializarían a los dos radiólogos sobre un archivo de 15 a 50 GB. Por eso la transacción se aplica solo a la capa de anotaciones, que es pequeña.

**b. Política de coherencia de caché en los clientes**

En clase se vieron dos políticas. Con **escritura inmediata (write-through)**, al guardar se **actualizan** las copias en caché de todos los nodos que tienen el archivo. Con **escritura diferida (write-back)**, al guardar solo se **invalidan** esas copias, y cada nodo recarga cuando de verdad lo necesita.

| Dato | Política de escritura | Política de coherencia |
|---|---|---|
| **Bloques de la imagen** (inmutables) | No se escriben | Caché local en cada sede **sin validación**: un bloque inmutable nunca queda desactualizado |
| **Anotaciones** | **Escritura diferida (write-back)** | **Invalidación iniciada por el servidor (callbacks)** |

- **Al guardar**, la nueva versión de anotaciones se registra en el servidor con su transacción atómica (ver 2.3a), así que no se pierde trabajo clínico si después falla el equipo del radiólogo.
- **Escritura diferida en lugar de inmediata:** con escritura inmediata, cada anotación se enviaría a las cachés de todos los radiólogos que tienen el estudio abierto, aunque no la estén mirando. Con escritura diferida solo viaja un aviso pequeño de invalidación, y cada cliente recarga la capa de anotaciones cuando la necesita. Hay menos tráfico por la WAN.
- **Invalidación iniciada por el servidor (callbacks):** el servidor sabe qué clientes tienen abierto el estudio. Cuando se confirma una nueva versión, les **avisa** que su copia ya no es válida. El tráfico se genera **solo cuando hay cambios**.
- **Validación iniciada por el cliente**, descartada: obligaría a cada cliente a preguntar periódicamente "¿cambió?" a través de la WAN. Genera tráfico aunque nada cambie y deja una ventana en la que se ven datos viejos.
- **Si un cliente se desconecta** y pierde avisos, al reconectarse valida sus anotaciones antes de usarlas.

---

## 3. Servicio de Nombres y de Directorio

### 3.1 Servicio de nombres ("páginas blancas") frente a servicio de directorio ("páginas amarillas")

**a. Rol de cada servicio en MedGrid**

| | Servicio de nombres (páginas blancas) | Servicio de directorio (páginas amarillas) |
|---|---|---|
| Pregunta que responde | **¿Dónde está** este recurso cuyo nombre conozco? | **¿Qué recursos** cumplen estas características? |
| Entrada | Un **nombre exacto** (`billing.medgrid.local`) | Un **filtro de atributos** (especialidad, sede, disponibilidad) |
| Salida | Una dirección (IP:puerto) o pocas, si hay réplicas | **Cero, uno o muchos** objetos con sus atributos |
| Operación | `resolve` (y resolución inversa) | `search` con filtros |
| En MedGrid | DNS interno: ubicar servicios, el servicio de directorios del SFP, el broker MOM | Catálogo de médicos, impresoras, quirófanos y dispositivos (Carga 3) |

Son **complementarios**: el directorio dice **quién o qué** sirve, y el servicio de nombres dice **dónde está**. Ambos aportan **transparencia de ubicación y de migración**, porque los recursos pueden cambiar de servidor o de sede sin que los clientes cambien su forma de encontrarlos.

**b. Asignación de las solicitudes**

**Solicitud A → Servicio de nombres.**
- Se conoce el nombre exacto del recurso; solo falta su ubicación. Es una consulta de páginas blancas.
- **Entrada:** el nombre exacto `billing.medgrid.local`, sin errores, porque el servicio de nombres solo hace comparaciones exactas.
- **Salida:** la dirección IP y el puerto, por ejemplo `10.20.1.15:8443` (o varias IP si el servicio tiene réplicas), junto con su **TTL**.

**Solicitud B → Servicio de directorio.**
- No se conoce el nombre de ninguna impresora: se buscan **todas** las que cumplan varias características. Es una consulta de páginas amarillas.
- **Entrada:** un conjunto de atributos y filtros, por ejemplo:
  `clase = impresoraMedica` **y** `tecnologia = láser` **y** `ubicacion = "Piso 3 - Sede Central"` **y** `papel = térmico DICOM`
- **Salida:** una **lista de cero o más entradas**. Cada una trae su nombre distinguido (**DN**) y sus atributos (nombre de red, estado, cola de impresión). Con ese nombre, el cliente puede luego resolver la dirección de la impresora en el servicio de nombres.

### 3.2 Organización conceptual y modelo de datos

**a. Espacio de nombres jerárquico y distribuido**

```
medgrid.local
├── central.medgrid.local
│   ├── billing.central.medgrid.local
│   └── meta.pacs.central.medgrid.local
├── hospital-norte.medgrid.local
└── clinica-pereira.medgrid.local
    └── estacion-urg-03.clinica-pereira.medgrid.local
```

- **Previene duplicidades:** cada nivel tiene **una única autoridad** que crea los nombres de su rama. Dos sedes pueden tener un equipo llamado `estacion-urg-03`, porque su nombre completo es distinto (`…clinica-pereira…` frente a `…hospital-norte…`). Como en DNS, el nombre **completo** (la ruta desde la raíz) es único en toda la red.
- **Evita cuellos de botella:**
  - **Distribución:** cada sede administra su propia zona (su parte del espacio de nombres) en su propio servidor. Ningún servidor necesita conocer todos los nombres de la red.
  - **Resolución por niveles:** cada nivel descarta la mayoría de candidatos. Una consulta local se resuelve **dentro de la sede**, incluso si el enlace con la sede central falla.
  - **Replicación y caché:** cada zona tiene réplicas, y las respuestas de otras zonas se guardan en caché con su TTL. Las consultas repetidas no salen de la sede.
- Una tabla plana y centralizada con todos los nombres sería un **punto único de fallo** y un cuello de botella para miles de consultas.

**b. Búsqueda por atributos frente a clave exacta (Carga 3)**

En el directorio, cada recurso es una **entrada (objeto)** que pertenece a una **clase** definida por un **esquema**: qué atributos tiene y cuáles son obligatorios. Ejemplo:

```
DN:               nombre=María Ramírez, sede=hospital-norte, red=medgrid
clase:            medico
especialidad:     neurologia
subespecialidad:  pediatria
certTelemedicina: activa
disponible:       sí
sede:             hospital-norte
```

La consulta *"neurólogo pediatra disponible con certificación activa en telemedicina"* se expresa como un filtro que combina condiciones:

`clase = medico` **y** `especialidad = neurologia` **y** `subespecialidad = pediatria` **y** `disponible = sí` **y** `certTelemedicina = activa`

- Cada condición reduce el grupo de candidatos. El directorio responde en una sola operación (`search`) con **todos** los médicos que cumplen, sin saber de antemano cómo se llaman. Esto es **descubrimiento dinámico**: si mañana otro médico obtiene la certificación, aparece en la búsqueda sin cambiar nada en el cliente.
- **Un servicio de nombres es inadecuado:** solo compara la **clave exacta**. Para usarlo habría que saber de antemano el nombre del médico, que es justamente lo que no se sabe. No admite condiciones (`AND`, `OR`), ni búsquedas parciales, ni atributos como "disponible". La única alternativa sería recorrer uno por uno todos los nombres conocidos y consultar cada uno: miles de consultas en lugar de una.

### 3.3 Escalabilidad operativa, caché y políticas de TTL

**a. Por qué el directorio se optimiza para lectura y cómo ayuda la replicación**

- El catálogo recibe **miles de búsquedas por minuto** y muy pocas modificaciones (un perfil cambia rara vez). El directorio se diseña para ese patrón:
  - Está organizado para responder muy rápido **filtros por atributos** (especialidad, sede, disponibilidad), aunque eso haga más lentas las escrituras, que son raras.
  - Datos organizados para **leer**, no para transacciones complejas. Es lo contrario de una base de datos transaccional.
  - Se acepta **consistencia eventual**: que una réplica tarde unos segundos en ver un cambio poco frecuente es tolerable.
- **Replicación primario-secundario:**
  - Las **escrituras** (pocas) van a un nodo **primario**, que las propaga a las réplicas.
  - Las **lecturas** (muchas) se reparten entre **réplicas de solo lectura**, idealmente **una en cada nodo núcleo y en las clínicas grandes**. Escala horizontalmente: más réplicas, más capacidad de consulta.
  - Las réplicas reducen la latencia (se consulta la réplica de la propia sede) y aportan disponibilidad: si cae una réplica o el enlace WAN, la sede sigue consultando su copia local.
  - Como las escrituras son raras, **propagar cambios es barato**. Por eso replicar un directorio sale mucho más económico que replicar una base de datos con muchas escrituras.

**b. El dilema de la caché y el TTL**

La caché evita repetir consultas, pero una entrada en caché puede quedar **desactualizada** (*stale*) hasta que vence su TTL.

| Recurso | TTL recomendado | Si el TTL es muy largo | Si el TTL es muy corto |
|---|---|---|---|
| **Fijo:** IP de un servidor de base de datos, `billing.medgrid.local` | **Largo** (ej. 12 a 24 horas) | Si el servidor migra o falla y se cambia la IP, los clientes siguen llamando a la dirección vieja hasta que vence el TTL: el servicio parece caído | Consultas innecesarias que cargan el servicio de nombres y suman latencia a cada conexión, para un dato que casi nunca cambia |
| **Dinámico:** médico de guardia, disponibilidad de un quirófano | **Muy corto** (ej. 15 a 30 segundos) o sin caché, con **notificación de cambios** | **Riesgo clínico:** se llama o se alerta a un médico que ya terminó su turno, o se asigna un quirófano que ya está ocupado | Más consultas al directorio, pero el directorio está optimizado para lectura y replicado, así que lo soporta |

Política propuesta:
- **Separar atributos estáticos de dinámicos:** la ficha de un médico (nombre, especialidad, sede) usa un TTL largo, pero su **estado de guardia** usa un TTL corto o se consulta siempre al directorio.
- **Cambios planificados:** antes de migrar un servidor fijo, se **baja el TTL** con anticipación (por ejemplo, a 5 minutos), para que la caché se renueve rápido el día del cambio.
- **Fallo detectado:** si una dirección en caché no responde, el cliente descarta la entrada y vuelve a resolver el nombre sin esperar el TTL.
- **Recursos críticos dinámicos:** se combina el TTL corto con **invalidación iniciada por el servidor**: el directorio publica un evento en el MOM cuando cambia una guardia, y las cachés lo descartan.

---

## 4. Integración Holística de la Solución

### 4.1 Traza de flujo de una transacción compleja

*Caso:* un médico de urgencias en una clínica regional necesita encontrar al cardiólogo de guardia, recuperar la tomografía coronaria del paciente (15 GB) desde el almacenamiento central y enviarle una alerta crítica al especialista.

![Diagrama de secuencia](diagrama_secuencia_4_1.png)

| Paso | De → A | Componente | Mecanismo | Operación y datos |
|---|---|---|---|---|
| 1 | App del médico → DNS de la clínica | **Servicio de nombres** | Consulta DNS | `resolve("catalogo.medgrid.local")` → IP:puerto. Respuesta en caché con TTL largo, porque es infraestructura fija |
| 2 | App → API del catálogo | Comunicación | **REST** síncrono | `GET /especialistas?especialidad=cardiologia&guardia=activa` (JSON) |
| 3 | API del catálogo → réplica del directorio en la sede | **Servicio de directorio** | Búsqueda por atributos | `search(clase = medico y especialidad = cardiologia y guardia = activo)` → DN del Dr. X, sede y tópico de alertas. **Sin caché o TTL ≤ 30 s**, porque la guardia es dinámica |
| 4 | API → App | Comunicación | Respuesta REST | `200 OK` con los datos del especialista |
| 5 | App → DNS | **Servicio de nombres** | Consulta DNS | `resolve("pacs.central.medgrid.local")` → IP:puerto del servicio de directorios del SFP |
| 6 | Cliente SFP → servicio de directorios del SFP | **SFP** (control) | **RPC** | `open("/pacs/2026/11/pac-48213/ct-coronaria.dcm", lectura)` → permisos y **layout**: tamaño de bloque de 4 MB, lista de 8 nodos de almacenamiento y bloques de paridad 8+2 |
| 7 | Cliente SFP → 8 nodos de almacenamiento | **SFP** (datos) | **Sockets TCP** en paralelo | `read(bloque, desplazamiento, 4 MB)` sobre los 8 nodos **a la vez**: ~1,9 GB por nodo. El estudio es inmutable, así que se guarda en la caché de la clínica sin validación. Si un nodo falla, se reconstruye con la paridad (modo degradado) |
| 8 | App → DNS | **Servicio de nombres** | Consulta DNS | `resolve("mq.medgrid.local")` → IP del broker (en caché, TTL largo) |
| 9 | App → broker MOM | Comunicación | **MOM** asíncrono, publicador-suscriptor | `publish("alertas.cardiologia.<DN del Dr. X>", {paciente, estudio, prioridad: CRÍTICA})` en Protobuf. El broker confirma la recepción y la app **no se bloquea** esperando al especialista |
| 10 | Broker → dispositivo del especialista | Comunicación | **MOM** con cola persistente | Entrega con confirmación (*ack*). Si el especialista está desconectado, el mensaje **queda en la cola**. Si no confirma en N minutos, se escala al siguiente cardiólogo de guardia, repitiendo el paso 3 |
| 11 | App del especialista → SFP | **SFP** | RPC + sockets | El especialista abre el **mismo estudio por su nombre** (pasos 6 y 7). Como es inmutable, lee bloques ya cacheados en el nodo núcleo más cercano |

Cómo encajan los componentes sin contradicciones:
- **Directorio → nombres:** el directorio responde **quién** atiende (búsqueda por atributos) y el servicio de nombres responde **dónde** están los servicios (resolución exacta). Cada uno con el TTL adecuado: corto para la guardia, largo para la infraestructura.
- **Comunicación según la carga:** REST para la consulta que necesita respuesta inmediata, RPC para el control del sistema de archivos, sockets para mover los 15 GB y MOM para la alerta, que no puede perderse y no debe bloquear al médico.
- **Almacenamiento:** los 15 GB nunca pasan por un servidor único. El servicio de directorios del sistema de archivos solo entrega el mapa de bloques, los datos fluyen en paralelo desde 8 nodos, y la paridad 8+2 protege el estudio si un nodo cae durante la urgencia.
