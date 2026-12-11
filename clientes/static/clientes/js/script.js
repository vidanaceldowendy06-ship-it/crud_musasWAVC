// Selecciono el encabezado de la página
const header = document.querySelector('header');


// Cambio el estilo del encabezado al desplazar la página
window.addEventListener('scroll', function () {

    header.classList.toggle('sticky', window.scrollY > 60);

});


// Imágenes que aparecerán en la portada de MUSAS
const imagenes = [
    STATIC_URL +'img/RevistA.jpg',
    STATIC_URL +'img/revistaaap.jpg',
    STATIC_URL +'img/Belleza.jpg'
]


// Selecciono la sección principal
const heroSection = document.querySelector('.hero');


// Tiempo para cambiar la imagen: 5000 milisegundos
const intervalo = 5000;


// Índice de la imagen que se mostrará
let indiceImagen = 0;


// Función para cambiar la imagen de la portada
function cambiarImagen() {

    if (!heroSection) {
        return;
    }

    heroSection.style.backgroundImage = `linear-gradient(
        to left,
        rgba(137, 41, 73, 0.6),
        rgba(67, 106, 172, 0.6),
        rgba(67, 183, 184, 0.6)
    ), url("${imagenes[indiceImagen]}")`;

    // Paso a la siguiente imagen
    indiceImagen = (indiceImagen + 1) % imagenes.length;

}
cambiarImagen();

// Cambio automático de las imágenes
if (heroSection && imagenes.length > 0) {

    setInterval(cambiarImagen, intervalo);

}


// =====================================
// MENÚ RESPONSIVO
// =====================================


// Selecciono el icono de las tres rayitas
const menuIcon = document.querySelector('#menu-icon');


// Selecciono el menú de navegación
const navbar = document.querySelector('.menu');


// Función para abrir y cerrar el menú
if (menuIcon && navbar) {

    menuIcon.addEventListener('click', function () {

        // Agrego o quito la clase open
        navbar.classList.toggle('open');

        // Cambio el icono dependiendo del estado del menú
        if (navbar.classList.contains('open')) {

            menuIcon.classList.remove('bx-menu');
            menuIcon.classList.add('bx-x');

        } else {

            menuIcon.classList.remove('bx-x');
            menuIcon.classList.add('bx-menu');

        }

    });


    // Cierro el menú al seleccionar una opción
    const enlacesMenu = navbar.querySelectorAll('a');

    enlacesMenu.forEach(function (enlace) {

        enlace.addEventListener('click', function () {

            navbar.classList.remove('open');

            menuIcon.classList.remove('bx-x');
            menuIcon.classList.add('bx-menu');

        });

    });

}
var typed = new Typed('#typed', {
    strings: [
        'Bienvenida a MUSAS',
        'Belleza, moda y tendencias',
        'Tu espacio de inspiración',
        'Descubre un mundo de estilo y belleza'
    ],
    typeSpeed: 50,
    backSpeed: 50,
    loop: true,
    cursorChar:""
});

const swiper = new Swiper('.swiper', {
  // Optional parameters
    direction: 'horizontal',
    loop: true,

  // If we need pagination
    pagination: {
    el: '.swiper-pagination',
    },

  // Navigation arrows
    navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
    },

  // And if we need scrollbar
    scrollbar: {
    el: '.swiper-scrollbar',
    },
});

const formContacto = document.querySelector('#formContacto');

if (formContacto) {
    const camposContacto = [
        {
            input: formContacto.elements.namedItem('nombre'),
            error: document.querySelector('#error-nombre'),
            mensajeRequerido: 'Escribe tu nombre.'
        },
        {
            input: formContacto.elements.namedItem('correo'),
            error: document.querySelector('#error-correo'),
            mensajeRequerido: 'Escribe tu correo electrónico.'
        },
        {
            input: formContacto.elements.namedItem('mensaje'),
            error: document.querySelector('#error-mensaje'),
            mensajeRequerido: 'Escribe tu mensaje.'
        }
    ];
    const estadoFormulario = document.querySelector('#form-status');

    camposContacto.forEach(function (campo) {
        campo.input.addEventListener('input', function () {
            campo.error.textContent = '';
            campo.input.removeAttribute('aria-invalid');
            estadoFormulario.textContent = '';
        });
    });

    formContacto.addEventListener('submit', function (event) {
        event.preventDefault();

        let primerCampoInvalido = null;

        camposContacto.forEach(function (campo) {
            const valor = campo.input.value.trim();
            let mensajeError = '';

            if (!valor) {
                mensajeError = campo.mensajeRequerido;
            } else if (campo.input.type === 'email' && campo.input.validity.typeMismatch) {
                mensajeError = 'Ingresa un correo electrónico válido.';
            }

            campo.error.textContent = mensajeError;
            campo.input.setAttribute('aria-invalid', mensajeError ? 'true' : 'false');

            if (mensajeError && !primerCampoInvalido) {
                primerCampoInvalido = campo.input;
            }
        });

        if (primerCampoInvalido) {
            estadoFormulario.textContent = 'Revisa los campos marcados e inténtalo de nuevo.';
            primerCampoInvalido.focus();
            return;
        }

        estadoFormulario.textContent = 'Los datos son válidos, pero el formulario todavía no envía ni guarda mensajes.';
    });
}