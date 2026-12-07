const pcHelp = [
    // Activación de Microsoft Office
{
  console: "Tutoriales",
  name: "Activación de Microsoft Office",
  image: "img/Help/office-activation.png",

  description:
    "Guía informativa sobre los métodos de activación de Microsoft Office y los distintos tipos de licencia disponibles.",

  website: "https://support.microsoft.com/office",

  downloads: [],

  guide: {
    function:
      "Explica cómo activar Microsoft Office utilizando una licencia válida asociada a una cuenta Microsoft o una clave de producto.",

    compatibility: {
      Windows: "✅ Compatible",
      Office: "✅ Compatible",
      Internet: "✅ Recomendado",
    },

    requirements: [
      "Microsoft Office instalado",
      "Licencia válida",
      "Cuenta Microsoft (según la edición)",
    ],

    installation: [
      "Instalar Microsoft Office.",
      "Iniciar sesión con la cuenta Microsoft asociada a la licencia.",
      "Introducir la clave del producto si es requerida.",
      "Completar el proceso de activación.",
    ],

    usage:
      "Una vez activado, Office permitirá utilizar Word, Excel, PowerPoint y otras aplicaciones con todas sus funciones disponibles.",

    notes:
      "Las opciones de activación disponibles dependen de la edición de Office y del tipo de licencia adquirida.",

    author: "Microsoft",

    details: [
      {
        title: "Aplicaciones incluidas",
        description: "Programas más comunes del paquete Office.",
        items: [
          "Word",
          "Excel",
          "PowerPoint",
          "Outlook",
        ],
      },

      {
        title: "Tipos de licencia",
        description: "Opciones disponibles.",
        items: [
          "Microsoft 365",
          "Licencia perpetua",
          "Licencia empresarial",
          "Licencia educativa",
        ],
      },

      {
        title: "Activación",
        description: "Métodos habituales.",
        items: [
          "Cuenta Microsoft",
          "Clave de producto",
          "Licencia empresarial",
          "Servicios de activación corporativa",
        ],
      },

      {
        title: "Requisitos",
        description: "Elementos necesarios para la activación.",
        items: [
          "Conexión a Internet",
          "Cuenta Microsoft",
          "Clave válida",
          "Office instalado",
        ],
      },

      {
        title: "Compatibilidad",
        description: "Sistemas compatibles.",
        items: [
          "Windows 10",
          "Windows 11",
          "Microsoft 365",
          "Office 2019 y posteriores",
        ],
      },
    ],
  },
},
// Activación de Windows
{
  console: "Tutoriales",
  name: "Activación de Windows",
  image: "img/Help/windows-activation.webp",

  description:
    "Guía informativa sobre la activación de Windows, los tipos de licencia disponibles y cómo comprobar el estado de activación del sistema.",

  website: "https://support.microsoft.com/windows",

  downloads: [],

  guide: {
    function:
      "Explica los conceptos básicos de la activación de Windows y los diferentes tipos de licencias disponibles.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
      Internet: "✅ Recomendado",
    },

    requirements: [
      "Windows instalado",
      "Licencia válida",
      "Cuenta Microsoft (opcional según versión)",
    ],

    installation: [
      "Instalar Windows.",
      "Completar la configuración inicial.",
      "Introducir una clave de producto válida si es requerida.",
      "Comprobar el estado de activación desde la configuración del sistema.",
    ],

    usage:
      "Permite verificar la edición instalada de Windows y conocer el estado actual de activación del sistema.",

    notes:
      "El método de activación depende de la edición de Windows y del tipo de licencia adquirida.",

    author: "Microsoft",

    details: [
      {
        title: "Metodo por CMD",
        description: "Lo único que tienes que hacer es ejecutar la consola CMD.",
        items: [
          "Buscamos en Inicio CMD, y lo Ejecutamos como Administrador",
          "Si no savemos que Sistema de windows tenemos instado ejecutamos el Siguiente comando:",
          "<code>systeminfo</code> y Buscamos <b>Nombre del sistema operativo:</b> y continuamos",
          "Ingresamos los sigientes comandos:",
          "<code>slmgr /ipk XXXXX-XXXXX-XXXXX-XXXXX-XXXXX</code> (Reemplazamos las X por la clave de producto)",
          "<code>slmgr /skms kms8.msguides.com</code> Si no funciona <code>slmgr /skms kms.digiboy.ir</code>",
          "<code>slmgr /ato</code> y esperamos unos segundos",
          "Ve a Configuración (Windows + i) - Actualizacion y seguridad - Activación.",
          "Aquí verás la edición de Windows y el estado de activación.",
        ],
      },
      {
        title: "Versiones compatibles",
        description: "Ediciones habituales.",
        items: [
          "Windows 10 Home",
          "Windows 10 Pro",
          "Windows 11 Home",
          "Windows 11 Pro",
        ],
      },

      {
        title: "Tipos de licencia",
        description: "Licencias disponibles.",
        items: [
          "Retail",
          "OEM",
          "Licencia Digital",
          "Licencia Empresarial",
        ],
      },

      {
        title: "Comprobación",
        description: "Verificar el estado del sistema.",
        items: [
          "Abrir Configuración.",
          "Entrar en Sistema.",
          "Seleccionar Activación.",
          "Consultar el estado actual.",
        ],
      },

      {
        title: "Ventajas",
        description: "Beneficios de una licencia activa.",
        items: [
          "Actualizaciones completas.",
          "Personalización del sistema.",
          "Acceso a funciones completas.",
          "Mayor estabilidad y soporte.",
        ],
      },

      {
        title: "Compatibilidad",
        description: "Sistemas soportados.",
        items: [
          "Windows 10",
          "Windows 11",
          "Equipos domésticos",
          "Equipos empresariales",
        ],
      },

      {
        title: "Información útil",
        description: "Aspectos importantes.",
        items: [
          "La licencia puede vincularse a una cuenta Microsoft.",
          "Algunas licencias están asociadas al hardware.",
          "Las licencias OEM suelen quedarse ligadas al equipo original.",
          "Las licencias Retail pueden transferirse según las condiciones de Microsoft.",
        ],
      },

      {
        title: "Configuración",
        description: "Opciones relacionadas.",
        items: [
          "Estado de activación.",
          "Cambiar clave de producto.",
          "Solucionador de problemas.",
          "Vincular cuenta Microsoft.",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "Windows puede funcionar sin activar con algunas limitaciones.",
          "Las funciones disponibles dependen de la edición instalada.",
          "Es recomendable mantener el sistema actualizado.",
          "La activación ayuda a verificar la autenticidad del software.",
        ],
      },
    ],
  },
},
// Atajos de Teclado para Windows
{
  console: "Tutoriales",
  name: "Atajos de Teclado para Windows",
  image: "img/Help/windows-shortcuts.png",

  description:
    "Guía con los atajos de teclado, gestos táctiles y accesos rápidos más utilizados en Windows para mejorar la productividad y agilizar las tareas diarias.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Permite aprender y consultar los principales atajos de Windows para gestionar ventanas, archivos, escritorios virtuales y herramientas del sistema.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
    },

    requirements: [
      "Windows 10 o superior",
      "Teclado",
    ],

    installation: [
      "No requiere instalación.",
      "Los atajos están disponibles de forma integrada en Windows.",
    ],

    usage:
      "Utilizar las combinaciones de teclas para acceder rápidamente a funciones del sistema, gestionar ventanas y mejorar la productividad.",

    notes:
      "Algunos atajos pueden variar dependiendo de la versión de Windows y la configuración del equipo.",

    author: "Microsoft",

    details: [
      {
        title: "Ventanas y Escritorio",
        description: "Gestión rápida de ventanas.",
        items: [
          "Windows + D → Mostrar escritorio",
          "Windows + E → Explorador de archivos",
          "Windows + L → Bloquear sesión",
          "Alt + Tab → Cambiar entre ventanas",
        ],
      },

      {
        title: "Escritorios Virtuales",
        description: "Trabajar con varios escritorios.",
        items: [
          "Windows + Ctrl + D → Nuevo escritorio",
          "Windows + Ctrl + ← → Escritorio anterior",
          "Windows + Ctrl + → → Escritorio siguiente",
          "Windows + Ctrl + F4 → Cerrar escritorio",
        ],
      },

      {
        title: "Capturas y Grabación",
        description: "Herramientas multimedia.",
        items: [
          "Windows + Shift + S → Captura de pantalla",
          "Windows + Impr Pant → Guardar captura",
          "Windows + G → Barra de juegos",
          "Windows + Alt + R → Iniciar o detener grabación",
        ],
      },

      {
        title: "Sistema",
        description: "Accesos rápidos al sistema.",
        items: [
          "Windows + I → Configuración",
          "Windows + R → Ejecutar",
          "Ctrl + Shift + Esc → Administrador de tareas",
          "Windows + X → Menú avanzado",
        ],
      },

      {
        title: "Explorador de Archivos",
        description: "Navegación y gestión de archivos.",
        items: [
          "Ctrl + N → Nueva ventana",
          "Ctrl + W → Cerrar ventana",
          "Alt + Enter → Propiedades",
          "F11 → Pantalla completa",
        ],
      },

      {
        title: "Edición de Texto",
        description: "Acciones comunes.",
        items: [
          "Ctrl + C → Copiar",
          "Ctrl + V → Pegar",
          "Ctrl + X → Cortar",
          "Ctrl + A → Seleccionar todo",
        ],
      },

      {
        title: "Touchpad",
        description: "Gestos compatibles.",
        items: [
          "Dos dedos → Click derecho",
          "Tres dedos arriba → Vista de tareas",
          "Tres dedos abajo → Mostrar escritorio",
          "Pellizco → Zoom",
        ],
      },

      {
        title: "Productividad",
        description: "Atajos recomendados para uso diario.",
        items: [
          "Windows + Q → Buscar",
          "Windows + A → Centro de notificaciones",
          "Windows + P → Cambiar pantalla",
          "Windows + H → Dictado por voz",
        ],
      },
    ],
  },
},
// Cable de Red RJ45
{
  console: "Tutoriales",
  name: "Cable de Red RJ45",
  image: "img/Help/rj45-cable.jpg",

  description:
    "Guía sobre los estándares de cableado RJ45, diferencias entre T568A y T568B, y cómo identificar cables directos y cruzados.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Explica los estándares de cableado Ethernet RJ45 y los tipos de cables utilizados en redes locales.",

    compatibility: {
      Ethernet: "✅ Compatible",
      RedesLAN: "✅ Compatible",
      RJ45: "✅ Compatible",
    },

    requirements: [
      "Cable de red UTP",
      "Conectores RJ45",
      "Crimpadora",
      "Dispositivos de red",
    ],

    installation: [
      "Preparar el cable de red.",
      "Ordenar los conductores según el estándar elegido.",
      "Insertar los cables en el conector RJ45.",
      "Crimpar el conector.",
      "Verificar la conexión.",
    ],

    usage:
      "Permite crear y verificar cables de red para conexiones entre ordenadores, routers, switches y otros dispositivos de red.",

    notes:
      "Actualmente la mayoría de las instalaciones utilizan cable directo. Algunos equipos modernos pueden detectar automáticamente el tipo de conexión.",

    details: [
      {
        title: "Estándares RJ45",
        description: "Esquemas de cableado Ethernet.",
        items: [
          "T568A",
          "T568B",
          "Uso doméstico",
          "Uso empresarial",
        ],
      },

      {
        title: "T568A vs T568B",
        description: "Diferencias principales.",
        items: [
          "Cambian los pares verde y naranja.",
          "Ambos son estándares válidos.",
          "Permiten conexiones Ethernet.",
          "La elección depende de la instalación.",
        ],
      },

      {
        title: "Cable Directo",
        description: "Conexión habitual.",
        items: [
          "T568A - T568A",
          "T568B - T568B",
          "PC a Router",
          "PC a Switch",
        ],
      },

      {
        title: "Cable Cruzado",
        description: "Conexión entre equipos similares.",
        items: [
          "T568A - T568B",
          "Cruza transmisión y recepción.",
          "PC a PC",
          "Switch a Switch",
        ],
      },

      {
        title: "Herramientas",
        description: "Elementos necesarios.",
        items: [
          "Crimpadora RJ45",
          "Tester de red",
          "Cable UTP",
          "Conectores RJ45",
        ],
      },

      {
        title: "Usos Comunes",
        description: "Aplicaciones habituales.",
        items: [
          "Redes domésticas",
          "Oficinas",
          "Servidores",
          "Equipos de red",
        ],
      },

      {
        title: "Identificación",
        description: "Cómo reconocer cada tipo.",
        items: [
          "Mismo orden en ambos extremos = Directo",
          "Orden diferente = Cruzado",
          "Verificar colores",
          "Comprobar con tester",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "T568A y T568B son estándares oficiales.",
          "Los pares naranja y verde son los principales en redes 10/100.",
          "Los cables cruzados son menos comunes actualmente.",
          "La mayoría de equipos modernos admiten Auto-MDI/MDIX.",
        ],
      },
    ],
  },
},
// Comandos de Ubuntu
{
  console: "Tutoriales",
  name: "Comandos de Ubuntu",
  image: "img/Help/comandos-ubuntu.jpg",

  description:
    "Guía rápida con comandos básicos de Ubuntu para actualizar el sistema, instalar paquetes, utilizar la terminal y gestionar archivos.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Permite consultar comandos esenciales de Ubuntu para tareas de administración, instalación de software y uso diario de la terminal.",

    compatibility: {
      Ubuntu: "✅ Compatible",
      Linux: "✅ Compatible",
      Terminal: "✅ Requerido",
    },

    requirements: [
      "Ubuntu",
      "Acceso a Terminal",
      "Permisos de administrador para algunas operaciones",
    ],

    installation: [
      "No requiere instalación.",
      "Los comandos están disponibles en la terminal del sistema.",
    ],

    usage:
      "Abrir la terminal de Ubuntu y ejecutar los comandos según la tarea que se necesite realizar.",

    notes:
      "Algunos comandos requieren privilegios de administrador utilizando sudo.",

    author: "Comunidad Linux",

    details: [
      {
        title: "Actualización del Sistema",
        description: "Comandos para actualizar Ubuntu.",
        items: [
          "sudo apt update",
          "sudo apt upgrade",
          "sudo apt update && sudo apt upgrade",
          "sudo apt -f install",
        ],
      },

      {
        title: "Gestión de Paquetes",
        description: "Instalación de paquetes.",
        items: [
          "Instalar paquetes .deb",
          "Resolver dependencias",
          "Actualizar repositorios",
          "Actualizar aplicaciones",
        ],
      },

      {
        title: "Archivos .RUN",
        description: "Ejecución de instaladores.",
        items: [
          "chmod para permisos",
          "Ejecutar archivos .run",
          "Uso desde terminal",
          "Instalación manual",
        ],
      },

      {
        title: "Scripts SH",
        description: "Ejecución de scripts.",
        items: [
          "sh archivo.sh",
          "bash archivo.sh",
          "Permisos de ejecución",
          "Automatización",
        ],
      },

      {
        title: "Comandos Básicos",
        description: "Terminal de Ubuntu.",
        items: [
          "ls -la",
          "cd",
          "clear",
          "sudo",
        ],
      },

      {
        title: "Idiomas",
        description: "Configuración del sistema.",
        items: [
          "Soporte de idiomas",
          "Instalar traducciones",
          "Aplicar al sistema",
          "Configuración regional",
        ],
      },

      {
        title: "Terminal",
        description: "Uso diario.",
        items: [
          "Navegar carpetas",
          "Gestionar archivos",
          "Instalar programas",
          "Administrar el sistema",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "Los comandos distinguen mayúsculas y minúsculas.",
          "Utilizar sudo solo cuando sea necesario.",
          "Es recomendable actualizar los repositorios antes de instalar software.",
          "Algunos comandos pueden variar entre distribuciones Linux.",
        ],
      },
    ],
  },
},
// Comandos de Windows
{
  console: "Tutoriales",
  name: "Comandos de Windows",
  image: "img/Help/comandos-windows.webp",

  description:
    "Guía de referencia con comandos de Windows para acceder rápidamente a herramientas del sistema, administración, red, almacenamiento y configuración.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Permite acceder rápidamente a utilidades, configuraciones y herramientas administrativas mediante el cuadro Ejecutar de Windows.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
      Ejecutar: "✅ Windows + R",
    },

    requirements: [
      "Windows",
      "Acceso al cuadro Ejecutar",
    ],

    installation: [
      "No requiere instalación.",
      "Presionar Windows + R para abrir Ejecutar.",
      "Escribir el comando deseado.",
      "Pulsar Enter.",
    ],

    usage:
      "Introduce el comando en la ventana Ejecutar para acceder directamente a herramientas del sistema y opciones avanzadas.",

    notes:
      "Algunas utilidades requieren permisos de administrador para funcionar correctamente.",

    author: "Microsoft",

    details: [
      {
        title: "Información del Sistema",
        description: "Consultar información del equipo.",
        items: [
          "MSINFO32",
          "WINVER",
          "DXDIAG",
          "PERFMON",
        ],
      },

      {
        title: "Administración",
        description: "Herramientas administrativas.",
        items: [
          "TASKMGR",
          "SERVICES.MSC",
          "REGEDIT",
          "EVENTVWR",
        ],
      },

      {
        title: "Red",
        description: "Configuración y diagnóstico.",
        items: [
          "IPCONFIG",
          "NCPA.CPL",
          "FIREWALL.CPL",
          "WF.MSC",
        ],
      },

      {
        title: "Discos y Almacenamiento",
        description: "Gestión de unidades.",
        items: [
          "DISKPART",
          "CHKDSK",
          "SFC",
          "CLEANMGR",
        ],
      },

      {
        title: "Configuración",
        description: "Acceso directo a opciones del sistema.",
        items: [
          "MSCONFIG",
          "SYSDM.CPL",
          "NETPLWIZ",
          "CONTROL",
        ],
      },

      {
        title: "Aplicaciones Integradas",
        description: "Herramientas incluidas en Windows.",
        items: [
          "CALC",
          "NOTEPAD",
          "MSPAINT",
          "SNIPPINGTOOL",
        ],
      },

      {
        title: "Acceso Remoto",
        description: "Conexiones y asistencia.",
        items: [
          "MSTSC",
          "MSRA",
          "FSQUIRT",
          "MOBSYNC",
        ],
      },

      {
        title: "Comandos Destacados",
        description: "Los más utilizados.",
        items: [
          "CMD",
          "REGEDIT",
          "TASKMGR",
          "MSCONFIG",
          "DXDIAG",
          "IPCONFIG",
          "CHKDSK",
          "SFC",
        ],
      },
    ],
  },
},
// Instalación de Microsoft Office
{
  console: "Tutoriales",
  name: "Instalación de Microsoft Office",
  image: "img/Help/instalacion-office.jpg",

  description:
    "Guía paso a paso para instalar Microsoft Office en Windows, incluyendo la preparación del sistema y la selección de aplicaciones.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Explica cómo realizar una instalación limpia de Microsoft Office en un equipo con Windows.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
      Office2019: "✅ Compatible",
      Office2021: "✅ Compatible",
    },

    requirements: [
      "Windows",
      "Conexión a Internet",
      "Instalador de Office",
      "Espacio libre en disco",
    ],

    installation: [
      "Desinstalar versiones anteriores de Office.",
      "Descargar el instalador correspondiente.",
      "Ejecutar el instalador como administrador.",
      "Seleccionar las aplicaciones deseadas.",
      "Esperar la descarga e instalación.",
      "Completar la configuración inicial.",
    ],

    usage:
      "Una vez instalado, las aplicaciones de Office estarán disponibles desde el menú Inicio de Windows.",

    notes:
      "Se recomienda realizar una instalación limpia para evitar conflictos con versiones anteriores.",

    author: "Microsoft",

    details: [
      {
        title: "Preparación",
        description: "Antes de instalar.",
        items: [
          "Desinstalar Office antiguo.",
          "Verificar espacio libre.",
          "Comprobar conexión a Internet.",
          "Descargar el instalador correcto.",
        ],
      },

      {
        title: "Office 2021",
        description: "Proceso de instalación.",
        items: [
          "Ejecutar Setup32 o Setup64.",
          "Seleccionar arquitectura adecuada.",
          "Iniciar la instalación.",
          "Esperar la descarga automática.",
        ],
      },

      {
        title: "Office 2019",
        description: "Proceso de instalación.",
        items: [
          "Ejecutar el instalador.",
          "Seleccionar aplicaciones.",
          "Iniciar instalación.",
          "Esperar a que finalice.",
        ],
      },

      {
        title: "Aplicaciones Incluidas",
        description: "Programas más habituales.",
        items: [
          "Word",
          "Excel",
          "PowerPoint",
          "Outlook",
        ],
      },

      {
        title: "Requisitos",
        description: "Elementos necesarios.",
        items: [
          "Sistema Windows compatible.",
          "Conexión a Internet.",
          "Permisos de administrador.",
          "Espacio libre suficiente.",
        ],
      },

      {
        title: "Verificación",
        description: "Comprobar que todo está correcto.",
        items: [
          "Abrir Word.",
          "Abrir Excel.",
          "Comprobar acceso al menú Inicio.",
          "Verificar actualizaciones.",
        ],
      },

      {
        title: "Problemas Comunes",
        description: "Situaciones habituales.",
        items: [
          "Versión anterior instalada.",
          "Falta de espacio en disco.",
          "Problemas de conexión.",
          "Permisos insuficientes.",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "La instalación puede tardar varios minutos.",
          "La velocidad depende de la conexión a Internet.",
          "Es recomendable reiniciar tras la instalación.",
          "Mantener Office actualizado mejora la estabilidad.",
        ],
      },
    ],
  },
},
// Respaldo de Drivers de Windows
{
  console: "Tutoriales",
  name: "Respaldo de Drivers de Windows",
  image: "img/Help/backup-drivers-windows.jpg",

  description:
    "Guía para crear una copia de seguridad de los controladores instalados en Windows mediante PowerShell, útil antes de formatear o reinstalar el sistema.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Permite exportar y respaldar los controladores instalados actualmente en Windows para restaurarlos posteriormente si es necesario.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
      PowerShell: "✅ Requerido",
    },

    requirements: [
      "Windows",
      "PowerShell",
      "Permisos de administrador",
      "Espacio libre en disco",
    ],

    installation: [
      "No requiere instalación.",
      "Abrir Windows PowerShell como administrador.",
      "Ejecutar el comando de exportación.",
      "Esperar la finalización del proceso.",
    ],

    usage:
      "Crear una copia de seguridad de todos los controladores instalados antes de formatear o realizar cambios importantes en el sistema.",

    notes:
      "La carpeta de destino puede modificarse según las necesidades del usuario.",

    author: "Microsoft",

    details: [
      {
        title: "Comando Principal",
        description: "Comando utilizado para exportar drivers.",
        items: [
          "Buscamos en el menú de inicio <code>Windows PowerShell</code> y lo ejecutamos como administrador.",
          "Y colocamos el siguiente comando <code>Export-WindowsDriver -Online -Destination C:\\BackupDrivers</code> y presionamos <code>Enter</code>.",
          "Donde <b>C:\\BackupDrivers</b> es donde se van a copiar nuestros drivers se puede cambiar por cualquier otra ubicación",
          "Uso desde PowerShell",
          "Este proceso toma su tiempo solo dejarlo abierto hasta que termine.",
          "Y listo dentro de la carpeta que le asignamos se encuentra nuestro drivers.",
        ],
      },

      {
        title: "Ventajas",
        description: "Beneficios del respaldo.",
        items: [
          "Reinstalación más rápida.",
          "Conservar drivers difíciles de encontrar.",
          "Evitar descargas adicionales.",
          "Respaldo completo del sistema.",
        ],
      },

      {
        title: "Antes de Formatear",
        description: "Uso recomendado.",
        items: [
          "Guardar controladores actuales.",
          "Crear carpeta de respaldo.",
          "Verificar espacio disponible.",
          "Respaldar en unidad externa.",
        ],
      },

      {
        title: "Ubicación de Respaldo",
        description: "Dónde guardar los drivers.",
        items: [
          "Disco secundario.",
          "Disco externo.",
          "Pendrive USB.",
          "Carpeta personalizada.",
        ],
      },

      {
        title: "Restauración",
        description: "Uso posterior del respaldo.",
        items: [
          "Instalar drivers manualmente.",
          "Usar Administrador de dispositivos.",
          "Actualizar controladores.",
          "Seleccionar carpeta exportada.",
        ],
      },

      {
        title: "Compatibilidad",
        description: "Sistemas compatibles.",
        items: [
          "Windows 10",
          "Windows 11",
          "PowerShell",
          "Equipos de escritorio y portátiles",
        ],
      },

      {
        title: "Casos de Uso",
        description: "Situaciones habituales.",
        items: [
          "Formateo del equipo.",
          "Cambio de disco duro.",
          "Migración de sistema.",
          "Respaldo preventivo.",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "El proceso puede tardar varios minutos.",
          "La duración depende de la cantidad de dispositivos instalados.",
          "Se recomienda ejecutar PowerShell como administrador.",
          "Es aconsejable conservar una copia externa del respaldo.",
        ],
      },
    ],
  },
},
// Cifrar un Disco Duro con BitLocker
{
  console: "Tutoriales",
  name: "Cifrar un Disco Duro con BitLocker",
  image: "img/Help/bitlocker.jpg",

  description:
    "Guía para proteger discos y unidades mediante BitLocker, incluyendo comprobación de compatibilidad, configuración sin TPM y cifrado de unidades.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Permite cifrar discos duros y unidades de almacenamiento utilizando BitLocker para proteger los datos frente al acceso no autorizado.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
      BitLocker: "✅ Requerido",
    },

    requirements: [
      "Windows compatible con BitLocker",
      "Unidad de almacenamiento",
      "Permisos de administrador",
    ],

    installation: [
      "Verificar que la opción BitLocker esté disponible.",
      "Configurar BitLocker sin TPM si es necesario.",
      "Elegir método de desbloqueo.",
      "Guardar la clave de recuperación.",
      "Iniciar el cifrado.",
    ],

    usage:
      "Protege discos y unidades mediante cifrado para evitar el acceso no autorizado a la información almacenada.",

    notes:
      "La clave de recuperación debe guardarse en un lugar seguro para evitar la pérdida de acceso a los datos.",

    author: "Microsoft",

    details: [
      {
        title: "Comprobar Compatibilidad",
        description: "Verificar si BitLocker está disponible.",
        items: [
          "Abrir el Explorador de archivos.",
          "Clic derecho sobre una unidad.",
          "Buscar la opción 'Activar BitLocker'.",
          "Si no aparece, la edición de Windows podría no ser compatible.",
        ],
      },

      {
        title: "BitLocker sin TPM",
        description: "Configuración alternativa.",
        items: [
          "Abrir Ejecutar (WIN + R).",
          "Ejecutar gpedit.msc.",
          "Ir a BitLocker Drive Encryption.",
          "Activar 'Require Additional Authentication at startup'.",
        ],
      },

      {
        title: "Comando Importante",
        description: "Acceso al Editor de Directivas.",
        items: [
          "WIN + R",
          "gpedit.msc",
          "Aceptar",
          "Modificar directivas de BitLocker",
        ],
      },

      {
        title: "Métodos de Desbloqueo",
        description: "Opciones disponibles.",
        items: [
          "Contraseña",
          "Tarjeta inteligente",
          "Clave de recuperación",
          "Métodos adicionales de autenticación",
        ],
      },

      {
        title: "Clave de Recuperación",
        description: "Respaldo obligatorio.",
        items: [
          "Cuenta Microsoft",
          "Memoria USB",
          "Archivo",
          "Impresión en papel",
        ],
      },

      {
        title: "Opciones de Cifrado",
        description: "Tipos disponibles.",
        items: [
          "Cifrar espacio usado",
          "Cifrar toda la unidad",
          "Nuevo método de cifrado",
          "Modo compatible",
        ],
      },

      {
        title: "Proceso de Cifrado",
        description: "Últimos pasos.",
        items: [
          "Seleccionar opciones de cifrado.",
          "Pulsar 'Iniciar cifrado'.",
          "Esperar la finalización.",
          "Reiniciar si se cifra la unidad del sistema.",
        ],
      },

      {
        title: "Soluciones y Notas",
        description: "Información adicional.",
        items: [
          "Formatear elimina el cifrado.",
          "Se perderán los datos al formatear.",
          "Tutorial realizado en Windows 10.",
          "Los pasos pueden variar según la versión de Windows.",
        ],
      },
    ],
  },
},
// Microsoft Defender por CMD
{
  console: "Tutoriales",
  name: "Microsoft Defender por CMD",
  image: "img/Help/cmd-defender.jpg",

  description:
    "Guía para utilizar Microsoft Defender desde la línea de comandos, realizar análisis antivirus, gestionar cuarentenas y actualizar firmas de seguridad.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Permite ejecutar análisis antivirus y administrar Microsoft Defender directamente desde el Símbolo del sistema.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
      CMD: "✅ Requerido",
    },

    requirements: [
      "Windows Defender",
      "Símbolo del sistema como administrador",
    ],

    installation: [
      "Abrir CMD como administrador.",
      "Acceder a la carpeta de Microsoft Defender.",
      "Ejecutar los comandos necesarios.",
    ],

    usage:
      "Permite realizar análisis rápidos, completos o personalizados, actualizar firmas y gestionar archivos en cuarentena.",

    notes:
      "Algunos comandos pueden variar ligeramente según la versión instalada de Microsoft Defender.",

    author: "Microsoft",

    details: [
      {
        title: "Acceso a Defender",
        description: "Ruta utilizada en el tutorial.",
        items: [
          "Abrir CMD como administrador.",
          "cd C:\\ProgramData\\Microsoft\\Windows Defender\\Platform\\4.18*",
          "Entrar a la carpeta de Defender.",
          "Ejecutar comandos desde esa ubicación.",
        ],
      },

      {
        title: "Escaneo Rápido",
        description: "Análisis básico.",
        items: [
          "MpCmdRun -Scan -ScanType 1",
          "Analiza las zonas críticas.",
          "Proceso rápido.",
          "Uso recomendado para revisiones frecuentes.",
        ],
      },

      {
        title: "Escaneo Completo",
        description: "Análisis exhaustivo.",
        items: [
          "MpCmdRun -Scan -ScanType 2",
          "Analiza todas las unidades.",
          "Mayor tiempo de ejecución.",
          "Búsqueda profunda de amenazas.",
        ],
      },

      {
        title: "Escaneo Personalizado",
        description: "Análisis de una ubicación específica.",
        items: [
          "MpCmdRun -Scan -ScanType 3 -File RUTA",
          "Elegir carpeta o archivo.",
          "Análisis selectivo.",
          "Útil para archivos sospechosos.",
        ],
      },

      {
        title: "Sector de Arranque",
        description: "Análisis del arranque.",
        items: [
          "MpCmdRun -Scan -ScanType -BootSectorScan",
          "Revisa sectores críticos.",
          "Detecta amenazas de inicio.",
          "Verifica integridad del arranque.",
        ],
      },

      {
        title: "Archivos en Cuarentena",
        description: "Gestión de elementos detectados.",
        items: [
          "MpCmdRun -Restore -ListAll",
          "Lista todos los archivos en cuarentena.",
          "Muestra elementos aislados.",
          "Permite revisar detecciones.",
        ],
      },

      {
        title: "Restaurar Archivos",
        description: "Recuperar elementos de cuarentena.",
        items: [
          "MpCmdRun -Restore -Name archivo.exe",
          "Restaurar archivos específicos.",
          "Recuperar aplicaciones legítimas.",
          "Gestionar falsos positivos.",
        ],
      },

      {
        title: "Actualizar Firmas",
        description: "Actualización de definiciones.",
        items: [
          "MpCmdRun -SignatureUpdate",
          "Buscar actualizaciones.",
          "Descargar nuevas firmas.",
          "Mantener protección actualizada.",
        ],
      },

      {
        title: "Ayuda",
        description: "Comandos disponibles.",
        items: [
          "MpCmdRun -h",
          "Mostrar ayuda completa.",
          "Ver opciones soportadas.",
          "Consultar parámetros disponibles.",
        ],
      },
    ],
  },
},
// Estado de la Batería
{
  console: "Tutoriales",
  name: "Verificar Estado de la Batería",
  image: "img/Help/estado-bateria.jpg",

  description:
    "Guía para generar informes de batería en Windows utilizando PowerShell y analizar el estado, autonomía y desgaste de la batería de un portátil.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Permite generar informes detallados sobre la salud de la batería, ciclos de carga y eficiencia energética del equipo.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
      PowerShell: "✅ Compatible",
    },

    requirements: [
      "Windows",
      "Portátil con batería",
      "PowerShell como administrador",
    ],

    installation: [
      "No requiere instalación.",
      "Abrir PowerShell como administrador.",
      "Ejecutar los comandos del informe.",
    ],

    usage:
      "Generar informes para comprobar el desgaste de la batería y detectar posibles problemas de funcionamiento.",

    notes:
      "Los informes se generan automáticamente en formato HTML para su visualización desde cualquier navegador.",

    author: "Microsoft",

    details: [
      {
        title: "Abrir PowerShell",
        description: "Primer paso del tutorial.",
        items: [
          "Pulsar Windows + X",
          "Seleccionar PowerShell (Administrador)",
          "Aceptar permisos",
          "Abrir consola administrativa",
        ],
      },

      {
        title: "Informe de Energía",
        description: "Diagnóstico energético completo.",
        items: [
          "Comando <code>powercfg /energy</code>",
          "Analiza configuración energética.",
          "Detecta errores de energía.",
          "Genera informe HTML.",
        ],
      },

      {
        title: "Ubicación del Informe Energy",
        description: "Archivo generado.",
        items: [
          "C:\\Windows\\system32\\energy-report.html",
          "Informe completo.",
          "Listado de errores.",
          "Diagnóstico energético.",
        ],
      },

      {
        title: "Informe de Batería",
        description: "Diagnóstico específico.",
        items: [
          "powercfg /batteryreport /output C:\\battery-report.html",
          "Genera historial de batería.",
          "Muestra capacidad actual.",
          "Muestra desgaste acumulado.",
        ],
      },

      {
        title: "Ubicación del Battery Report",
        description: "Archivo generado.",
        items: [
          "C:\\battery-report.html",
          "Informe HTML.",
          "Acceso desde navegador.",
          "Información histórica.",
        ],
      },

      {
        title: "Información Disponible",
        description: "Datos incluidos en el informe.",
        items: [
          "Capacidad original.",
          "Capacidad actual.",
          "Historial de carga.",
          "Estado general de la batería.",
        ],
      },

      {
        title: "Diagnóstico",
        description: "Interpretación básica.",
        items: [
          "Revisar errores detectados.",
          "Comprobar desgaste.",
          "Analizar autonomía.",
          "Detectar problemas de energía.",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "El análisis puede tardar aproximadamente 60 segundos.",
          "Los informes se generan automáticamente.",
          "Compatible con versiones modernas de Windows.",
          "Útil antes de reemplazar una batería.",
        ],
      },
    ],
  },
},
// Historial de Errores de Windows
{
  console: "Tutoriales",
  name: "Historial de Errores de Windows",
  image: "img/Help/historial-errores-windows.jpg",

  description:
    "Guía para consultar el historial de errores y el monitor de confiabilidad de Windows con el fin de detectar aplicaciones inestables, fallos del sistema y errores recurrentes.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Permite localizar errores, fallos de aplicaciones y problemas de estabilidad utilizando el Monitor de Confiabilidad de Windows.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
    },

    requirements: [
      "Windows",
      "Acceso al Panel de Control",
    ],

    installation: [
      "No requiere instalación.",
      "Utiliza herramientas integradas de Windows.",
    ],

    usage:
      "Consultar eventos críticos, errores de aplicaciones y problemas de estabilidad del sistema para facilitar el diagnóstico.",

    notes:
      "Los errores se muestran cronológicamente para facilitar la identificación de problemas recientes.",

    author: "Microsoft",

    details: [
      {
        title: "Objetivo",
        description: "Función principal.",
        items: [
          "Identificar programas que fallan.",
          "Detectar errores del sistema.",
          "Analizar estabilidad de Windows.",
          "Localizar problemas recurrentes.",
        ],
      },

      {
        title: "Abrir el Historial",
        description: "Ruta utilizada en el tutorial.",
        items: [
          "Inicio",
          "Panel de Control",
          "Sistema y Seguridad",
          "Seguridad y Mantenimiento",
        ],
      },

      {
        title: "Monitor de Confiabilidad",
        description: "Acceso a los registros.",
        items: [
          "Ver mensajes archivados",
          "Monitor de confiabilidad",
          "Registro de eventos",
          "Historial de estabilidad",
        ],
      },

      {
        title: "Indicadores de Error",
        description: "Elementos importantes.",
        items: [
          "X rojas",
          "Errores críticos",
          "Fallos de aplicaciones",
          "Eventos importantes",
        ],
      },

      {
        title: "Información Disponible",
        description: "Datos registrados.",
        items: [
          "Programa que falló.",
          "Fecha del error.",
          "Descripción del problema.",
          "Estado general del sistema.",
        ],
      },

      {
        title: "Diagnóstico",
        description: "Uso práctico.",
        items: [
          "Detectar programas inestables.",
          "Identificar errores repetitivos.",
          "Analizar fallos recientes.",
          "Ayudar en la resolución de problemas.",
        ],
      },

      {
        title: "Ventajas",
        description: "Beneficios.",
        items: [
          "Herramienta integrada.",
          "Fácil de utilizar.",
          "Historial detallado.",
          "No requiere software adicional.",
        ],
      },

      {
        title: "Ruta Completa",
        description: "Acceso directo al historial.",
        items: [
          "Panel de Control",
          "Sistema y Seguridad",
          "Seguridad y Mantenimiento",
          "Ver mensajes archivados",
        ],
      },
    ],
  },
},
// Hyper-V
{
  console: "Tutoriales",
  name: "Hyper-V",
  image: "img/Help/hyper-v.jpg",

  description:
    "Sistema de virtualización de Microsoft incluido en Windows Pro, Enterprise y Education que permite crear y administrar máquinas virtuales.",

  website: "https://learn.microsoft.com/windows-server/virtualization/hyper-v/",

  downloads: [],

  guide: {
    function:
      "Crear, ejecutar y administrar máquinas virtuales utilizando la plataforma Hyper-V integrada en Windows.",

    compatibility: {
      Windows10Pro: "✅ Compatible",
      Windows11Pro: "✅ Compatible",
      Enterprise: "✅ Compatible",
      Education: "✅ Compatible",
      Home: "❌ No Compatible",
    },

    requirements: [
      "Windows Pro, Enterprise o Education",
      "Virtualización habilitada en BIOS/UEFI",
      "Procesador compatible",
      "Permisos de administrador",
    ],

    installation: [
      "Habilitar virtualización desde BIOS/UEFI.",
      "Activar Hyper-V desde Windows o PowerShell.",
      "Reiniciar el sistema.",
      "Abrir el Administrador de Hyper-V.",
    ],

    usage:
      "Permite ejecutar sistemas operativos virtuales, realizar pruebas de software y crear entornos aislados dentro de Windows.",

    notes:
      "Puede generar conflictos con VMware o VirtualBox cuando se encuentra activo.",

    author: "Microsoft",

    details: [
      {
        title: "Requisitos",
        description: "Antes de comenzar.",
        items: [
          "Windows Pro, Enterprise o Education.",
          "VT-x y VT-d (Intel).",
          "AMD-V y AMD-Vi (AMD).",
          "Virtualización activada en BIOS.",
        ],
      },

      {
        title: "Activar desde Windows",
        description: "Método gráfico.",
        items: [
          "Buscar 'Características de Windows'.",
          "Abrir la ventana.",
          "Marcar Hyper-V.",
          "Reiniciar el sistema.",
        ],
      },

      {
        title: "Activar desde PowerShell",
        description: "Comando principal.",
        items: [
          "Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All",
          "Ejecutar como administrador.",
          "Descarga dependencias necesarias.",
          "Requiere reinicio.",
        ],
      },

      {
        title: "Reactivar Hyper-V",
        description: "Si ya está instalado.",
        items: [
          "bcdedit /set hypervisorlaunchtype auto",
          "Habilitar el hipervisor.",
          "No reinstala componentes.",
          "Requiere reinicio.",
        ],
      },

      {
        title: "Desactivar Hyper-V",
        description: "Desinstalación completa.",
        items: [
          "Disable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All",
          "Ejecutar como administrador.",
          "Eliminar característica.",
          "Reiniciar Windows.",
        ],
      },

      {
        title: "Desactivar Temporalmente",
        description: "Mantener Hyper-V instalado.",
        items: [
          "bcdedit /set hypervisorlaunchtype off",
          "No elimina archivos.",
          "Compatible con VirtualBox.",
          "Compatible con VMware.",
        ],
      },

      {
        title: "Comprobar Estado",
        description: "Verificar si Hyper-V está activo.",
        items: [
          "Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V",
          "Comprobar instalación.",
          "Verificar estado.",
          "Diagnóstico rápido.",
        ],
      },

      {
        title: "Comprobar Servicio",
        description: "Validar funcionamiento.",
        items: [
          "get-service | findstr vmcompute",
          "Estado del servicio.",
          "Servicio de virtualización.",
          "Comprobación rápida.",
        ],
      },

      {
        title: "Crear Máquina Virtual",
        description: "Primer sistema virtual.",
        items: [
          "Hyper-V Quick Create",
          "Seleccionar sistema operativo.",
          "Usar imagen ISO.",
          "Compatible con VHD y VHDX.",
        ],
      },

      {
        title: "Administración",
        description: "Opciones importantes.",
        items: [
          "Administrador de Hyper-V.",
          "Configuración de hardware.",
          "Puntos de control.",
          "Instantáneas de recuperación.",
        ],
      },

      {
        title: "Ventajas",
        description: "Características principales.",
        items: [
          "Virtualización integrada.",
          "Sin software adicional.",
          "Compatibilidad con múltiples sistemas operativos.",
          "Puntos de restauración mediante checkpoints.",
        ],
      },
    ],
  },
},
// Acceso Directo a BIOS o UEFI
{
  console: "Tutoriales",
  name: "Acceso Directo a BIOS o UEFI",
  image: "img/Help/ingresar-bios-uefi.jpg",

  description:
    "Guía para crear un acceso directo que reinicie Windows y acceda directamente a la BIOS o UEFI sin necesidad de pulsar teclas durante el arranque.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Permite crear un acceso directo capaz de reiniciar el equipo e ingresar automáticamente al firmware BIOS o UEFI.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
      UEFI: "✅ Compatible",
    },

    requirements: [
      "Windows",
      "Permisos de administrador",
      "BIOS o UEFI compatible",
    ],

    installation: [
      "Crear un nuevo acceso directo.",
      "Configurar el comando de reinicio.",
      "Asignar un nombre.",
      "Configurar ejecución como administrador.",
    ],

    usage:
      "Ejecutar el acceso directo para reiniciar el equipo e ingresar automáticamente a la BIOS o UEFI.",

    notes:
      "Es recomendable guardar cualquier trabajo antes de ejecutar el acceso directo, ya que reiniciará inmediatamente el sistema.",

    author: "Microsoft",

    details: [
      {
        title: "Método Tradicional",
        description: "Acceso manual a BIOS.",
        items: [
          "Tecla Supr",
          "Tecla F2",
          "Durante el arranque",
          "Depende del fabricante",
        ],
      },

      {
        title: "Crear Acceso Directo",
        description: "Primer paso.",
        items: [
          "Escritorio",
          "Nuevo",
          "Acceso directo",
          "Crear acceso personalizado",
        ],
      },

      {
        title: "Comando Principal",
        description: "Reinicio directo a BIOS/UEFI.",
        items: [
          "shutdown /r /fw /t 2",
          "/r = Reiniciar",
          "/fw = Entrar al firmware",
          "/t 2 = Espera 2 segundos",
        ],
      },

      {
        title: "Nombre del Acceso",
        description: "Configuración recomendada.",
        items: [
          "Reiniciar BIOS",
          "Entrar BIOS",
          "Acceso UEFI",
          "Nombre personalizado",
        ],
      },

      {
        title: "Ejecutar como Administrador",
        description: "Configuración recomendable.",
        items: [
          "Propiedades",
          "Opciones avanzadas",
          "Ejecutar como administrador",
          "Aceptar cambios",
        ],
      },

      {
        title: "Personalizar Icono",
        description: "Configuración visual.",
        items: [
          "Cambiar icono",
          "Seleccionar icono",
          "Guardar cambios",
          "Acceso personalizado",
        ],
      },

      {
        title: "Ventajas",
        description: "Beneficios del método.",
        items: [
          "Acceso rápido a BIOS.",
          "No requiere pulsar teclas.",
          "Funciona desde Windows.",
          "Acceso más cómodo.",
        ],
      },

      {
        title: "Advertencias",
        description: "Aspectos importantes.",
        items: [
          "Guardar documentos antes de ejecutar.",
          "El sistema se reiniciará automáticamente.",
          "No compatible con todos los equipos antiguos.",
          "Puede requerir permisos administrativos.",
        ],
      },
    ],
  },
},
// Obtener Clave de Windows
{
  console: "Tutoriales",
  name: "Obtener Clave de Windows",
  image: "img/Help/obtener-clave-windows.jpg",

  description:
    "Guía para consultar la clave de producto de Windows instalada en el equipo mediante CMD o el Editor del Registro.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Permite recuperar la clave de producto de Windows para respaldo, reinstalación o consulta de licencias OEM.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
      CMD: "✅ Compatible",
      Regedit: "✅ Compatible",
    },

    requirements: [
      "Windows",
      "Permisos de administrador",
      "Licencia instalada",
    ],

    installation: [
      "No requiere instalación.",
      "Utiliza herramientas integradas de Windows.",
    ],

    usage:
      "Consultar la clave OEM de Windows o localizar la clave almacenada por el sistema para conservar una copia de seguridad.",

    notes:
      "Se recomienda guardar la clave en un lugar seguro después de recuperarla.",

    author: "Microsoft",

    details: [
      {
        title: "Método OEM",
        description: "Obtención mediante CMD.",
        items: [
          "Abrir CMD como administrador.",
          "Buscar cmd en Inicio.",
          "Ejecutar como administrador.",
          "Consultar la clave OEM.",
        ],
      },

      {
        title: "Comando Principal",
        description: "Mostrar clave OEM.",
        items: [
          "wmic path softwarelicensingservice get OA3xOriginalProductKey",
          "Obtiene la clave OEM.",
          "Consulta la licencia original.",
          "Funciona en equipos compatibles.",
        ],
      },

      {
        title: "Si No Aparece la Clave",
        description: "Método alternativo.",
        items: [
          "La licencia puede ser por volumen.",
          "Consultar el Registro.",
          "Usar Regedit.",
          "Buscar clave almacenada.",
        ],
      },

      {
        title: "Abrir Registro",
        description: "Acceso al Editor.",
        items: [
          "Win + R",
          "regedit",
          "Aceptar",
          "Abrir Editor del Registro",
        ],
      },

      {
        title: "Ruta del Registro",
        description: "Ubicación utilizada en el tutorial.",
        items: [
          "Equipo",
          "HKEY_LOCAL_MACHINE",
          "SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\SoftwareProtectionPlatform",
          "Licencias de Windows",
        ],
      },

      {
        title: "Valor Importante",
        description: "Clave almacenada.",
        items: [
          "BackupProductKeyDefault",
          "Clave de producto",
          "Información de licencia",
          "Respaldo de activación",
        ],
      },

      {
        title: "Usos",
        description: "Cuándo puede ser útil.",
        items: [
          "Reinstalar Windows.",
          "Guardar respaldo.",
          "Comprobar licencia.",
          "Migración de sistema.",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "No todas las licencias se almacenan de la misma forma.",
          "Las licencias OEM suelen estar integradas en el equipo.",
          "Guardar la clave en un lugar seguro.",
          "No compartir públicamente la clave obtenida.",
        ],
      },
    ],
  },
},
// Reparar Windows
{
  console: "Tutoriales",
  name: "Reparar Windows",
  image: "img/Help/reparar-windows.jpg",

  description:
    "Guía para diagnosticar y reparar errores de Windows utilizando CHKDSK, SFC y DISM, las principales herramientas integradas del sistema.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Detectar sectores dañados, reparar archivos del sistema y restaurar la imagen de Windows utilizando las herramientas oficiales de Microsoft.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
      CMD: "✅ Requerido",
      PowerShell: "✅ Compatible",
    },

    requirements: [
      "Windows",
      "Permisos de administrador",
      "CMD o PowerShell",
    ],

    installation: [
      "No requiere instalación.",
      "Abrir CMD o PowerShell como administrador.",
      "Ejecutar los comandos de diagnóstico.",
    ],

    usage:
      "Permite solucionar errores del sistema, reparar archivos dañados y recuperar la estabilidad de Windows.",

    notes:
      "Se recomienda ejecutar CHKDSK, luego DISM y finalmente SFC para obtener mejores resultados.",

    author: "Microsoft",

    details: [
      {
        title: "Método Express",
        description: "Comandos recomendados.",
        items: [
          "CHKDSK C:",
          "SFC /SCANNOW",
          "DISM /Online /Cleanup-Image /ScanHealth",
          "DISM /Online /Cleanup-Image /RestoreHealth",
        ],
      },

      {
        title: "CHKDSK",
        description: "Revisión del disco.",
        items: [
          "CHKDSK C:",
          "CHKDSK C: /f /r /x /v",
          "Detectar errores del disco.",
          "Buscar sectores dañados.",
        ],
      },

      {
        title: "Funciones de CHKDSK",
        description: "Reparación de almacenamiento.",
        items: [
          "Reparar errores.",
          "Buscar sectores defectuosos.",
          "Recuperar información.",
          "Optimizar la unidad.",
        ],
      },

      {
        title: "SFC",
        description: "System File Checker.",
        items: [
          "SFC /SCANNOW",
          "SFC /VERIFYONLY",
          "SFC /SCANFILE",
          "SFC /VERIFYFILE",
        ],
      },

      {
        title: "Funciones de SFC",
        description: "Archivos del sistema.",
        items: [
          "Reparar archivos dañados.",
          "Verificar integridad.",
          "Restaurar archivos protegidos.",
          "Corregir errores de Windows.",
        ],
      },

      {
        title: "DISM CheckHealth",
        description: "Comprobación rápida.",
        items: [
          "DISM /Online /Cleanup-Image /CheckHealth",
          "Verificar imagen.",
          "Comprobar daños.",
          "Diagnóstico inicial.",
        ],
      },

      {
        title: "DISM ScanHealth",
        description: "Análisis detallado.",
        items: [
          "DISM /Online /Cleanup-Image /ScanHealth",
          "Buscar errores.",
          "Analizar componentes.",
          "Diagnóstico avanzado.",
        ],
      },

      {
        title: "DISM RestoreHealth",
        description: "Reparación completa.",
        items: [
          "DISM /Online /Cleanup-Image /RestoreHealth",
          "Restaurar imagen.",
          "Reemplazar archivos dañados.",
          "Corregir componentes corruptos.",
        ],
      },

      {
        title: "Orden Recomendado",
        description: "Secuencia de reparación.",
        items: [
          "CHKDSK",
          "DISM CheckHealth",
          "DISM ScanHealth",
          "DISM RestoreHealth",
          "SFC /SCANNOW",
        ],
      },

      {
        title: "Último Recurso",
        description: "Si los errores continúan.",
        items: [
          "Restablecer Windows.",
          "Reinstalar sistema.",
          "Respaldar datos.",
          "Formatear equipo.",
        ],
      },
    ],
  },
},
// Actualizar Programas por CMD
{
  console: "Tutoriales",
  name: "Actualizar Programas por CMD",
  image: "img/Help/update-programas-cmd.jpg",

  description:
    "Guía para actualizar aplicaciones instaladas en Windows utilizando Windows Package Manager (winget) desde la línea de comandos.",

  website: "https://learn.microsoft.com/windows/package-manager/winget/",

  downloads: [],

  guide: {
    function:
      "Permite buscar e instalar actualizaciones de programas compatibles directamente desde CMD mediante Winget.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
      Winget: "✅ Requerido",
    },

    requirements: [
      "Windows",
      "Winget instalado",
      "Acceso a Internet",
      "CMD o Terminal",
    ],

    installation: [
      "Abrir CMD o Terminal de Windows.",
      "Comprobar actualizaciones disponibles.",
      "Actualizar aplicaciones seleccionadas o todas las disponibles.",
    ],

    usage:
      "Facilita la actualización masiva de programas sin tener que abrir cada aplicación individualmente.",

    notes:
      "Solo se actualizarán las aplicaciones compatibles con el repositorio de Winget.",

    author: "Microsoft",

    details: [
      {
        title: "Abrir CMD",
        description: "Primer paso.",
        items: [
          "Buscar CMD.",
          "Abrir Terminal.",
          "Opcional: Ejecutar como administrador.",
          "Acceder a la consola.",
        ],
      },

      {
        title: "Buscar Actualizaciones",
        description: "Comprobar programas disponibles.",
        items: [
          "winget upgrade",
          "Lista de actualizaciones.",
          "Programas compatibles.",
          "Versiones disponibles.",
        ],
      },

      {
        title: "Mostrar Versiones Desconocidas",
        description: "Aplicaciones sin versión detectada.",
        items: [
          "winget upgrade --include-unknown",
          "Mostrar programas adicionales.",
          "Detectar software compatible.",
          "Listar paquetes desconocidos.",
        ],
      },

      {
        title: "Actualizar Todo",
        description: "Actualización masiva.",
        items: [
          "winget upgrade --all",
          "Actualizar aplicaciones.",
          "Proceso automático.",
          "Instalar versiones recientes.",
        ],
      },

      {
        title: "Ventajas",
        description: "Beneficios del método.",
        items: [
          "Actualización centralizada.",
          "Sin abrir programas.",
          "Automatización sencilla.",
          "Ahorro de tiempo.",
        ],
      },

      {
        title: "Winget",
        description: "Administrador de paquetes.",
        items: [
          "Integrado en Windows.",
          "Repositorio oficial.",
          "Instalación de software.",
          "Actualización y administración.",
        ],
      },

      {
        title: "Limitaciones",
        description: "Aspectos a tener en cuenta.",
        items: [
          "No todos los programas están disponibles.",
          "Depende del catálogo de Winget.",
          "Requiere conexión a Internet.",
          "Algunas aplicaciones pueden necesitar intervención manual.",
        ],
      },

      {
        title: "Comandos Importantes",
        description: "Resumen rápido.",
        items: [
          "winget upgrade",
          "winget upgrade --include-unknown",
          "winget upgrade --all",
          "Actualización desde CMD.",
        ],
      },
    ],
  },
},
// VirusTotal
{
  console: "Tutoriales",
  name: "VirusTotal",
  image: "img/Help/virustotal.jpg",

  description:
    "Servicio online gratuito que permite analizar archivos, direcciones URL, dominios e IPs utilizando múltiples motores antivirus y sistemas de detección.",

  website: "https://www.virustotal.com/",

  downloads: [],

  guide: {
    function:
      "Analizar archivos, sitios web y direcciones de Internet utilizando múltiples motores de seguridad para detectar posibles amenazas.",

    compatibility: {
      Windows: "✅ Compatible",
      Linux: "✅ Compatible",
      macOS: "✅ Compatible",
      NavegadorWeb: "✅ Requerido",
    },

    requirements: [
      "Conexión a Internet",
      "Navegador web",
      "Archivo o URL a analizar",
    ],

    installation: [
      "No requiere instalación.",
      "Acceder al sitio web de VirusTotal.",
      "Seleccionar el tipo de análisis.",
    ],

    usage:
      "Permite verificar la seguridad de archivos, enlaces, dominios y direcciones IP antes de utilizarlos.",

    notes:
      "Los resultados deben interpretarse de forma conjunta y no basarse únicamente en una detección individual.",

    author: "VirusTotal",

    details: [
      {
        title: "Análisis de Archivos",
        description: "Comprobación de ficheros.",
        items: [
          "Subir archivos.",
          "Análisis online.",
          "Resultados automáticos.",
          "Reanálisis con firmas actualizadas.",
        ],
      },

      {
        title: "Análisis de URLs",
        description: "Verificar sitios web.",
        items: [
          "Analizar enlaces.",
          "Detectar páginas peligrosas.",
          "Comprobar reputación.",
          "Evaluar riesgos.",
        ],
      },

      {
        title: "Búsqueda",
        description: "Consultar información disponible.",
        items: [
          "Archivos analizados.",
          "Direcciones IP.",
          "Dominios.",
          "Resultados previos.",
        ],
      },

      {
        title: "Información Disponible",
        description: "Datos consultables.",
        items: [
          "Hashes de archivos.",
          "URLs.",
          "Direcciones IP.",
          "Dominios.",
        ],
      },

      {
        title: "Casos de Uso",
        description: "Situaciones habituales.",
        items: [
          "Revisar descargas.",
          "Analizar ejecutables.",
          "Verificar páginas web.",
          "Comprobar archivos sospechosos.",
        ],
      },

      {
        title: "Ventajas",
        description: "Características destacadas.",
        items: [
          "Uso gratuito.",
          "Sin instalación.",
          "Análisis online.",
          "Múltiples motores de detección.",
        ],
      },

      {
        title: "Funciones Principales",
        description: "Herramientas disponibles.",
        items: [
          "Upload de archivos.",
          "Análisis de URL.",
          "Búsqueda avanzada.",
          "Historial de resultados.",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "Puede reutilizar análisis anteriores.",
          "Permite reanalizar archivos.",
          "Compatible con múltiples plataformas.",
          "Útil para validar descargas antes de ejecutarlas.",
        ],
      },
    ],
  },
},
// Información de Memoria RAM
{
  console: "Tutoriales",
  name: "Información de Memoria RAM",
  image: "img/Help/informacion-ram.jpg",

  description:
    "Guía para obtener información detallada de la memoria RAM instalada utilizando comandos WMIC y herramientas integradas de Windows.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Consultar capacidad, velocidad, fabricante, tipo de memoria y cantidad máxima soportada por la placa base.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
      CMD: "✅ Compatible",
      WMIC: "✅ Compatible",
    },

    requirements: [
      "Windows",
      "Símbolo del sistema (CMD)",
      "Permisos de usuario",
    ],

    installation: [
      "No requiere instalación.",
      "Abrir CMD.",
      "Ejecutar los comandos indicados.",
    ],

    usage:
      "Permite identificar las características de los módulos de memoria instalados y conocer la capacidad máxima admitida por el sistema.",

    notes:
      "En equipos modernos algunos valores pueden mostrarse mediante SMBIOSMemoryType en lugar de MemoryType.",

    author: "Microsoft",

    details: [
      {
        title: "Información de Memoria",
        description: "Comando principal.",
        items: [
          "wmic MemoryChip get BankLabel, Capacity, MemoryType, TypeDetail, Speed, Manufacturer",
          "Muestra fabricante.",
          "Muestra velocidad.",
          "Muestra tipo de memoria.",
        ],
      },

      {
        title: "Tipos de Memoria",
        description: "Valores de MemoryType.",
        items: [
          "20 = DDR",
          "21 = DDR2",
          "24 = DDR3",
          "26 = DDR4",
        ],
      },

      {
        title: "Capacidad Máxima",
        description: "Límite soportado por la placa base.",
        items: [
          "wmic memphysical get maxcapacity, memorydevices",
          "Capacidad máxima.",
          "Cantidad de ranuras.",
          "Información de expansión.",
        ],
      },

      {
        title: "Información Disponible",
        description: "Datos obtenidos.",
        items: [
          "BankLabel",
          "Capacity",
          "Speed",
          "Manufacturer",
          "TypeDetail",
        ],
      },

      {
        title: "Administrador de Tareas",
        description: "Método alternativo.",
        items: [
          "Ctrl + Shift + Esc",
          "Pestaña Rendimiento",
          "Memoria",
          "Información en tiempo real",
        ],
      },

      {
        title: "Casos de Uso",
        description: "Situaciones habituales.",
        items: [
          "Ampliar RAM.",
          "Comprobar compatibilidad.",
          "Verificar velocidad.",
          "Identificar módulos instalados.",
        ],
      },
    ],
  },
},
];