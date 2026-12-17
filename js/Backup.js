const pcBackup = [
// AOMEI Backupper
{
  console: "Backup",
  name: "AOMEI Backupper",
  image: "img/Backup/aomei-backupper.png",

  description:
    "Software de copia de seguridad y recuperación que permite crear respaldos de archivos, particiones, discos completos y del sistema operativo.",

  website: "https://www.ubackup.com/",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/DQQHDCzY#Q3phWTeb1IWDASld2k3PRA",
    },
  ],
},
// Cobian Backup
{
  console: "Backup",

  name: "Cobian Backup",

  image: "img/Backup/cobian-backup.jpg",

  description:
    "Herramienta gratuita para programar copias de seguridad automáticas de archivos y carpetas en discos locales, unidades externas y ubicaciones de red.",

  website: "https://www.cobiansoft.com/cobianbackup.html",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/PQRmmbDD#_7h7s_ED3EIfOSalVIgNcw",
    },
  ],
},
// EaseUS Todo Backup Free
{
  console: "Backup",

  name: "EaseUS Todo Backup Free",

  image: "img/Backup/easeus-todo-backup.jpg",

  description:
    "Solución de respaldo y recuperación que permite proteger archivos, sistemas, particiones y discos mediante copias de seguridad programadas.",

  website: "https://es.easeus.com/landing/newsletter-download.html?tbfree",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/uYxFwIQC#3J51uOArmqpn7x22fHrrxw",
    },
  ],
},
// FreeFileSync
{
  console: "Backup",
  name: "FreeFileSync",
  image: "img/Backup/freefilesync.jpg",

  description:
    "Software gratuito para sincronizar carpetas y crear copias de seguridad. Detecta diferencias entre carpetas de origen y destino para transferir únicamente los cambios necesarios.",

  website: "https://freefilesync.org/",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/PQQyQCxL#iCshnFiffePjfcfys3NK9g",
    },
  ],

  guide: {
    function:
      "Comparar, sincronizar y respaldar carpetas de forma automática o manual utilizando distintos métodos de sincronización.",

    compatibility: {
      Windows: "✅ Compatible",
      Backup: "✅ Compatible",
      Sincronización: "✅ Compatible",
    },

    requirements: [
      "Windows",
      "FreeFileSync",
      "Carpetas de origen y destino",
    ],

    installation: [
      "Descargar FreeFileSync.",
      "Ejecutar FreeFileSync_xx.x_Windows_Setup.",
      "Completar la instalación.",
      "Abrir el programa.",
    ],

    usage:
      "Permite crear tareas de sincronización para mantener carpetas y copias de seguridad actualizadas automáticamente.",

    notes:
      "Las configuraciones de sincronización pueden guardarse para reutilizarlas posteriormente.",

    author: "FreeFileSync Team",

    details: [
      {
        title: "Instalación",
        description: "Primeros pasos.",
        items: [
          "Descargar la última versión.",
          "Ejecutar FreeFileSync_xx.x_Windows_Setup.",
          "Instalar el programa.",
          "Abrir FreeFileSync.",
        ],
      },

      {
        title: "Nueva Configuración",
        description: "Creación de proyectos.",
        items: [
          "Crear una nueva configuración.",
          "Seleccionar carpetas origen.",
          "Seleccionar carpetas destino.",
          "Guardar la configuración.",
        ],
      },

      {
        title: "Sincronización Bidireccional",
        description: "Mantener ambas carpetas actualizadas.",
        items: [
          "Actualiza ambos lados.",
          "Copia cambios en ambas direcciones.",
          "Ideal para trabajo continuo.",
          "Comparación de modificaciones.",
        ],
      },

      {
        title: "Sincronización Espejo",
        description: "Reflejo exacto.",
        items: [
          "Destino idéntico al origen.",
          "Elimina archivos obsoletos.",
          "Copia nuevos archivos.",
          "Ideal para respaldos.",
        ],
      },

      {
        title: "Modo Actualizar",
        description: "Copia cambios nuevos.",
        items: [
          "Solo archivos nuevos.",
          "Actualiza diferencias.",
          "No elimina contenido.",
          "Sincronización rápida.",
        ],
      },

      {
        title: "Modo Personalizado",
        description: "Configuración avanzada.",
        items: [
          "Reglas personalizadas.",
          "Filtros específicos.",
          "Control total de acciones.",
          "Configuraciones avanzadas.",
        ],
      },

      {
        title: "Funciones",
        description: "Características principales.",
        items: [
          "Comparación de carpetas.",
          "Sincronización automática.",
          "Respaldo de archivos.",
          "Transferencia de diferencias.",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "Solo transfiere cambios detectados.",
          "Reduce tiempo de copia.",
          "Ideal para respaldos periódicos.",
          "Puede guardar perfiles reutilizables.",
        ],
      },
    ],
  },
},
];