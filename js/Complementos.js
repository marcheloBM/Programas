const pcComplementos = [
// Java
{
  console: "Complementos",

  name: "Java",

  image: "img/Complementos/java.jpg",

  description:
    "Entorno de ejecución y plataforma de desarrollo que permite ejecutar aplicaciones, juegos y software creados en Java en múltiples sistemas operativos.",

  website: "https://www.java.com/es/download/",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/CVYRCDSD#FdrKufW7XoFVtVTEFh0jJQ",
    },
  ],
},
// Windows Photo Viewer
{
  console: "Complementos",

  name: "Windows Photo Viewer",

  image: "img/Complementos/windows-photo-viewer.jpg",

  description:
    "Visor clásico de imágenes de Microsoft que permite abrir, visualizar e imprimir fotografías y otros formatos gráficos mediante una interfaz simple y ligera.",

  website: null,

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/file/bVo3GDYC#BXKpiVX1QeVYdMjOUB-v0YrsQVO5qYM0PMLUsATFs00",
    },
  ],
},
// Reinicio Detallado Windows
{
  console: "Complementos",

  name: "Reinicio Detallado Windows",

  image: "img/Complementos/reinicio-detallado-windows.png",

  description:
    "Herramienta que añade opciones avanzadas de reinicio y apagado en Windows, mostrando información detallada sobre los procesos y aplicaciones que impiden cerrar o reiniciar el sistema.",

  website: null,

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/file/PM5EQYqJ#z5zZ2t-wJujscfwFcyR-T-OGrj8Idk5bgJdc3PU3cmM",
    },
  ],
},
// Autoruns
{
  console: "Complementos",
  name: "Autoruns",
  image: "img/Complementos/autoruns.jpg",

  description:
    "Herramienta de Microsoft Sysinternals que permite visualizar y administrar todos los programas, servicios y procesos configurados para ejecutarse automáticamente en Windows.",

  website: "https://learn.microsoft.com/sysinternals/downloads/autoruns",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "TU_LINK_MEGA",
    },
    {
      name: "Sitio Oficial",
      url: "https://learn.microsoft.com/sysinternals/downloads/autoruns",
    },
  ],

  guide: {
    function:
      "Analizar programas de inicio, detectar entradas huérfanas, identificar elementos sospechosos y administrar los procesos que se ejecutan automáticamente en Windows.",

    compatibility: {
      Windows: "✅ Compatible",
      Portable: "✅ Compatible",
      VirusTotal: "✅ Integrado",
    },

    requirements: [
      "Windows",
      "Permisos de administrador (recomendado)",
    ],

    installation: [
      "Descargar Autoruns.",
      "Descomprimir el archivo ZIP.",
      "Ejecutar Autoruns64.exe.",
      "Esperar a que finalice el análisis inicial.",
    ],

    usage:
      "Revisar las entradas cargadas por Windows y deshabilitar o eliminar aquellas que ya no existan o que no sean necesarias.",

    notes:
      "Se recomienda revisar cuidadosamente cada entrada antes de deshabilitarla o eliminarla.",

    version: "Sysinternals Suite",
    author: "Microsoft Sysinternals",

    details: [
      {
        title: "Funciones",
        description: "Características principales.",
        items: [
          "Administrar programas de inicio.",
          "Detectar entradas huérfanas.",
          "Revisar servicios.",
          "Inspeccionar procesos automáticos.",
        ],
      },

      {
        title: "Programas Fantasma",
        description: "Entradas eliminadas o inválidas.",
        items: [
          "Detectar rutas inexistentes.",
          "Eliminar entradas antiguas.",
          "Limpiar el inicio del sistema.",
          "Reducir carga innecesaria.",
        ],
      },

      {
        title: "Integración VirusTotal",
        description: "Análisis de seguridad.",
        items: [
          "Check VirusTotal.",
          "Revisión rápida de archivos.",
          "Detección de elementos sospechosos.",
          "Verificación online.",
        ],
      },

      {
        title: "Indicadores Visuales",
        description: "Información mostrada por colores.",
        items: [
          "Amarillo: archivo no encontrado.",
          "Rojo: elemento sospechoso o sin verificar.",
          "Entradas activas.",
          "Elementos deshabilitados.",
        ],
      },

      {
        title: "Ubicaciones Analizadas",
        description: "Áreas supervisadas.",
        items: [
          "Inicio de Windows.",
          "Registro del sistema.",
          "Servicios.",
          "Tareas programadas.",
        ],
      },

      {
        title: "Ventajas",
        description: "Beneficios principales.",
        items: [
          "Portable.",
          "Gratuito.",
          "Información detallada.",
          "Herramienta oficial de Microsoft.",
        ],
      },

      {
        title: "Casos de Uso",
        description: "Situaciones habituales.",
        items: [
          "Optimización del inicio.",
          "Detección de malware.",
          "Eliminación de programas fantasma.",
          "Diagnóstico de rendimiento.",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "Puede mostrar cientos de entradas del sistema.",
          "Se recomienda ejecutarlo como administrador.",
          "No eliminar elementos sin verificar su función.",
          "Compatible con VirusTotal para análisis adicionales.",
        ],
      },
    ],
  },
},
// DS4Windows
{
  console: "Complementos",
  name: "DS4Windows",
  image: "img/Complementos/ds4windows.jpg",

  description:
    "Herramienta que permite utilizar mandos de PS3, PS4, PS5 y otros controladores compatibles en Windows mediante la emulación de mandos Xbox 360 y DualShock 4.",

  website: "https://ds4-windows.com/",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/6dZxgAqb#BYsqVzfiEFoj1FhXaX-V-A",
    },
  ],

  guide: {
    function:
      "Permite utilizar mandos PlayStation en Windows, crear perfiles personalizados, remapear botones y mejorar la compatibilidad con juegos.",

    compatibility: {
      PS3: "✅ Compatible",
      PS4: "✅ Compatible",
      PS5: "✅ Compatible",
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
    },

    requirements: [
      "DS4Windows",
      "ViGEmBus",
      "Windows 10 o Windows 11",
      "Mando compatible",
    ],

    installation: [
      "Instalar ViGEmBus.",
      "Instalar los componentes opcionales si se necesitan.",
      "Ejecutar DS4Windows.",
      "Conectar el mando por USB o Bluetooth.",
      "Crear o cargar un perfil.",
    ],

    usage:
      "Permite jugar en Windows utilizando mandos PlayStation con compatibilidad ampliada para juegos que normalmente solo reconocen mandos Xbox.",

    notes:
      "Algunos juegos pueden requerir configuraciones adicionales para evitar problemas de doble entrada.",

    author: "Ryochan7 / Comunidad DS4Windows",

    details: [
      {
        title: "Mandos Compatibles",
        description: "Dispositivos soportados.",
        items: [
          "DualShock 3",
          "DualShock 4",
          "DualSense",
          "Otros gamepads compatibles",
        ],
      },

      {
        title: "ViGEmBus (Obligatorio)",
        description: "Controlador principal.",
        items: [
          "Requisito obligatorio.",
          "Crea mandos virtuales.",
          "Emulación Xbox 360.",
          "Emulación DualShock 4.",
        ],
      },

      {
        title: "HidHide (Opcional)",
        description: "Evita conflictos.",
        items: [
          "Oculta mandos físicos.",
          "Evita doble entrada.",
          "Mejora compatibilidad.",
          "Útil para algunos juegos.",
        ],
      },

      {
        title: "FakerInput (Opcional)",
        description: "Funciones avanzadas.",
        items: [
          "Emulación de teclado.",
          "Emulación de mouse.",
          "Compatibilidad con algunos anti-cheat.",
          "Útil en ciertos juegos.",
        ],
      },

      {
        title: ".NET y Dependencias",
        description: "Requisitos de software.",
        items: [
          ".NET Runtime",
          "Visual C++ Redistributable",
          "Windows 10",
          "Windows 11",
        ],
      },

      {
        title: "Funciones",
        description: "Características principales.",
        items: [
          "Remapeo de botones.",
          "Perfiles personalizados.",
          "Emulación de mandos Xbox.",
          "Emulación de DualShock 4.",
        ],
      },

      {
        title: "Conexión",
        description: "Métodos soportados.",
        items: [
          "USB",
          "Bluetooth",
          "Perfil automático",
          "Configuración manual",
        ],
      },

      {
        title: "Ventajas",
        description: "Beneficios destacados.",
        items: [
          "Más compatibilidad en juegos.",
          "Baja latencia.",
          "Código abierto.",
          "Amplias opciones de personalización.",
        ],
      },
    ],
  },
},
// PC Health Check
{
  console: "Complementos",
  name: "PC Health Check",
  image: "img/Complementos/pc-health-check.jpg",

  description:
    "Herramienta oficial de Microsoft que permite comprobar el estado general del equipo, verificar la compatibilidad con Windows 11 y supervisar distintos aspectos del sistema.",

  website: "https://support.microsoft.com/windows",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/2ZZ3UIoD#rSZi_47ekiCJejFLyT2How",
    },
    {
      name: "Sitio Oficial",
      url: "https://aka.ms/GetPCHealthCheckApp",
    },
  ],

  guide: {
    function:
      "Analizar el estado del equipo, comprobar requisitos de Windows 11 y obtener información sobre rendimiento, almacenamiento y batería.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
    },

    requirements: [
      "Windows",
      "PC Health Check",
      "Permisos de usuario",
    ],

    installation: [
      "Descargar WindowsPCHealthCheckSetup.",
      "Ejecutar el instalador.",
      "Completar la instalación.",
      "Abrir la aplicación.",
    ],

    usage:
      "Permite revisar la salud general del equipo y recibir recomendaciones para mejorar su rendimiento.",

    notes:
      "La herramienta puede utilizarse para verificar si un equipo cumple los requisitos de Windows 11.",

    author: "Microsoft",

    details: [
      {
        title: "Instalación",
        description: "Primeros pasos.",
        items: [
          "Descargar WindowsPCHealthCheckSetup.",
          "Ejecutar como administrador.",
          "Completar instalación.",
          "Abrir aplicación.",
        ],
      },

      {
        title: "Compatibilidad Windows 11",
        description: "Comprobación de requisitos.",
        items: [
          "Verificar elegibilidad.",
          "Comprobar requisitos.",
          "Compatibilidad del equipo.",
          "Estado de actualización.",
        ],
      },

      {
        title: "Copia de Seguridad y Sincronización",
        description: "Servicios de Microsoft.",
        items: [
          "Cuenta Microsoft.",
          "Sincronización de configuraciones.",
          "Favoritos de Edge.",
          "Preferencias del usuario.",
        ],
      },

      {
        title: "Windows Update",
        description: "Estado de actualizaciones.",
        items: [
          "Actualizaciones pendientes.",
          "Estado de Windows Update.",
          "Seguridad del sistema.",
          "Recomendaciones de actualización.",
        ],
      },

      {
        title: "Estado de la Batería",
        description: "Información energética.",
        items: [
          "Capacidad actual.",
          "Capacidad original.",
          "Rendimiento de batería.",
          "Estado de salud.",
        ],
      },

      {
        title: "Almacenamiento",
        description: "Uso del disco.",
        items: [
          "Espacio utilizado.",
          "Espacio libre.",
          "Capacidad total.",
          "Estado de almacenamiento.",
        ],
      },

      {
        title: "Tiempo de Inicio",
        description: "Rendimiento del arranque.",
        items: [
          "Velocidad de inicio.",
          "Análisis de arranque.",
          "Factores que afectan el inicio.",
          "Optimización del sistema.",
        ],
      },

      {
        title: "Información del Equipo",
        description: "Datos generales.",
        items: [
          "Especificaciones.",
          "Hardware principal.",
          "Antigüedad del dispositivo.",
          "Información de almacenamiento.",
        ],
      },

      {
        title: "Consejos de Salud",
        description: "Recomendaciones.",
        items: [
          "Optimización del sistema.",
          "Mejora del rendimiento.",
          "Recomendaciones automáticas.",
          "Mantenimiento preventivo.",
        ],
      },
    ],
  },
},
// Process Explorer
{
  console: "Complementos",
  name: "Process Explorer",
  image: "img/Complementos/process-explorer.jpg",

  description:
    "Herramienta avanzada de Microsoft Sysinternals para monitorizar procesos, servicios y aplicaciones en ejecución, ofreciendo mucha más información que el Administrador de tareas de Windows.",

  website: "https://learn.microsoft.com/en-us/sysinternals/downloads/process-explorer",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/zUIS0bTb#y_WDtxpRSA_ti12hGRfXxA",
    },
  ],

  guide: {
    function:
      "Analizar procesos activos, detectar software sospechoso y supervisar el consumo de recursos del sistema.",

    compatibility: {
      Windows: "✅ Compatible",
      Portable: "✅ Compatible",
      VirusTotal: "✅ Compatible",
    },

    requirements: [
      "Windows",
      "Process Explorer",
      "Permisos de administrador (recomendado)",
    ],

    installation: [
      "Descargar ProcessExplorer.zip.",
      "Descomprimir el archivo.",
      "Ejecutar procexp.exe.",
      "Abrir la aplicación como administrador.",
    ],

    usage:
      "Permite visualizar todos los procesos en ejecución, identificar aplicaciones sospechosas y analizar el uso de recursos del sistema.",

    notes:
      "La integración con VirusTotal ayuda a verificar rápidamente archivos sospechosos.",

    version: "Sysinternals Suite",
    author: "Microsoft Sysinternals",

    details: [
      {
        title: "Instalación",
        description: "Primeros pasos.",
        items: [
          "Descargar ProcessExplorer.zip.",
          "Descomprimir el contenido.",
          "Ubicar procexp.exe.",
          "Ejecutar como administrador.",
        ],
      },

      {
        title: "Monitorización",
        description: "Información mostrada.",
        items: [
          "Procesos activos.",
          "Servicios en ejecución.",
          "Aplicaciones abiertas.",
          "Jerarquía de procesos.",
        ],
      },

      {
        title: "Identificación de Procesos",
        description: "Diagnóstico avanzado.",
        items: [
          "Uso de CPU.",
          "Uso de memoria.",
          "Procesos padre e hijo.",
          "Información detallada.",
        ],
      },

      {
        title: "Integración VirusTotal",
        description: "Análisis de seguridad.",
        items: [
          "Options",
          "VirusTotal.com",
          "Check VirusTotal",
          "Verificación online",
        ],
      },

      {
        title: "Seguridad",
        description: "Detección de amenazas.",
        items: [
          "Procesos sospechosos.",
          "Archivos desconocidos.",
          "Aplicaciones maliciosas.",
          "Diagnóstico de malware.",
        ],
      },

      {
        title: "Administración",
        description: "Control del sistema.",
        items: [
          "Finalizar procesos.",
          "Inspeccionar servicios.",
          "Ver propiedades.",
          "Revisar rutas de archivos.",
        ],
      },

      {
        title: "Ventajas",
        description: "Características principales.",
        items: [
          "Más completo que el Administrador de tareas.",
          "Portable.",
          "Información detallada.",
          "Integración con VirusTotal.",
        ],
      },

      {
        title: "Casos de Uso",
        description: "Situaciones habituales.",
        items: [
          "Detectar malware.",
          "Analizar consumo de recursos.",
          "Diagnosticar errores.",
          "Identificar procesos desconocidos.",
        ],
      },
    ],
  },
},
// Legacy Update
{
  console: "Complementos",
  name: "Legacy Update",
  image: "img/Complementos/legacy-update.jpg",

  description:
    "Herramienta que permite restaurar Windows Update en versiones antiguas de Windows y descargar actualizaciones que ya no se encuentran disponibles mediante los métodos tradicionales.",

  website: "https://legacyupdate.net/",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/mRhFBSoR#SJm6S-UQ5qnwTNbPhSdsWg",
    },
  ],

  guide: {
    function:
      "Restaurar el acceso a Windows Update en sistemas Windows antiguos para descargar actualizaciones, componentes y controladores compatibles.",

    compatibility: {
      WindowsXP: "✅ Compatible",
      Windows2000: "✅ Compatible",
      WindowsVista: "✅ Compatible",
      Windows7: "✅ Compatible",
      Windows8: "✅ Compatible",
      Windows81: "✅ Compatible",
      WindowsServer2012: "✅ Compatible",
    },

    requirements: [
      "Windows compatible",
      "Conexión a Internet",
      "Legacy Update",
    ],

    installation: [
      "Descargar Legacy Update.",
      "Ejecutar el instalador.",
      "Seguir el asistente de instalación.",
      "Reiniciar si es necesario.",
    ],

    usage:
      "Permite buscar e instalar actualizaciones disponibles para sistemas Windows antiguos mediante una interfaz similar a Windows Update.",

    notes:
      "Puede desinstalarse posteriormente desde Agregar o quitar programas si ya no se necesita.",

    author: "Legacy Update Team",

    details: [
      {
        title: "Objetivo",
        description: "Función principal.",
        items: [
          "Restaurar Windows Update.",
          "Descargar actualizaciones.",
          "Instalar componentes antiguos.",
          "Recuperar soporte de actualización.",
        ],
      },

      {
        title: "Sistemas Compatibles",
        description: "Versiones soportadas.",
        items: [
          "Windows 2000",
          "Windows XP",
          "Windows Vista",
          "Windows 7",
          "Windows 8.1",
          "Windows Server 2012",
        ],
      },

      {
        title: "Instalación",
        description: "Proceso básico.",
        items: [
          "Descargar instalador.",
          "Ejecutar Legacy Update.",
          "Seguir instrucciones.",
          "Finalizar instalación.",
        ],
      },

      {
        title: "Actualizaciones",
        description: "Qué permite obtener.",
        items: [
          "Actualizaciones de seguridad.",
          "Actualizaciones recomendadas.",
          "Controladores compatibles.",
          "Componentes de Microsoft.",
        ],
      },

      {
        title: "Funcionamiento",
        description: "Proceso descrito en el tutorial.",
        items: [
          "Instalar Legacy Update.",
          "Buscar actualizaciones.",
          "Descargar automáticamente.",
          "Esperar la instalación.",
        ],
      },

      {
        title: "Desinstalación",
        description: "Eliminar la herramienta.",
        items: [
          "Agregar o quitar programas.",
          "Panel de Control.",
          "Desinstalar Legacy Update.",
          "Reinicio opcional.",
        ],
      },

      {
        title: "Ventajas",
        description: "Beneficios principales.",
        items: [
          "Mantener sistemas antiguos.",
          "Recuperar Windows Update.",
          "Instalación sencilla.",
          "Automatización de actualizaciones.",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "Requiere conexión a Internet.",
          "Depende de los servidores disponibles.",
          "Pensado para sistemas antiguos.",
          "Útil para restauraciones y equipos retro.",
        ],
      },
    ],
  },
},
// WinDirStat
{
  console: "Complementos",
  name: "WinDirStat",
  image: "img/Complementos/windirstat.png",

  description:
    "Herramienta gratuita para analizar el espacio utilizado en discos duros y unidades de almacenamiento mediante gráficos visuales y estadísticas detalladas.",

  website: "https://windirstat.net/",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/OYhWhAYC#Ls2qmixD1JRJXdMfaptIwA",
    },
  ],

  guide: {
    function:
      "Analizar el uso del espacio en discos duros, SSD y unidades externas para localizar archivos y carpetas que ocupan más almacenamiento.",

    compatibility: {
      Windows: "✅ Compatible",
      HDD: "✅ Compatible",
      SSD: "✅ Compatible",
      USB: "✅ Compatible",
    },

    requirements: [
      "Windows",
      "WinDirStat",
      "Permisos de lectura del disco",
    ],

    installation: [
      "Descargar WinDirStat.",
      "Ejecutar el instalador.",
      "Completar la instalación.",
      "Abrir la aplicación.",
    ],

    usage:
      "Seleccionar una unidad o disco para escanear y visualizar gráficamente qué archivos ocupan más espacio.",

    notes:
      "Los bloques más grandes representan los archivos que consumen más almacenamiento.",

    author: "WinDirStat Team",

    details: [
      {
        title: "Instalación",
        description: "Primeros pasos.",
        items: [
          "Descargar WinDirStat.",
          "Ejecutar instalador.",
          "Instalar aplicación.",
          "Abrir como administrador.",
        ],
      },

      {
        title: "Escaneo",
        description: "Análisis de unidades.",
        items: [
          "Seleccionar disco.",
          "Seleccionar partición.",
          "Seleccionar carpeta.",
          "Iniciar análisis.",
        ],
      },

      {
        title: "Visualización",
        description: "Resultados obtenidos.",
        items: [
          "Mapa gráfico.",
          "Bloques de colores.",
          "Tamaño de archivos.",
          "Jerarquía de carpetas.",
        ],
      },

      {
        title: "Archivos Grandes",
        description: "Identificación rápida.",
        items: [
          "Bloques más grandes.",
          "Archivos que consumen espacio.",
          "Detección visual.",
          "Análisis rápido.",
        ],
      },

      {
        title: "Información Mostrada",
        description: "Datos disponibles.",
        items: [
          "Tamaño de carpetas.",
          "Tamaño de archivos.",
          "Porcentaje utilizado.",
          "Distribución del almacenamiento.",
        ],
      },

      {
        title: "Limpieza de Disco",
        description: "Optimización.",
        items: [
          "Eliminar archivos innecesarios.",
          "Liberar espacio.",
          "Ordenar almacenamiento.",
          "Identificar desperdicio de espacio.",
        ],
      },

      {
        title: "Ventajas",
        description: "Características principales.",
        items: [
          "Gratuito.",
          "Interfaz visual.",
          "Análisis detallado.",
          "Fácil identificación de archivos grandes.",
        ],
      },

      {
        title: "Casos de Uso",
        description: "Situaciones habituales.",
        items: [
          "Disco lleno.",
          "Limpieza del sistema.",
          "Análisis de almacenamiento.",
          "Detección de archivos olvidados.",
        ],
      },
    ],
  },
},
];