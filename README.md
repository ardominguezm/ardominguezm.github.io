# Andy Domínguez-Monterroza · Web académica

[Ver portada](https://ardominguezm.github.io/) · [Abrir editor](https://ardominguezm.github.io/academia/editor.html) · [Revisar publicación](https://github.com/ardominguezm/ardominguezm.github.io/actions/workflows/deploy.yml)

## Actualizar el contenido sin programar

1. Pulsa **+ News**, **+ Paper**, **+ Project**, **+ Talk**, **+ Course** o **+ Work** junto al título en la web. Se abre un borrador con una entrada nueva. Para crear otra página en el menú, usa **+ Section** al pie de la web o **+ Nueva sección** en el editor. Para editar entradas existentes abre el **editor** sin pulsar +. Trabaja en una sola pestaña por actualización para no sobrescribir un borrador con otro. Elige Perfil, Noticias, Publicaciones, Trabajos destacados, Investigación, Docencia o Charlas.
2. Edita el texto en inglés. Para una noticia nueva, pulsa **+ Noticia**, escribe la fecha visible (por ejemplo, Dec 2026), el texto y, si procede, el enlace completo. Usa Subir o Bajar para definir el orden. Guarda la entrada más reciente arriba.
3. En Publicaciones introduce el DOI sin el prefijo de URL. Si quieres que un artículo aparezca también en portada, crea una entrada en Trabajos destacados con su enlace completo de DOI.
4. Pulsa **Descargar contenido.json**. Si el navegador agregó un número, renombra el archivo a **contenido.json**. Los cambios se mantienen solo en la pestaña hasta la descarga.
5. [Sube contenido.json a la carpeta correcta](https://github.com/ardominguezm/ardominguezm.github.io/upload/main/static/academia). Arrastra solo ese archivo, revisa los cambios, escribe un resumen y elige **Commit changes** en main. El editor es público y no solicita credenciales. Solo GitHub autoriza la publicación. No subas información privada.
6. Espera a que termine [Deploy website to GitHub Pages](https://github.com/ardominguezm/ardominguezm.github.io/actions/workflows/deploy.yml). Abre la web y actualiza con Ctrl+F5. Si hay un error, revisa el paso en rojo y la última versión de contenido.json.

También puedes [editar el JSON en GitHub](https://github.com/ardominguezm/ardominguezm.github.io/edit/main/static/academia/contenido.json). Mantén las comillas, corchetes y comas. El contenido usa texto plano. Los enlaces admiten https://, mailto: y anclas como #talks.

## Foto, CV y diseño

- **Foto**. [Sube valencia.png](https://github.com/ardominguezm/ardominguezm.github.io/upload/main/static/academia) con el mismo nombre y formato vertical. Si cambia la escena, actualiza también el texto alternativo en static/academia/app.js.
- **CV**. [Descarga el fuente LaTeX](Andy_CV.tex), edítalo en Overleaf y compila con pdfLaTeX. [Sube el PDF como resume.pdf](https://github.com/ardominguezm/ardominguezm.github.io/upload/main/static/uploads). Actualiza también Andy_CV.tex en la raíz. El PDF y el perfil web se actualizan por separado.
- **Diseño**. La portada se genera con layouts/home.html. La navegación, los perfiles externos y la figura de Vietoris–Rips están en static/academia/app.js. El contenido anterior de Hugo se conserva para los enlaces antiguos.

## Deshacer cambios

Para corregir una edición, busca la última versión correcta en el [historial del contenido](https://github.com/ardominguezm/ardominguezm.github.io/commits/main/static/academia/contenido.json), descarga el archivo de esa versión y vuelve a subirlo a main. Para recuperar el diseño anterior consulta la [rama de respaldo](https://github.com/ardominguezm/ardominguezm.github.io/tree/respaldo-hugo-b4b352a). Puedes revertir el commit del rediseño con git revert desde una copia actualizada de main y publicar con git push. Conserva primero cualquier edición posterior que quieras mantener.
