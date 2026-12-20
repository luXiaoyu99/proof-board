# Proof Board

<img src="../src/assets/icon.svg" alt="Proof Board icon" width="112">

[English](../../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?logo=javascript&logoColor=black)
![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-339933?logo=nodedotjs&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8)
[![CI](https://github.com/luXiaoyu99/proof-board/actions/workflows/ci.yml/badge.svg)](https://github.com/luXiaoyu99/proof-board/actions/workflows/ci.yml)
[![License MIT](https://img.shields.io/badge/License-MIT-22A669)](../../LICENSE)

Crea tableros de revisión de imágenes con comentarios por coordenadas. Todo se ejecuta en tu navegador.

![Captura de Proof Board](images/preview.jpg)

## Qué incluye

- **Comentarios con marcadores**: escribe los comentarios en CSV (`x,y,text`), donde `x` e `y` son porcentajes desde el borde izquierdo y el superior (0–100). Cada comentario se convierte en un marcador numerado sobre la imagen.
- **Una versión verificable**: el tablero muestra el SHA-256 del archivo de imagen, así todos comprueban que revisan la misma versión.
- **Dos archivos para compartir**: `proof.html` (tablero autónomo con marcadores y lista de comentarios) y `proof.json` (nombre de versión, hash de la imagen, comentarios).
- **Imágenes**: PNG, JPEG, WebP o GIF de hasta 20 MiB; hasta 10.000 filas de comentarios.
- **Solo local**: no se sube nada. Guardar un proyecto en este navegador es opcional y solo ocurre cuando lo pides.
- **Cómodo**: inglés, ruso y español; tema claro, oscuro o del sistema; se puede instalar y funciona sin conexión.

## Inicio rápido

Solo hace falta Node.js 22+; no hay nada que instalar.

- Windows: doble clic en `app\command\Start.cmd`
- macOS: doble clic en `app/command/Start.command` o `sh app/command/start.sh`
- Cualquier sistema con `make`: `make start`

Abre <http://127.0.0.1:8813/> o pulsa `O` en la ventana del lanzador para abrirla en el navegador predeterminado.

La aplicación es estática: `index.html` está en la raíz del repositorio, así que GitHub Pages puede publicarla directamente desde la rama `main` (Settings → Pages → Deploy from a branch → `main` / root).

## Formato de los comentarios

```csv
x,y,text
25,30,Aclarar el titular
70,75,Agrandar el botón
```

`x` es la distancia desde el borde izquierdo e `y` desde el superior, ambas en porcentaje. Si el texto lleva comas, ponlo entre comillas.

## Configuración

| Ajuste | Valor por defecto | Notas |
|---|---|---|
| `PORT` | `8813` | Puerto libre del servidor local |
| Tamaño de imagen | 20 MiB | PNG, JPEG, WebP, GIF |
| CSV | 4 millones de caracteres, 10.000 filas | |

## Desarrollo

```text
index.html  sw.js  README.md  LICENSE  Makefile   entrada web, service worker (debe estar en la raíz), documentación
app/
  command/   lanzadores (Start.cmd, Start.bat, Start.command, start.sh) y clean.mjs
  server/    servidor local y ayuda para abrir el navegador
  src/       la aplicación web: js/, css/, assets/ (iconos), manifest
  tests/     pruebas de Node.js
  docs/      traducciones, captura, notas
```

```sh
make test        # todas las pruebas (Node.js 22+)
make clean       # lista cachés y registros; make clean-apply los borra
```

## Licencia

[MIT](../../LICENSE)
