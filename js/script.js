// ==========================================
// FUNCIONALIDADES DE NAVEGACIÓN MÓVIL
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menú hamburguesa
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animar hamburguesa
            hamburger.style.animation = 'none';
            setTimeout(() => {
                hamburger.style.animation = '';
            }, 10);
        });
    }

    // Cerrar menú al hacer click en un link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Marcar link activo según la página actual
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href.includes(currentPage) || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ==========================================
// SMOOTH SCROLL PARA ENLACES INTERNOS
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ==========================================
// ANIMACIÓN AL SCROLL
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Aplicar observer a elementos que aparezcan al scroll
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.service-card, .advantage-item, .testimonial-card, .stat-card');
    cards.forEach(card => observer.observe(card));
});

// ==========================================
// DESPLIEGUE LATERAL SERVICIOS
// ==========================================
var btnToggle = document.querySelector('.toggle-services');
var stack = document.querySelector('.services-stack');

if (btnToggle && stack) {
    btnToggle.addEventListener('click', function() {
        stack.classList.toggle('show-extra');
        if (stack.classList.contains('show-extra')) { 
            btnToggle.textContent = 'Ocultar servicios ←'; 
        } else { 
            btnToggle.textContent = 'Ver más servicios →'; 
        }
    });
}

// ==========================================
// FOTOS PORTFOLIO
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    let images = [];
    let currentIndex = 0;

    const modal = document.getElementById("portfolio-modal");
    const modalImg = document.getElementById("modal-img");
    const counter = document.getElementById("modal-counter");
    const closeBtn = document.querySelector(".modal-close");
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");

    document.querySelectorAll(".btn-gallery").forEach(btn => {
        btn.addEventListener("click", () => {
            images = btn.dataset.images
                .split(",")
                .map(i => i.trim())
                .filter(i => i !== "");

            currentIndex = 0;
            modal.style.display = "flex";
            showImage();
        });
    });

    function showImage() {
        modalImg.src = images[currentIndex];
        counter.textContent = (currentIndex + 1) + " / " + images.length;
    }

    nextBtn.addEventListener("click", e => {
        e.stopPropagation();
        currentIndex++;
        if (currentIndex >= images.length) currentIndex = 0;
        showImage();
    });

    prevBtn.addEventListener("click", e => {
        e.stopPropagation();
        currentIndex--;
        if (currentIndex < 0) currentIndex = images.length - 1;
        showImage();
    });

    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    modal.addEventListener("click", () => {
        modal.style.display = "none";
    });
});

// ==========================================
// CONTADOR ANIMADO PARA ESTADÍSTICAS
// ==========================================

function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(element => {
        const finalValue = element.textContent;
        const numericValue = parseFloat(finalValue.replace(/[^0-9.]/g, ''));
        const suffix = finalValue.replace(/[0-9.]/g, '');
        let currentValue = 0;
        const increment = numericValue / 50;
        
        const counter = setInterval(() => {
            currentValue += increment;
            if (currentValue >= numericValue) {
                element.textContent = finalValue;
                clearInterval(counter);
            } else {
                element.textContent = Math.round(currentValue * 100) / 100 + suffix;
            }
        }, 30);
    });
}

// Ejecutar contador cuando la sección sea visible
const statsSection = document.querySelector('.statistics');
if (statsSection) {
    const statsObserver = new IntersectionObserver(function(entries) {
        if (entries[0].isIntersecting) {
            animateCounters();
            statsObserver.unobserve(statsSection);
        }
    }, { threshold: 0.5 });
    
    statsObserver.observe(statsSection);
}

// Ejecutar contador para la sección de estadísticas del portfolio
const portfolioStatsSection = document.querySelector('.portfolio-statistics');
if (portfolioStatsSection) {
    const portfolioStatsObserver = new IntersectionObserver(function(entries) {
        if (entries[0].isIntersecting) {
            animateCounters();
            portfolioStatsObserver.unobserve(portfolioStatsSection);
        }
    }, { threshold: 0.5 });
    
    portfolioStatsObserver.observe(portfolioStatsSection);
}

// ==========================================
// VALIDACIÓN DE FORMULARIOS
// ==========================================

function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;

    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#ff6b35';
            input.setAttribute('data-error', 'Este campo es requerido');
            isValid = false;
        } else {
            input.style.borderColor = '';
            input.removeAttribute('data-error');
        }

        // Validar email
        if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                input.style.borderColor = '#ff6b35';
                isValid = false;
            }
        }

        // Validar teléfono
        if (input.type === 'tel') {
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(input.value)) {
                input.style.borderColor = '#ff6b35';
                isValid = false;
            }
        }
    });

    return isValid;
}

// ==========================================
// ENVÍO DE FORMULARIO
// ==========================================

function handleFormSubmit(event, formId) {
    event.preventDefault();

    if (!validateForm(formId)) {
        alert('Por favor, completa todos los campos correctamente');
        return;
    }

    const form = document.getElementById(formId);
    const formData = new FormData(form);

    // Aquí puedes enviar los datos al servidor
    console.log('Formulario listo para enviar:', Object.fromEntries(formData));

    // Simular envío exitoso
    alert('¡Gracias! Tu mensaje ha sido enviado correctamente. Nos pondremos en contacto pronto.');
    form.reset();
}

// ==========================================
// EFECTOS VISUALES AL CARGAR
// ==========================================

window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});

// ==========================================
// FUNCIONES ÚTILES ADICIONALES
// ==========================================

// Scroll suave al top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Detectar si el usuario está en mobile
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Mostrar botón "Volver al inicio" en scroll
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.display = 'none';
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', scrollToTop);

// Agregar estilos al botón
const style = document.createElement('style');
style.textContent = `
    .scroll-top-btn {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: transparent;
        color: #003d7a;
        border: none;
        border-radius: 0;
        width: auto;
        height: auto;
        font-size: 32px;
        cursor: pointer;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: none;
        padding: 0;
        line-height: 1;
        transform: scaleX(1.7) scaleY(0.7);
    }

    .scroll-top-btn:hover {
        background-color: transparent;
        transform: translateY(-5px) scaleX(1.7) scaleY(0.7);
        color: #2d7d5c;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// Acordiones para secciones de SERVICIOS (mobile)
// ==========================================
function setupServiceAccordions() {
    const serviceDetails = document.querySelectorAll('.service-detail');
    if (serviceDetails.length === 0) return;
    function applyResponsiveState() {
        if (window.innerWidth <= 768) {
            serviceDetails.forEach(sd => {
                sd.classList.add('collapsed');
                sd.classList.remove('expanded');
            });
        } else {
            serviceDetails.forEach(sd => {
                sd.classList.remove('collapsed');
                sd.classList.add('expanded');
            });
        }
    }

    serviceDetails.forEach(sd => {
        const header = sd.querySelector('.service-detail-content h2');
        if (!header) return;

        header.addEventListener('click', () => {
            if (window.innerWidth > 768) return; // solo mobile
            sd.classList.toggle('collapsed');
            sd.classList.toggle('expanded');
        });
    });

    window.addEventListener('resize', applyResponsiveState);
    document.addEventListener('DOMContentLoaded', applyResponsiveState);
    applyResponsiveState();
}

// Inicializar acordiones
setupServiceAccordions();
