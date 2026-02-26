# 📚 GUÍA COMPLETA - Cómo Usar tu Página Web CGPSG

## ✅ PASO 1: Verificar la Estructura

Tu página web está lista en la carpeta:
```
c:\PAGINA WEB CGPSG
```

Verifica que existan estas carpetas:
- ✓ `css/` - Estilos
- ✓ `js/` - Funcionalidades
- ✓ `pages/` - Páginas adicionales
- ✓ `img/` - Imágenes

---

## ✅ PASO 2: Abrir la Página en Visual Studio Code

### 2.1 Abre Visual Studio Code
1. Abre VS Code
2. `File` → `Open Folder`
3. Selecciona `c:\PAGINA WEB CGPSG`
4. Click en `Select Folder`

### 2.2 Instala "Live Server" (Opcional pero Recomendado)
1. En VS Code, ve a `Extensions` (Ctrl+Shift+X)
2. Busca `Live Server`
3. Instala la de **Ritwick Dey**

---

## ✅ PASO 3: Ver la Página

### Opción A: Con Live Server (Recomendado)
1. Click derecho en `index.html`
2. Selecciona `Open with Live Server`
3. Tu navegador se abrirá automáticamente

### Opción B: Abrir en Navegador
1. Click derecho en `index.html`
2. Selecciona `Open with...`
3. Selecciona tu navegador favorito

### Opción C: Con Servidor Local
**Windows PowerShell:**
```powershell
cd "c:\PAGINA WEB CGPSG"
python -m http.server 8000
```
Luego abre: `http://localhost:8000`

---

## ✅ PASO 4: Personalizar la Página

### 4.1 Cambiar Información de Contacto

Abre todos los archivos `.html` y busca:
- `info@cgpsg.mx` → Cambia tu email
- `+52 (XX) XXXX-XXXX` → Cambia tu teléfono
- `Ciudad de México` → Cambia tu ubicación

**Archivos a editar:**
- `index.html`
- `pages/servicios.html`
- `pages/ventajas.html`
- `pages/contacto.html`
- `pages/portfolio.html`

### 4.2 Cambiar el Logo y Nombre

En **todos los archivos HTML**, busca:
```html
<div class="logo">
    <h1>CGPSG</h1>
    <p class="logo-subtitle">Gestoría de Licitaciones</p>
</div>
```

Cambia a:
```html
<div class="logo">
    <h1>TU EMPRESA</h1>
    <p class="logo-subtitle">Tu eslogan</p>
</div>
```

### 4.3 Cambiar Colores

Abre `css/styles.css` y busca:
```css
:root {
    --primary-color: #003366;      /* Azul principal */
    --secondary-color: #0066cc;    /* Azul secundario */
    --accent-color: #ff6b35;       /* Naranja */
}
```

Cambia los códigos de color hexadecimal

### 4.4 Agregar Imágenes

1. Coloca tus imágenes en la carpeta `img/`
2. En los archivos HTML, busca:
```html
<img src="img/hero-placeholder.png" alt="Descripción">
```

Cambia a:
```html
<img src="img/tu-imagen.jpg" alt="Tu descripción">
```

---

## ✅ PASO 5: Editar Contenido

### 5.1 Página de Inicio (index.html)

**Cambiar título principal:**
```html
<h1>Expertos en Licitaciones Públicas y Privadas</h1>
```

**Cambiar descripción:**
```html
<p>Maximiza tus oportunidades de negocio con nuestros servicios especializados</p>
```

**Cambiar servicios destacados:**
Busca las secciones `<div class="service-card">` y cambia:
- Título (h3)
- Descripción (p)
- Ícono (i class="fas fa-...")

### 5.2 Página de Servicios (pages/servicios.html)

**Agregar/Cambiar servicios:**
1. Duplica una sección `<section class="service-detail">`
2. Cambia los textos
3. Cambia el ícono

**Cambiar paquetes:**
Busca las tarjetas `<div class="package-card">` y edita:
- Nombre del paquete
- Lista de características
- Precio

### 5.3 Página de Contacto (pages/contacto.html)

**Cambiar información de contacto:**
Busca la sección `.contact-info-grid` y actualiza:
- Teléfono
- Email
- Ubicación
- Horario

### 5.4 Página de Portfolio (pages/portfolio.html)

**Agregar más casos de éxito:**
1. Duplica un `<div class="portfolio-card">`
2. Cambia:
   - Título del proyecto
   - Badges (tipo de licitación, sector)
   - Información (montos, duración)
   - Descripción
   - Resultados

---

## ✅ PASO 6: Conectar el Formulario de Contacto

El formulario actualmente muestra un mensaje de éxito.

### Opción A: Usar Formspree (Gratis y Fácil)

1. Ve a https://formspree.io/
2. Crea una cuenta
3. Crea un nuevo formulario
4. En `pages/contacto.html`, busca:
```html
<form id="contactForm" class="contact-form" onsubmit="handleFormSubmit(event, 'contactForm')">
```

Cambia a:
```html
<form action="https://formspree.io/f/TU_CODIGO_AQUI" method="POST">
```

### Opción B: Usar Netlify (Si hosteas en Netlify)

1. Deploy el sitio a Netlify
2. Habilita "Form notifications"
3. El formulario funcionará automáticamente

### Opción C: Usar un Backend Personalizado

Desarrolla un servidor con:
- Node.js + Express
- Python + Flask
- PHP
- Etc.

---

## ✅ PASO 7: Publicar la Página

### Opción A: Netlify (Recomendado - Gratis)

1. Ve a https://netlify.com/
2. Crea una cuenta con GitHub
3. Conecta tu repositorio
4. Netlify desplegará automáticamente
5. Tu sitio estará en: `https://midominio.netlify.app`

### Opción B: Vercel

1. Ve a https://vercel.com/
2. Conecta tu repositorio
3. Vercel desplegará automáticamente
4. Tu sitio estará listo en minutos

### Opción C: Hosting Tradicional

1. Sube toda la carpeta a tu hosting (FTP)
2. Asegúrate que `index.html` esté en la raíz
3. Configura el dominio
4. ¡Listo!

### Opción D: Comprar Dominio

En cualquiera de estas plataformas:
- GoDaddy
- Namecheap
- Contratarhost
- Registro.mx

---

## 🎯 FUNCIONALIDADES INCLUIDAS

### ✓ Navegación
- Menú sticky (se queda arriba al scroll)
- Menú hamburguesa en móvil
- Enlaces internos rápidos

### ✓ Animaciones
- Fade in al scroll
- Hover effects
- Transiciones suaves
- Contador animado en estadísticas

### ✓ Formulario
- Validación de campos
- Validación de email
- Validación de teléfono
- Mensaje de error visual

### ✓ Responsive
- 100% funcional en móvil
- Optimizado para tablet
- Desktop perfecto

### ✓ Rendimiento
- Carga rápida
- Optimizado para SEO
- Iconos con Font Awesome

---

## 🚀 CHECKLIST FINAL ANTES DE PUBLICAR

- [ ] Cambié teléfono y email
- [ ] Cambié nombre de empresa
- [ ] Cambié colores corporativos
- [ ] Agregué imágenes propias
- [ ] Edité contenido de servicios
- [ ] Edité casos de éxito (portfolio)
- [ ] Cambié información de contacto
- [ ] Probé el formulario
- [ ] Probé en móvil
- [ ] Probé en diferentes navegadores
- [ ] Conecté formulario a un servicio
- [ ] Publiqué en un hosting
- [ ] Configuré dominio personalizado

---

## 💡 TIPS Y TRUCOS

### Buscar y Reemplazar Rápido en VS Code
1. Presiona `Ctrl+H`
2. Ingresa lo que buscas
3. Ingresa el reemplazo
4. Click en "Replace All"

**Ejemplo:**
- Buscar: `info@cgpsg.mx`
- Reemplazar: `tu@email.com`

### Previsualizar Cambios
- Con Live Server: Los cambios se ven automáticamente
- Sin Live Server: Presiona `F5` en el navegador para recargar

### Iconos Disponibles
Busca en https://fontawesome.com/icons
- Usa nombres como: `fa-briefcase`, `fa-rocket`, `fa-chart-line`

### Códigos de Color
Generador: https://htmlcolorcodes.com/

---

## ❓ PREGUNTAS FRECUENTES

**P: ¿Puedo cambiar el diseño?**
R: Sí, edita `css/styles.css` con cuidado

**P: ¿Cómo agrego una página nueva?**
R: Copia `index.html`, renómbrala, edita contenido y agrega el link en el menú

**P: ¿El sitio es seguro?**
R: Sí, es HTML/CSS/JavaScript estándar. Sin dependencias problemáticas

**P: ¿Puedo usar este sitio para otro negocio?**
R: Sí, es tuyo. Solo cambia colores y contenido

**P: ¿Necesito conocimientos técnicos avanzados?**
R: No, solo básicos de HTML/CSS. Todo está comentado

---

## 📞 SOPORTE

Si necesitas ayuda:
1. Revisa el archivo README.md
2. Abre la consola (F12) para ver errores
3. Busca en Google el error que ves
4. Contacta a un desarrollador web

---

**¡Felicidades, tu página web profesional está lista!** 🎉

Ahora es hora de personalizarla y publicarla.
