# Proof Board

<img src="../src/assets/icon.svg" alt="Proof Board icon" width="112">

[English](../../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?logo=javascript&logoColor=black)
![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-339933?logo=nodedotjs&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8)
[![CI](https://github.com/luXiaoyu99/proof-board/actions/workflows/ci.yml/badge.svg)](https://github.com/luXiaoyu99/proof-board/actions/workflows/ci.yml)
[![License MIT](https://img.shields.io/badge/License-MIT-22A669)](../../LICENSE)

Подготовка изображений к согласованию с комментариями по координатам. Всё работает в браузере.

![Скриншот Proof Board](images/preview.jpg)

## Возможности

- **Комментарии на макете**: запишите комментарии в CSV (`x,y,text`), где `x` и `y` — проценты от левого и верхнего края (0–100). Каждый комментарий становится пронумерованной меткой на изображении.
- **Проверяемая версия**: на доске указан SHA-256 файла изображения, поэтому все видят, что согласуют одну и ту же версию.
- **Два файла для передачи**: `proof.html` (самодостаточная доска с метками и списком комментариев) и `proof.json` (имя версии, хеш изображения, комментарии).
- **Изображения**: PNG, JPEG, WebP или GIF до 20 МиБ; до 10 000 строк комментариев.
- **Только локально**: ничего не отправляется. Сохранение проекта в этом браузере необязательно и выполняется только по вашему запросу.
- **Удобно**: английский, русский и испанский; светлая, тёмная или системная тема; устанавливается и работает без сети.

## Быстрый старт

Нужен только Node.js 22+, устанавливать ничего не требуется.

- Windows: двойной щелчок по `app\command\Start.cmd`
- macOS: двойной щелчок по `app/command/Start.command` или `sh app/command/start.sh`
- Любая система с `make`: `make start`

Откройте <http://127.0.0.1:8813/> или нажмите `O` в окне запуска, чтобы открыть страницу в браузере по умолчанию.

Приложение статическое: `index.html` лежит в корне репозитория, поэтому GitHub Pages публикует его прямо из ветки `main` (Settings → Pages → Deploy from a branch → `main` / root).

## Формат комментариев

```csv
x,y,text
25,30,Уточнить заголовок
70,75,Увеличить кнопку
```

`x` — расстояние от левого края, `y` — от верхнего, оба в процентах. Текст с запятыми берите в кавычки.

## Настройки

| Параметр | По умолчанию | Примечание |
|---|---|---|
| `PORT` | `8813` | Свободный порт локального сервера |
| Размер изображения | 20 МиБ | PNG, JPEG, WebP, GIF |
| CSV | 4 млн символов, 10 000 строк | |

## Разработка

```text
index.html  sw.js  README.md  LICENSE  Makefile   веб-вход, service worker (должен лежать в корне), документация
app/
  command/   скрипты запуска (Start.cmd, Start.bat, Start.command, start.sh) и clean.mjs
  server/    локальный сервер и помощник «открыть в браузере»
  src/       веб-приложение: js/, css/, assets/ (иконки), manifest
  tests/     тесты Node.js
  docs/      переводы, скриншот, заметки
```

```sh
make test        # все тесты (Node.js 22+)
make clean       # показать кэши и логи; make clean-apply удаляет их
```

## Лицензия

[MIT](../../LICENSE)
