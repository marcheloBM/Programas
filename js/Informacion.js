const pcInformacion = [
// 3DMark
{
  console: "Informacion",
  name: "3DMark",
  image: "img/Informacion/3dmark.png",
  description: "Suite de benchmarks para medir el rendimiento gráfico y de hardware del equipo mediante pruebas exigentes de CPU y GPU.",
  website: "https://benchmarks.ul.com/3dmark",
  downloads: [],
},
// AIDA64
{
  console: "Informacion",
  name: "AIDA64",
  image: "img/Informacion/aida64.webp",
  description: "Herramienta de información, auditoría y diagnóstico que muestra datos detallados del hardware y software del sistema.",
  website: "https://www.aida64.com/",
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/7doFSThB#koAlqDCblPOlyuPArTBl2Q",
    },
  ],
},
// Cinebench
{
  console: "Informacion",
  name: "Cinebench",
  image: "img/Informacion/cinebench.jpg",
  description: "Benchmark utilizado para medir el rendimiento del procesador mediante pruebas de renderizado basadas en Cinema 4D.",
  website: "https://www.maxon.net/",
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/GYh3XYAT#VLPDC8nSeg-hLLdLLU9_sQ",
    },
  ],
},
// Core Temp
{
  console: "Informacion",
  name: "Core Temp",
  image: "img/Informacion/coretemp.jpg",
  description: "Monitor de temperatura para procesadores que muestra la temperatura individual de cada núcleo en tiempo real.",
  website: "https://www.alcpu.com/CoreTemp/",
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/rFxh3CxJ#KpV2__nXtRB4-oZIKuK_vQ",
    },
  ],
},
// HWMonitor
{
  console: "Informacion",
  name: "HWMonitor",
  image: "img/Informacion/hwmonitor.jpg",
  description: "Aplicación de monitorización desarrollada por CPUID para supervisar temperaturas, voltajes y velocidades de ventiladores.",
  website: "https://www.cpuid.com/",
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/PAhhDahR#K2QM9K99RM_2Jt7SE4kdtA",
    },
  ],
},
// CPU-Z
{
  console: "Informacion",
  name: "CPU-Z",
  image: "img/Informacion/cpu-z.jpg",
  description: "Herramienta que muestra información detallada sobre CPU, memoria, placa base y componentes principales del sistema.",
  website: "https://www.cpuid.com/softwares/cpu-z.html",
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/TQQG3ILA#jBvbVj0FP94n8UWXSLgrEQ",
    },
  ],
},
// CrystalDiskInfo
{
  console: "Informacion",
  name: "CrystalDiskInfo",
  image: "img/Informacion/crystaldiskinfo.jpg",
  description: "Monitoriza el estado SMART de discos HDD y SSD para detectar posibles fallos antes de perder información.",
  website: "https://crystalmark.info/",
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/TEJjxKRY#g16bK-lj5kt8O2qEvRkztw",
    },
  ],
},
// HWiNFO
{
  console: "Informacion",
  name: "HWiNFO",
  image: "img/Informacion/hwinfo.jpg",
  description: "Herramienta avanzada de diagnóstico y monitorización capaz de mostrar sensores y estadísticas en tiempo real.",
  website: "https://www.hwinfo.com/",
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/6dRwHbRS#vsTx-HnhYzwmvuw1BBi74Q",
    },
  ],
},
// MemTest64
{
  console: "Informacion",
  name: "MemTest64",
  image: "img/Informacion/memtest64.jpg",
  description: "Utilidad para comprobar la memoria RAM en busca de errores de hardware sin necesidad de reiniciar el sistema.",
  website: null,
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/uYZzRJjB#eb9do8LVRxtSE2hvRktm4g",
    },
  ],
},
// PassMark Performance Test
{
  console: "Informacion",
  name: "PassMark Performance Test",
  image: "img/Informacion/passmark-performance-test.jpg",
  description: "Aplicación de benchmarking que evalúa CPU, memoria, gráficos, discos y rendimiento general del equipo.",
  website: "https://www.passmark.com/",
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/XdZTwIpQ#k9DDr2PERdD9gTLDpVFzHA",
    },
  ],
},
// PCMark 10
{
  console: "Informacion",
  name: "PCMark 10",
  image: "img/Informacion/pcmark10.jpg",
  description: "Benchmark diseñado para medir el rendimiento global del sistema mediante escenarios de uso cotidiano.",
  website: "https://benchmarks.ul.com/pcmark10",
  downloads: [],
},
// Prime95
{
  console: "Informacion",
  name: "Prime95",
  image: "img/Informacion/prime95.jpg",
  description: "Herramienta muy utilizada para pruebas de estabilidad y estrés del procesador y memoria.",
  website: "https://www.mersenne.org/download/",
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/jYJBjQiQ#wgczF4ffVSSoWVXQE9C2-g",
    },
  ],
},
// RealTemp
{
  console: "Informacion",
  name: "RealTemp",
  image: "img/Informacion/realtemp.jpg",
  description: "Monitor especializado en la temperatura de procesadores Intel y la distancia hasta el límite térmico.",
  website: null,
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/fdRwQIQI#UC_0JD1sGHgiJq_GQes03Q",
    },
  ],
},
// System Monitor II
{
  console: "Informacion",
  name: "System Monitor II",
  image: "img/Informacion/system-monitor-ii.jpg",
  description: "Gadget de escritorio que muestra uso de CPU, memoria RAM y otra información del sistema en tiempo real.",
  website: null,
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/zAJHXI4B#CQH0yfatPnU1yvihsFqykg",
    },
  ],
},
// Speccy
{
  console: "Informacion",
  name: "Speccy",
  image: "img/Informacion/speccy.jpg",
  description: "Aplicación que muestra especificaciones detalladas del hardware y software instalado en el ordenador.",
  website: "https://www.ccleaner.com/speccy",
  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/CAhGEDjZ#UgvCDxD7AlFlSUI9PMB29A",
    },
  ],
}
];