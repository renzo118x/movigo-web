# MoviGo — sitio web

Sitio público de MoviGo (plataforma B2B de fleet sharing corporativo), exportado desde el diseño de Claude a HTML/CSS/JS estático para poder publicarse en cualquier hosting (GitHub Pages, GoDaddy, etc.).

## Páginas

- `index.html` — Home
- `nosotros.html` — Misión, visión y valores
- `como-funciona.html` — Cómo funciona (anfitriones, empresas clientes, administradores)
- `contacto.html` — Formulario de solicitud de acceso

## Estructura

- `css/styles.css` — estilos compartidos (hover states, modal de login)
- `js/main.js` — lógica del modal "Iniciar sesión"

## Publicar con GitHub Pages

1. En GitHub, ve a **Settings → Pages**.
2. En "Source", selecciona la rama `main` y la carpeta `/ (root)`.
3. Guarda. GitHub publicará el sitio en `https://<usuario>.github.io/movigo-web/`.

## Conectar el dominio de GoDaddy

1. En GitHub Pages, agrega el dominio personalizado (ej. `www.movigo.com`) en **Settings → Pages → Custom domain**.
2. En GoDaddy, en el DNS del dominio, agrega:
   - Un registro **CNAME** para `www` apuntando a `<usuario>.github.io`.
   - Registros **A** para el dominio raíz (`@`) apuntando a las IPs de GitHub Pages:
     185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
3. Espera la propagación DNS (puede tardar hasta 24 h) y activa "Enforce HTTPS" en GitHub Pages.

## Nota sobre "Iniciar sesión"

El botón de login es un placeholder: muestra un modal informativo ("Conexión con la plataforma de invoices — próximamente"). Se conectará a la plataforma de invoicing de MoviGo cuando esta tenga una URL pública.
