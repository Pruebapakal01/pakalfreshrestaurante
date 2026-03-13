// script.js
// Inicializar Swiper
document.addEventListener('DOMContentLoaded', () => {
    // Año footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Swiper Platillos
    new Swiper('.platillos-swiper', {
        loop: true,
        autoplay: { delay: 4000, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        slidesPerView: 1,
        spaceBetween: 20,
        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });

    // Swiper Cafetería MEJORADO
    new Swiper('.cafeteria-swiper', {
        loop: true,
        autoplay: {
            delay: 3800,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        slidesPerView: 1,
        spaceBetween: 25,
        breakpoints: {
            640: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
            1200: { slidesPerView: 4 }
        },
        effect: "slide",
        speed: 800
    });

    // Menú hamburguesa
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    hamburger.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // Cerrar sidebar al hacer clic en enlace
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            sidebar.classList.remove('active');
        });
    });

    // Scroll animations con IntersectionObserver
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });

    // Botón volver arriba
    const btnArriba = document.getElementById('btnArriba');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            btnArriba.style.display = 'flex';
        } else {
            btnArriba.style.display = 'none';
        }
    });
    btnArriba.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

});

function agregarComentario() {
    const nombre = document.getElementById('nombre').value.trim();
    const texto = document.getElementById('comentario-texto').value.trim();
    const fotoInput = document.getElementById('foto-perfil');

    if (!nombre || !texto) {
        alert('Por favor completa todos los campos');
        return;
    }

    let fotoUrl = null;

    // Si subieron foto, la convertimos a base64 para guardarla en localStorage
    if (fotoInput.files && fotoInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            fotoUrl = e.target.result;
            guardarComentario(nombre, texto, fotoUrl);
        };
        reader.readAsDataURL(fotoInput.files[0]);
    } else {
        // Sin foto: usamos la primera letra del nombre como avatar
        guardarComentario(nombre, texto, null);
    }
}

function guardarComentario(nombre, texto, fotoUrl) {
    const comentarios = JSON.parse(localStorage.getItem('comentariosPakal')) || [];
    const nuevo = {
        nombre: nombre,
        texto: texto,
        fecha: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }),
        foto: fotoUrl || null  // null significa "usar iniciales"
    };
    comentarios.unshift(nuevo);
    localStorage.setItem('comentariosPakal', JSON.stringify(comentarios));

    document.getElementById('nombre').value = '';
    document.getElementById('comentario-texto').value = '';
    document.getElementById('foto-perfil').value = ''; // limpiar input de archivo
    cargarComentarios();
}

function cargarComentarios() {
    const grid = document.getElementById('comentarios-grid');

    // Solo removemos comentarios dinámicos (no tocamos los de ejemplo fijos)
    document.querySelectorAll('.comentario-card.dinamico').forEach(el => el.remove());

    const comentariosGuardados = JSON.parse(localStorage.getItem('comentariosPakal')) || [];

    comentariosGuardados.forEach((c, i) => {
        const div = document.createElement('div');
        div.className = 'comentario-card dinamico';
        div.style.animationDelay = `${i * 100}ms`;

        // Foto o iniciales
        let fotoHtml = '';
        if (c.foto) {
            fotoHtml = `<img src="${c.foto}" alt="${c.nombre}" class="perfil-img">`;
        } else {
            const inicial = c.nombre.charAt(0).toUpperCase();
            fotoHtml = `<div class="perfil-img inicial">${inicial}</div>`;
        }

        div.innerHTML = `
            <div class="comentario-header">
                ${fotoHtml}
                <div class="info-usuario">
                    <strong>${c.nombre}</strong>
                    <span class="fecha">${c.fecha}</span>
                </div>
            </div>
            <p class="comentario-texto">"${c.texto}"</p>
        `;
        grid.insertBefore(div, grid.firstChild); // nuevos arriba
    });
}

// Cargar al inicio
document.addEventListener('DOMContentLoaded', cargarComentarios);
// Cerrar sidebar al hacer clic fuera
document.addEventListener('click', (e) => {
    const sidebar = document.getElementById('sidebar');
    const hamburger = document.getElementById('hamburger');
    if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
        sidebar.classList.remove('active');
    }
});

// Swiper para Bebida Barra
new Swiper('.bebida-barra-swiper', {
    loop: true,
    autoplay: { delay: 3800, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true, dynamicBullets: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    slidesPerView: 1,
    spaceBetween: 25,
    breakpoints: {
        640: { slidesPerView: 2 },
        992: { slidesPerView: 3 },
        1200: { slidesPerView: 4 }
    },
    effect: "slide",
    speed: 800
});

// Swiper para Mixtología y Cocteles
new Swiper('.cocteles-swiper', {
    loop: true,
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true, dynamicBullets: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    slidesPerView: 1,
    spaceBetween: 25,
    breakpoints: {
        640: { slidesPerView: 2 },
        992: { slidesPerView: 3 },
        1200: { slidesPerView: 4 }
    },
    effect: "slide",
    speed: 800
});

// Scroll suave + animación visible al llegar
document.addEventListener('DOMContentLoaded', () => {
    // Activar animación fade-in cuando la sección entra en vista
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    // Observar todas las secciones
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('visible'); // opcional: activar al cargar si ya está visible
        observer.observe(section);
    });

    // Cerrar sidebar al hacer clic en un enlace (ya lo tienes, pero por si acaso)
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            const sidebar = document.getElementById('sidebar');
            sidebar.classList.remove('active');
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');

    hamburger.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // Cerrar al clic fuera
    document.addEventListener('click', (e) => {
        if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    });

    // Cerrar al clic en enlace
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            sidebar.classList.remove('active');
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');

    if (hamburger && sidebar) {
        hamburger.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });

        // Cerrar al clic fuera
        document.addEventListener('click', (e) => {
            if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        });

        // Cerrar al clic en cualquier enlace
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                sidebar.classList.remove('active');
            });
        });
    }
});

const btnArriba = document.getElementById("btnArriba");

window.addEventListener("scroll", () => {

    let scrollTotal = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrollActual = document.documentElement.scrollTop;

    let progreso = (scrollActual / scrollTotal) * 100;

    btnArriba.style.background = `conic-gradient(#2C5F4A ${progreso}%, #dcdcdc ${progreso}%)`;

    if(scrollActual > 300){
        btnArriba.style.display = "flex";
    }else{
        btnArriba.style.display = "none";
    }

});

btnArriba.addEventListener("click", () => {
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});


const horaInput = document.getElementById("hora");
const tipoInput = document.getElementById("tipo");

horaInput.addEventListener("change", function(){

let hora = parseInt(this.value.split(":")[0]);

if(hora >=7 && hora <=12){
tipoInput.value = "Desayuno";
}
else if(hora >=13 && hora <=17){
tipoInput.value = "Almuerzo";
}
else if(hora >=18 && hora <=22){
tipoInput.value = "Cena";
}
else{
tipoInput.value = "Fuera de horario";
}

});

document.getElementById("formReserva").addEventListener("submit", function(e){

e.preventDefault();

let nombre = document.getElementById("nombre").value;
let apellido = document.getElementById("apellido").value;
let telefono = document.getElementById("telefono").value;
let personas = document.getElementById("personas").value;
let hora = document.getElementById("hora").value;
let tipo = document.getElementById("tipo").value;

let mensaje = `Hola Pakal Fresh Cuisine,%0A
Nueva reservación:%0A
Nombre: ${nombre} ${apellido}%0A
Teléfono: ${telefono}%0A
Personas: ${personas}%0A
Hora: ${hora}%0A
Tipo: ${tipo}`;

window.open(`https://wa.me/529851102856?text=${mensaje}`, "_blank");

});
