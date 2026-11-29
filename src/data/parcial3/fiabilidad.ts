export const faultDuration = [
  ['**Transitorio**', 'Falla una vez y luego funciona bien', 'Un paquete perdido por interferencia'],
  ['**Intermitente**', 'Aparece y desaparece', 'Un cable flojo, una memoria que a veces corrompe'],
  ['**Permanente**', 'Ya no se recupera', 'Un disco quemado'],
];

export const faultBehavior = [
  ['**Parada**', 'Se detiene y **no interfiere** con el resto', 'Procesador apagado; disco que no lee ni escribe'],
  ['**Omisión**', 'No responde a **parte** de su cometido', 'Canal que pierde envíos o recepciones; datos inaccesibles'],
  ['**Temporización**', 'Responde, pero **demasiado tarde**', 'Red congestionada; servidor sobrecargado'],
  ['**Respuesta**', 'Responde **mal**', 'Reloj que se adelanta o se atrasa'],
  ['**Bizantino**', 'Comportamiento **arbitrario**, incluso malicioso', 'Procesador comprometido; disco con datos corruptos'],
];

export const replicationCompare = [
  ['Quién recibe la petición', 'Solo el **primario**', '**Todos** (multicast del front-end)'],
  ['Quién ejecuta', 'El primario, y notifica las actualizaciones', 'Cada réplica ejecuta lo mismo'],
  ['Fase de acuerdo', 'Sí: el primario avisa a los secundarios', 'No hace falta: el multicast fiable y ordenado ya lo garantiza'],
  ['Fallos que tolera', 'N servidores sobreviven a **N − 1** caídas', '**2N + 1** réplicas toleran **N bizantinos**'],
  ['Bizantinos', '**No** (si miente el primario, miente el servicio)', '**Sí**, por votación'],
  ['Requisito', 'Vale para servicios no deterministas', 'Servicio **determinista** y multicast fiable y ordenado'],
  ['Ejemplo', 'NIS de Sun', 'Esquemas de votación con quórum'],
];

export const threats = [
  ['**Interrupción**', 'Disponibilidad', 'Destruir un disco, borrar el gestor de ficheros'],
  ['**Intercepción**', 'Confidencialidad', 'Escuchar el canal, copiar programas'],
  ['**Modificación**', 'Integridad', 'Alterar un programa o el contenido de un mensaje'],
  ['**Fabricación**', 'Autenticación', 'Insertar registros en un fichero o mensajes en la red'],
];

export const lineAttacks = [
  ['**Pasivos**', 'Solo escuchan', 'Leer el contenido de los mensajes; **análisis de tráfico** (aunque vaya cifrado)'],
  ['**Activos**', 'Modifican o crean flujos', '**Enmascaramiento** (hacerse pasar por otro), **reenvío** (repetir un mensaje capturado), **modificación**, **denegación de servicio**'],
];

export const malware = [
  ['**Caballo de Troya**', 'Programa que hace cosas no autorizadas escondido en uno útil', 'Login modificado que guarda contraseñas'],
  ['**Puerta trasera**', 'Agujero de seguridad creado a propósito en un programa privilegiado', 'Compilador parcheado que añade código'],
  ['**Virus**', 'Se reproduce **infectando ejecutables**, sin que el usuario lo sepa', '—'],
  ['**Gusano**', 'Se **reenvía a sí mismo**; no daña datos pero consume recursos', '—'],
  ['**Denegación de servicio**', 'Bombardeo masivo de peticiones, a menudo con identidades falsas (**spoofing**)', '—'],
  ['**Phishing**', 'Copia de una página web para que el usuario crea que es la original', '—'],
];

/** Diapositiva 20: problemas de seguridad en instalaciones informáticas. */
export const securityProblems = [
  ['**Hardware**', 'Robado, copiado, pinchado', 'Falsificado', 'Destruido, sobrecargado, fallido'],
  ['**Software**', 'Robado, copiado, pirateado', 'Caballo de Troya, modificado, falsificado', 'Borrado, mal instalado, caducado'],
  ['**Datos**', 'Descubiertos, espiados, inferidos', 'Dañados (error de HW, de SW o del usuario)', 'Borrados, mal instalados, destruidos'],
];

export const crypto = [
  ['Claves', 'K_C = K_D: **la misma** en ambos lados', 'K_C ≠ K_D: **pública** para cifrar, **secreta** para descifrar'],
  ['Problema', 'Cómo **distribuir** la clave de forma segura', 'K_D no se puede deducir de K_C, pero es **más lenta**'],
  ['Ejemplo', '**DES**', '**RSA**'],
];

export const fiabTricks: [string, string][] = [
  ['"responde demasiado tarde"', 'temporización'],
  ['"comportamiento arbitrario o malicioso"', 'bizantino'],
  ['"sobrevive a N − 1"', 'copia primaria'],
  ['"2N + 1"', 'copias simétricas'],
  ['"escuchar el canal"', 'intercepción → confidencialidad'],
  ['"se reenvía a sí mismo"', 'gusano'],
  ['"misma clave"', 'clave secreta (DES)'],
  ['"TGT"', 'Kerberos: AS → TGS'],
];
