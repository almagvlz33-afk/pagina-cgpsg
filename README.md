# 🎯 CGPSG - Página Web Profesional

## Descripción

Página web profesional y moderna para CGPSG, empresa especializada en gestión de **licitaciones públicas y privadas** en México.

---

## 📁 Estructura del Proyecto

```
PAGINA WEB CGPSG/
├── index.html                 # Página principal
├── css/
│   └── styles.css            # Estilos globales (responsivos)
├── js/
│   └── script.js             # Funcionalidades y animaciones
├── pages/
│   ├── servicios.html        # Detalle de servicios
│   ├── ventajas.html         # Diferenciales y beneficios
│   ├── portfolio.html        # Casos de éxito
│   └── contacto.html         # Formulario de contacto
├── img/                       # Carpeta para imágenes (vacía)
└── README.md                 # Este archivo
```

---

## 🚀 Cómo Usar

### **Opción 1: Abrir Directamente en el Navegador**

1. Abre el archivo `index.html` directamente en tu navegador
2. La página se cargará con todos los estilos y funcionalidades

### **Opción 2: Usar un Servidor Local (Recomendado)**

#### Con Python:
```bash
cd "c:\PAGINA WEB CGPSG"
python -m http.server 8000
```
Luego abre: `http://localhost:8000`

#### Con Node.js (http-server):
```bash
npm install -g http-server
cd "c:\PAGINA WEB CGPSG"
http-server
```

#### Con Live Server en VS Code:
1. Instala la extensión "Live Server"
2. Click derecho en `index.html` → "Open with Live Server"

---

## 📄 Páginas Incluidas

| Página | Descripción |
|--------|------------|
| **index.html** | Página de inicio con servicios destacados |
| **servicios.html** | Detalle completo de 4 servicios principales |
| **ventajas.html** | Por qué elegir CGPSG, comparativas y garantías |
| **portfolio.html** | 6 casos de éxito con detalles de cada proyecto |
| **contacto.html** | Formulario de contacto e información de localización |

---

## 🎨 Características Implementadas

### ✅ Diseño Profesional
- Colores corporativos: Azul marino (#003366) y azul claro (#0066cc)
- Tipografía moderna y legible
- Espaciado profesional y equilibrado

### ✅ Responsivo
- 100% adaptado a dispositivos móviles
- Menú hamburguesa automático en móvil
- Breakpoints en 768px y 480px

### ✅ Interactividad
- Menú de navegación pegajoso (sticky)
- Animaciones suaves al scroll
- Contador animado en estadísticas
- Validación de formularios
- Botón "Volver al inicio" flotante

### ✅ SEO Friendly
- Meta tags optimizados
- Estructura HTML semántica
- Rutas internas optimizadas

---

## 🎯 Secciones Principales

### Home (index.html)
- ✓ Hero con CTA
- ✓ 4 servicios destacados
- ✓ Diferenciales principales
- ✓ Estadísticas (500+ licitaciones, $2.5B adjudicado)
- ✓ 3 testimonios de clientes
- ✓ CTA final

### Servicios (servicios.html)
- ✓ Licitaciones Públicas
- ✓ Licitaciones Privadas
- ✓ Consultoría Estratégica
- ✓ Cumplimiento Normativo
- ✓ 3 paquetes de servicios (Basic, Profesional, Enterprise)

### Ventajas (ventajas.html)
- ✓ 6 diferenciales clave
- ✓ Tabla comparativa vs hacer it solo
- ✓ 3 casos de éxito detallados
- ✓ 6 garantías principales
- ✓ Expertise por sector y tipo de licitación

### Portfolio (portfolio.html)
- ✓ 6 proyectos exitosos con detalles
- ✓ Badges por tipo (Pública/Privada, sector, etc)
- ✓ Información de montos y duración
- ✓ Resultados de cada proyecto
- ✓ Estadísticas generales

### Contacto (contacto.html)
- ✓ Información de contacto (teléfono, email)
- ✓ Formulario con validación
- ✓ 4 beneficios de contactarnos
- ✓ Enlaces a redes sociales

---

## 🔧 Personalización

### Cambiar Colores
Edita las variables en `/css/styles.css`:
```css
:root {
    --primary-color: #003366;    /* Azul principal */
    --secondary-color: #0066cc;   /* Azul secundario */
    --accent-color: #ff6b35;      /* Naranja */
}
```

### Cambiar Datos de Contacto
Busca y reemplaza en los archivos HTML:
- `info@cgpsg.mx` → Tu email
- `+52 (XX) XXXX-XXXX` → Tu teléfono
- `Ciudad de México, México` → Tu ubicación

### Agregar Imágenes
1. Coloca las imágenes en la carpeta `img/`
2. Reemplaza los placeholders:
```html
<img src="img/tu-imagen.jpg" alt="Descripción">
```

---

## 📱 Compatibilidad

- ✅ Chrome (últimas versiones)
- ✅ Firefox (últimas versiones)
- ✅ Safari (últimas versiones)
- ✅ Edge (últimas versiones)
- ✅ Mobile (iOS y Android)

---

## 🔐 Formulario de Contacto

El formulario incluye validación de:
- ✓ Campos requeridos
- ✓ Email válido
- ✓ Teléfono válido

**Nota:** Actualmente muestra un mensaje de éxito. Para guardar datos:
1. Conecta a un backend (Node.js, PHP, etc)
2. O usa servicios como Formspree, Netlify Forms, etc

---

## 📈 Mejoras Futuras Recomendadas

1. **Backend para formulario**: Guardar datos en base de datos
2. **Carrusel de imágenes**: En la sección de hero y portfolio
3. **Blog**: Artículos sobre licitaciones
4. **Chat en vivo**: Atención al cliente en tiempo real
5. **Certificaciones**: Mostrar credenciales del equipo
6. **Casos de estudio en PDF**: Descargas de proyectos
7. **Multi-idioma**: Inglés y español
8. **Analytics**: Google Analytics para seguimiento

---

## 📞 Soporte

Para personalizar o agregar funcionalidades adicionales:
- Contacta al equipo de desarrollo
- Modifica los archivos HTML/CSS/JS según necesites
- La estructura es clara y fácil de modificar

---

## 📄 Licencia

Este sitio web fue diseñado para CGPSG. Todos los derechos reservados © 2024

---

## 🎓 Notas de Desarrollo

### Tecnologías Utilizadas
- **HTML5** - Estructura semántica
- **CSS3** - Diseño responsivo y moderno
- **JavaScript Vanilla** - Sin dependencias externas
- **Font Awesome** - Iconos
- **Google Fonts** - Tipografía (implícito en Segoe UI)

### Buenas Prácticas Implementadas
✓ Mobile-first design
✓ Accesibilidad (ARIA labels, semantic HTML)
✓ Performance optimizado
✓ Clean code y comentarios
✓ DRY (Don't Repeat Yourself)
✓ Separación de responsabilidades

---

**¡Tu página web profesional está lista para producción!** 🚀
