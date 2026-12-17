const pcGames = [
// Battle.net
{
  console: "Games",
  name: "Battle.net",
  image: "img/Games/battlenet.jpg",

  description:
    "Plataforma de videojuegos de Blizzard Entertainment que permite descargar, instalar y actualizar juegos, gestionar bibliotecas digitales y comunicarse con amigos.",

  website: "https://download.battle.net/es-es/desktop",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/HZQjgQbL#MZqKtx0cH_PGbHjY5q-osA",
    },
  ],
},
// EA app
{
  console: "Games",
  name: "EA app",
  image: "img/Games/ea-app.jpg",

  description:
    "Plataforma de videojuegos de Electronic Arts que permite comprar, descargar, instalar y actualizar juegos de EA, además de gestionar la biblioteca y conectar con amigos.",

  website: "https://www.ea.com/es-es/ea-app",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/HB4jRKqb#dIRNFpbOQtWPIue9Wbzz-g",
    },
  ],
},
// Steam
{
  console: "Games",
  name: "Steam",
  image: "img/Games/steam.jpg",

  description:
    "Plataforma de distribución digital de videojuegos desarrollada por Valve que permite comprar, descargar, instalar y actualizar juegos, gestionar bibliotecas y acceder a funciones de comunidad.",

  website: "https://store.steampowered.com/",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/mcRjDCYK#cTwh_2AiE06BcNYxOZ3Mbg",
    },
  ],
},
// Emuladores para Windows
{
  console: "Games",
  name: "Emuladores para Windows",
  image: "img/Games/emuladores-pc.jpg",

  description:
    "Guía con emuladores para Windows que permite ejecutar juegos y aplicaciones de Android, Nintendo Switch, consolas retro y otros sistemas en un ordenador.",

  website: null,

  downloads: [
    {
      name: "Mirror MEGA (bluestacks)",
      url: "https://mega.nz/folder/XF4SwJ6B#LQ0SVHI9kNv5Nkh2V5lazw",
    },
    {
      name: "WEB Oficial (bluestacks)",
      url: "https://www.bluestacks.com/es/index.html",
    },
    {
      name: "Mirror MEGA (Nintendo Switch)",
      url: "https://mega.nz/folder/HFpmXYTS#z1J30kCCDyONeW5Dsp3Z0A",
    },
    {
      name: "Mirror MEGA (RetroArch)",
      url: "https://mega.nz/folder/3QZEzAhB#ZsvRQN2ePiC2-sMBFQ6e_Q",
    },
    {
      name: "WEB Oficial (RetroArch)",
      url: "https://www.retroarch.com/",
    },
    {
      name: "Mirror MEGA (RetroBat)",
      url: "https://mega.nz/folder/rFZWjBSB#hqNEfW6px8DTC-stYz8sqg",
    },
    {
      name: "WEB Oficial (RetroBat)",
      url: "https://www.retrobat.org/es/descargar/",
    },
  ],

  guide: {
    function:
      "Presenta diferentes opciones de emulación para Windows, desde sistemas Android hasta consolas retro y Nintendo Switch.",

    compatibility: {
      Windows10: "✅ Compatible",
      Windows11: "✅ Compatible",
    },

    requirements: [
      "Windows",
      "Hardware compatible",
      "Emulador correspondiente",
    ],

    installation: [
      "Seleccionar el emulador deseado.",
      "Descargar la versión adecuada.",
      "Instalar o descomprimir el programa.",
      "Configurar controles y opciones necesarias.",
    ],

    usage:
      "Permite ejecutar aplicaciones o juegos de otros sistemas utilizando software de emulación.",

    notes:
      "Cada emulador posee requisitos y configuraciones diferentes dependiendo del sistema que emule.",

    details: [
      {
        title: "Android",
        description: "Emulación de Android.",
        items: [
          "BlueStacks",
          "Aplicaciones Android",
          "Juegos Android",
          "Compatibilidad con teclado y ratón",
        ],
      },

      {
        title: "Nintendo Switch",
        description: "Emulación de Nintendo Switch.",
        items: [
          "Ryujinx",
          "Yuzu",
          "Juegos de Switch",
          "Configuraciones avanzadas",
        ],
      },

      {
        title: "RetroArch",
        description: "Emulación retro.",
        items: [
          "Libretro",
          "Multiplataforma",
          "Múltiples núcleos",
          "Código abierto",
        ],
      },

      {
        title: "RetroBat",
        description: "Frontend de emulación.",
        items: [
          "EmulationStation",
          "Biblioteca unificada",
          "Interfaz amigable",
          "Gran personalización",
        ],
      },

      {
        title: "Categorías Disponibles",
        description: "Sistemas incluidos.",
        items: [
          "Android",
          "Nintendo Switch",
          "Consolas retro",
          "Multisistema",
        ],
      },

      {
        title: "Ventajas",
        description: "Beneficios de la emulación.",
        items: [
          "Compatibilidad con múltiples plataformas.",
          "Uso de mandos USB y Bluetooth.",
          "Mejoras gráficas en algunos sistemas.",
          "Guardado rápido y configuraciones avanzadas.",
        ],
      },

      {
        title: "Emuladores Destacados",
        description: "Programas incluidos en el tutorial.",
        items: [
          "BlueStacks",
          "Ryujinx",
          "Yuzu",
          "RetroArch",
          "RetroBat",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "Los requisitos varían según el emulador.",
          "Algunos sistemas requieren hardware potente.",
          "RetroArch utiliza núcleos para cada consola.",
          "RetroBat integra múltiples emuladores en una sola interfaz.",
        ],
      },
    ],
  },
},
];