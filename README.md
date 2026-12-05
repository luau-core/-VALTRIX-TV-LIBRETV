# VALTRIX TV

Proyecto web que combina la interfaz original de **VALTRIX TV** con el buscador, catálogo de recomendaciones, reproductor, historial, descargas y módulo de TV en directo de **LibreTV**.

## Cómo funciona

- La interfaz original está disponible en `/valtrix.html`.
- El buscador y reproductor online de LibreTV se abre en la página principal.
- El botón **BUSCAR ONLINE** de la interfaz VALTRIX lleva al buscador.
- En el buscador, el logotipo VALTRIX TV lleva de vuelta a la interfaz original.
- La interfaz es responsive y está preparada para pantallas móviles Android.

## Despliegue en Vercel

1. Importa este repositorio en Vercel.
2. Framework preset: **Next.js**.
3. Build command: `npm run build`.
4. En Environment Variables añade `PASSWORD` con una contraseña segura. Es obligatoria para proteger el acceso al servicio.
5. Despliega. El script de prebuild descarga la versión fijada de LibreTV desde su repositorio público y aplica la marca VALTRIX.

No pongas la contraseña en archivos del repositorio ni en el HTML. Configúrala únicamente en Vercel → Settings → Environment Variables.

## Configurar fuentes

LibreTV no incluye películas ni series alojadas por el proyecto. Para buscar y reproducir, abre **Ajustes → Gestión de fuentes** y añade fuentes de vídeo a las que tengas derecho de acceso. También puedes configurar fuentes IPTV propias y autorizadas.

La disponibilidad y legalidad de cada vídeo depende del proveedor que configures. VALTRIX TV no almacena ni distribuye películas.

## Desarrollo local

Requiere Node.js 20+ y Git.

```bash
npm install
npm run build
npm run dev
```

El prebuild descarga el código upstream fijado. Para desarrollo, ejecuta primero `npm run build` una vez o ejecuta `bash scripts/prepare-upstream.sh`.

## Créditos y licencia

El motor de búsqueda/reproducción se basa en [LibreTV](https://github.com/LibreSpark/LibreTV), versión fijada en el commit `ddb96fda25c3d671b9277fe2c23ec698176edc55`, licenciado bajo **AGPL-3.0-or-later**. Se conserva su licencia en `LICENSE-LIBRETV`. Los cambios de integración y marca se publican bajo los términos compatibles de la licencia AGPL. Consulta el archivo de licencia antes de redistribuir o modificar el proyecto.
