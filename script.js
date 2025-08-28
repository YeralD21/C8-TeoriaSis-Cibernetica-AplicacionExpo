// ===== CONFIGURACIÓN INICIAL =====
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeScrollEffects();
    initializeKeywordHighlighting();
    initializeNavbarEffects();
});

// ===== ANIMACIONES DE ENTRADA =====
function initializeAnimations() {
    // Implementación simple de AOS (Animate On Scroll)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);

    // Observar todos los elementos con atributos data-aos
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach((el, index) => {
        // Añadir retraso escalonado
        if (el.dataset.aosDelay) {
            el.style.transitionDelay = el.dataset.aosDelay + 'ms';
        }
        observer.observe(el);
    });
}

// ===== FUNCIONALIDAD DE BOTONES "VER MÁS" =====
function toggleCard(button) {
    const card = button.closest('.card');
    const content = card.querySelector('.card-content');
    const icon = button.querySelector('i');
    const text = button.childNodes[2]; // Texto del botón
    
    // Alternar clase hidden con animación suave
    if (content.classList.contains('hidden')) {
        // Mostrar contenido
        content.classList.remove('hidden');
        content.style.maxHeight = content.scrollHeight + 'px';
        content.style.opacity = '1';
        
        // Cambiar botón
        icon.classList.remove('fa-plus');
        icon.classList.add('fa-minus');
        button.classList.add('expanded');
        text.textContent = ' Ver menos';
        
        // Efecto de vibración en el icono
        icon.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            icon.style.animation = '';
        }, 500);
        
    } else {
        // Ocultar contenido
        content.style.maxHeight = '0';
        content.style.opacity = '0';
        
        setTimeout(() => {
            content.classList.add('hidden');
        }, 300);
        
        // Cambiar botón
        icon.classList.remove('fa-minus');
        icon.classList.add('fa-plus');
        button.classList.remove('expanded');
        text.textContent = ' Ver más';
    }
    
    // Añadir efecto de pulso al botón
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
    }, 150);
}

// ===== SCROLL SUAVE ENTRE SECCIONES =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const navbarHeight = document.querySelector('.navbar').offsetHeight;
    
    if (section) {
        const sectionTop = section.offsetTop - navbarHeight - 20;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
        
        // Efecto de destaque temporal en la sección
        section.style.animation = 'highlight 2s ease-in-out';
        setTimeout(() => {
            section.style.animation = '';
        }, 2000);
    }
}

// ===== EFECTOS DE SCROLL =====
function initializeScrollEffects() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Efecto de navbar al hacer scroll
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Actualizar enlaces activos en la navegación
        updateActiveNavLink();
        
        lastScrollTop = scrollTop;
    });
}

// ===== ACTUALIZAR ENLACES ACTIVOS EN NAVEGACIÓN =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarHeight = document.querySelector('.navbar').offsetHeight;
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbarHeight - 50;
        const sectionHeight = section.offsetHeight;
        
        if (window.pageYOffset >= sectionTop && 
            window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// ===== EFECTO PARALLAX ELIMINADO =====
// Las imágenes de fondo ahora son estáticas para evitar el efecto "ascensor"

// ===== DESTACAR PALABRAS CLAVE DINÁMICAMENTE =====
function initializeKeywordHighlighting() {
    const keywords = document.querySelectorAll('.keyword');
    
    keywords.forEach(keyword => {
        // Efecto al pasar el mouse
        keyword.addEventListener('mouseenter', function() {
            this.style.textShadow = '0 0 15px rgba(52, 152, 219, 0.8)';
            this.style.transform = 'scale(1.1)';
            
            // Crear efecto de ondas
            createRippleEffect(this);
        });
        
        keyword.addEventListener('mouseleave', function() {
            this.style.textShadow = '';
            this.style.transform = '';
        });
        
        // Efecto al hacer clic
        keyword.addEventListener('click', function() {
            highlightRelatedConcepts(this.textContent);
        });
    });
}

// ===== CREAR EFECTO DE ONDAS =====
function createRippleEffect(element) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(52, 152, 219, 0.3)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s linear';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.marginLeft = '-10px';
    ripple.style.marginTop = '-10px';
    ripple.style.pointerEvents = 'none';
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// ===== DESTACAR CONCEPTOS RELACIONADOS =====
function highlightRelatedConcepts(clickedKeyword) {
    const allKeywords = document.querySelectorAll('.keyword');
    
    // Definir conceptos relacionados
    const relatedConcepts = {
        'comunicación': ['retroalimentación', 'control'],
        'retroalimentación': ['comunicación', 'control'],
        'control': ['comunicación', 'retroalimentación']
    };
    
    // Resetear todos los keywords
    allKeywords.forEach(keyword => {
        keyword.classList.remove('highlighted-related');
    });
    
    // Destacar conceptos relacionados
    const related = relatedConcepts[clickedKeyword.toLowerCase()];
    if (related) {
        allKeywords.forEach(keyword => {
            if (related.includes(keyword.textContent.toLowerCase())) {
                keyword.classList.add('highlighted-related');
                keyword.style.animation = 'glow 1s ease-in-out';
                
                setTimeout(() => {
                    keyword.style.animation = '';
                    keyword.classList.remove('highlighted-related');
                }, 2000);
            }
        });
    }
}

// ===== EFECTOS DE NAVBAR =====
function initializeNavbarEffects() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Efecto de clic en el enlace
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// ===== EFECTOS ADICIONALES EN TARJETAS =====
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        // Verificar si la tarjeta está en la sección de investigaciones o simbiosis
        const isInInvestigaciones = card.closest('#investigaciones');
        const isInSimbiosis = card.closest('#simbiosis');
        
        if (!isInInvestigaciones && !isInSimbiosis) {
            // Efecto de inclinación 3D solo para tarjetas que NO están en investigaciones o simbiosis
            card.addEventListener('mouseenter', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = '';
            });
            
            // Efecto de partículas al hacer hover solo para tarjetas que NO están en investigaciones o simbiosis
            card.addEventListener('mouseenter', function() {
                createParticles(this);
            });
        }
    });
});

// ===== CREAR PARTÍCULAS DECORATIVAS =====
function createParticles(card) {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.background = '#3498db';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.left = Math.random() * card.offsetWidth + 'px';
            particle.style.top = Math.random() * card.offsetHeight + 'px';
            particle.style.animation = 'float-particle 2s ease-out forwards';
            particle.style.opacity = '0.7';
            
            card.style.position = 'relative';
            card.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 2000);
        }, i * 100);
    }
}

// ===== FUNCIONES ÚTILES ADICIONALES =====

// Función para detectar si un elemento está en viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Función para añadir retraso a las animaciones
function staggerAnimation(elements, delay = 100) {
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('animate');
        }, index * delay);
    });
}

// Función para generar colores aleatorios para efectos
function getRandomColor() {
    const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ===== ANIMACIONES CSS ADICIONALES (INYECTADAS VÍA JS) =====
const additionalStyles = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes highlight {
        0%, 100% {
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        }
        50% {
            box-shadow: 0 8px 40px rgba(52, 152, 219, 0.3);
        }
    }
    
    @keyframes glow {
        0%, 100% {
            text-shadow: 0 0 5px rgba(52, 152, 219, 0.5);
        }
        50% {
            text-shadow: 0 0 20px rgba(52, 152, 219, 1);
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes float-particle {
        0% {
            opacity: 0.7;
            transform: translateY(0) scale(0);
        }
        50% {
            opacity: 1;
            transform: translateY(-20px) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-40px) scale(0);
        }
    }
    
    .highlighted-related {
        background: rgba(52, 152, 219, 0.1);
        padding: 2px 4px;
        border-radius: 4px;
    }
    
    .nav-link.active {
        color: var(--secondary-color);
        font-weight: 600;
    }
`;

// Inyectar estilos adicionales
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// ===== FUNCIONALIDAD DE TECLADO =====
document.addEventListener('keydown', function(e) {
    // Navegación con teclas de flecha
    if (e.key === 'ArrowDown') {
        const sections = document.querySelectorAll('section[id]');
        const currentSection = getCurrentSection();
        const currentIndex = Array.from(sections).findIndex(section => section.id === currentSection);
        
        if (currentIndex < sections.length - 1) {
            scrollToSection(sections[currentIndex + 1].id);
        }
    } else if (e.key === 'ArrowUp') {
        const sections = document.querySelectorAll('section[id]');
        const currentSection = getCurrentSection();
        const currentIndex = Array.from(sections).findIndex(section => section.id === currentSection);
        
        if (currentIndex > 0) {
            scrollToSection(sections[currentIndex - 1].id);
        }
    }
});

function getCurrentSection() {
    const sections = document.querySelectorAll('section[id]');
    const navbarHeight = document.querySelector('.navbar').offsetHeight;
    
    for (let section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= navbarHeight + 50 && rect.bottom >= navbarHeight + 50) {
            return section.id;
        }
    }
    return sections[0]?.id || '';
}

// ===== FUNCIÓN PARA VER ARTÍCULO COMPLETO =====
function viewArticle(articleId) {
    // Por ahora, mostrar un mensaje de alerta
    // En el futuro, esto puede redirigir a una nueva vista o modal
    alert('Función de visualización de artículo completo en desarrollo. Artículo ID: ' + articleId);
    
    // Aquí se puede implementar:
    // - Redirección a una nueva página
    // - Apertura de un modal con el contenido completo
    // - Navegación a una sección específica del artículo
}

console.log('🚀 Cibernética Web App - JavaScript cargado correctamente');
console.log('✨ Funcionalidades disponibles:');
console.log('   • Scroll suave entre secciones');
console.log('   • Botones "Ver más" interactivos');
console.log('   • Efectos hover en palabras clave');
console.log('   • Animaciones de entrada');
console.log('   • Navegación con teclado (↑↓)');
console.log('   • Efectos de partículas y 3D');
console.log('   • Visualización de artículos completos');
