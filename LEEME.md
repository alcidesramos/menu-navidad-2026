# Votación del Menú de Navidad 🎄

Página web donde la familia elige su nombre, vota por cada categoría del menú,
ve cómo va la votación en vivo y quién votó qué. Cada uno puede cambiar su voto.

## Archivos
- `index.html`, `styles.css`, `app.js` – la página (no hace falta tocarlos).
- `menu.js` – **aquí se edita todo**: nombres de la familia, categorías y platos.
- `fotos/` – fotos de cada plato (proteinas, acompanantes, ensaladas...).
- `firebase-config.js` – la llave de Firebase (paso 1).
- `reglas-firebase.json` – reglas de seguridad de la base de datos (paso 1).

## Probar en el PC (modo prueba)
Abre `index.html` con doble clic o, mejor, en una terminal dentro de esta carpeta:
`python -m http.server 8000` y entra a http://localhost:8000. Sin Firebase,
los votos solo quedan en ese navegador.

## Añadir platos o categorías
En `menu.js`:
- Plato nuevo: copia una línea `{ nombre: "...", foto: "fotos/.../archivo.jpg" }`.
- Categoría nueva (pasabocas, postres): copia un bloque `{ id, titulo, emoji, multiple, opciones }`.
  `multiple: true` = pueden elegir varios; `false` = solo uno.
- Nombres: edita la lista `nombres`.

## Paso 1 – Firebase (votos en tiempo real, gratis)
1. Entra a https://console.firebase.google.com con tu cuenta de Google → **Agregar proyecto**
   (por ejemplo `menu-navidad`; Google Analytics no hace falta).
2. Menú **Compilación → Realtime Database → Crear base de datos** → ubicación por defecto →
   **Comenzar en modo bloqueado**.
3. Pestaña **Reglas**: borra lo que hay, pega el contenido de `reglas-firebase.json` y **Publicar**.
4. ⚙️ **Configuración del proyecto → Tus apps → icono `</>` (Web)** → registra la app
   (sin Hosting). Copia los valores de `firebaseConfig` en `firebase-config.js`.
   Revisa que `databaseURL` quede lleno (si no, cópialo de la parte de arriba de Realtime Database).

## Paso 2 – Publicar en GitHub Pages
1. En https://github.com/new crea un repositorio (por ejemplo `menu-navidad-xxxx`, con un nombre
   difícil de adivinar). GitHub Pages gratis requiere que el repositorio sea **público**,
   pero solo quien tenga el enlace llegará a la página (no aparece en buscadores).
2. **Add file → Upload files** y arrastra todo el contenido de esta carpeta (incluida `fotos`).
3. **Settings → Pages → Branch: main / (root) → Save**. En 1–2 minutos aparece el enlace
   `https://TU-USUARIO.github.io/menu-navidad-xxxx/` para mandarlo por WhatsApp a la familia.

## Reiniciar la votación
En Firebase → Realtime Database → Datos, borra el nodo `votos`.
