const formularioContacto = document.getElementById('contacto-form');
const feedbackContacto = document.getElementById('contacto-feedback');

function mostrarError(campo, mensaje) {
    const error = document.querySelector(`[data-error-for="${campo}"]`);

    if (error) {
        error.textContent = mensaje;
    }
}

function limpiarErrores() {
    document.querySelectorAll('.error-message').forEach((error) => {
        error.textContent = '';
    });

    if (feedbackContacto) {
        feedbackContacto.textContent = '';
        feedbackContacto.className = 'form-feedback';
    }
}

function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (formularioContacto) {
    formularioContacto.addEventListener('submit', (evento) => {
        evento.preventDefault();
        limpiarErrores();

        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const asunto = document.getElementById('asunto').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
        let formularioValido = true;

        if (!nombre) {
            mostrarError('nombre', 'El nombre es obligatorio.');
            formularioValido = false;
        }

        if (!email) {
            mostrarError('email', 'El email es obligatorio.');
            formularioValido = false;
        } else if (!emailValido(email)) {
            mostrarError('email', 'Ingresá un email válido.');
            formularioValido = false;
        }

        if (!asunto) {
            mostrarError('asunto', 'El asunto es obligatorio.');
            formularioValido = false;
        }

        if (!mensaje) {
            mostrarError('mensaje', 'El mensaje es obligatorio.');
            formularioValido = false;
        }

        if (!formularioValido) {
            return;
        }

        const mensajeContacto = {
            nombre,
            email,
            asunto,
            mensaje,
            fecha: new Date().toISOString()
        };

        const mensajesGuardados = JSON.parse(localStorage.getItem('mensajesContacto')) || [];
        mensajesGuardados.unshift(mensajeContacto);
        localStorage.setItem('mensajesContacto', JSON.stringify(mensajesGuardados));
        sessionStorage.setItem('ultimoContacto', email);

        feedbackContacto.textContent = 'Tu consulta fue enviada correctamente.';
        feedbackContacto.classList.add('success');
        formularioContacto.reset();
    });
}