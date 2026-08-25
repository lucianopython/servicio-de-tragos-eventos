document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. CAMBIO DE CONTENIDO (Carta de Tragos)
    // ==========================================
    const botonesCategorias = document.querySelectorAll('.btn-categoria');
    const contenidosCategorias = document.querySelectorAll('.contenido-categoria');

    if (botonesCategorias.length > 0) {
        botonesCategorias.forEach(boton => {
            boton.addEventListener('click', () => {
                // Desactivar todos los botones
                botonesCategorias.forEach(b => {
                    b.classList.remove('activa');
                    b.style.backgroundColor = '#333';
                    b.style.color = '#fff';
                    b.style.border = '1px solid #555';
                    b.style.fontWeight = 'normal';
                });

                // Ocultar todos los bloques de contenido
                contenidosCategorias.forEach(contenido => {
                    contenido.style.display = 'none';
                });

                // Activar el botón presionado
                boton.classList.add('activa');
                boton.style.backgroundColor = '#ff9800';
                boton.style.color = '#111';
                boton.style.border = 'none';
                boton.style.fontWeight = 'bold';

                // Mostrar el bloque correspondiente
                const targetId = boton.getAttribute('data-categoria');
                const bloqueMostrar = document.getElementById(targetId);
                if (bloqueMostrar) {
                    bloqueMostrar.style.display = 'block';
                }
            });
        });
    }

    // ==========================================
    // 2. INPUTS DINÁMICOS (Formulario)
    // ==========================================
    const inputsDinamicos = document.querySelectorAll(".formulario-barra input, .formulario-barra textarea, .formulario-barra select");

    if (inputsDinamicos.length > 0) {
        inputsDinamicos.forEach((input) => {
            input.addEventListener("input", () => {
                if (input.value.trim() !== "") {
                    input.style.backgroundColor = "#ff9800";
                    input.style.color = "#111";
                    input.style.fontWeight = "bold";
                } else {
                    input.style.backgroundColor = "#2a2a2a";
                    input.style.color = "white";
                    input.style.fontWeight = "normal";
                }
            });
        });
    }

    // ==========================================
    // 3. MOSTRAR / OCULTAR POLÍTICAS DE RESERVA
    // ==========================================
    const btnInfo = document.getElementById('btn-info');
    const infoOculta = document.getElementById('info-oculta');

    if (btnInfo && infoOculta) {
        btnInfo.addEventListener('click', () => {
            // Leemos el estilo computado real
            const estiloActual = window.getComputedStyle(infoOculta).display;

            if (estiloActual === 'none') {
                infoOculta.style.display = 'block';
                btnInfo.textContent = 'Ocultar Políticas de Reserva 🍸';
            } else {
                infoOculta.style.display = 'none';
                btnInfo.textContent = 'Ver Políticas de Reserva 🍸';
            }
        });
    }

    // ==========================================
    // 4. VALIDACIÓN DE FORMULARIO DE CONTACTO
    // ==========================================
    const form = document.getElementById('formulario-contacto');

    if (form) {
        const inputNombre = document.getElementById('nombre');
        const inputWhatsapp = document.getElementById('whatsapp');
        const inputFecha = document.getElementById('fecha');
        const inputInvitados = document.getElementById('invitados');
        const selectTipoEvento = document.getElementById('tipo-evento');

        function mostrarError(input, mensaje) {
            const grupo = input.closest('.grupo-input');
            if (grupo) {
                const small = grupo.querySelector('.mensaje-error');
                if (small) {
                    small.textContent = mensaje;
                    small.style.display = 'block';
                }
            }
            input.style.borderColor = '#ff5252';
        }

        function limpiarError(input) {
            const grupo = input.closest('.grupo-input');
            if (grupo) {
                const small = grupo.querySelector('.mensaje-error');
                if (small) {
                    small.textContent = '';
                    small.style.display = 'none';
                }
            }
            input.style.borderColor = '';
        }

        function validarNombre() {
            const val = inputNombre.value.trim();
            if (val === '') {
                mostrarError(inputNombre, 'El nombre es obligatorio.');
                return false;
            } else if (val.length < 3) {
                mostrarError(inputNombre, 'Ingresá un nombre válido (al menos 3 letras).');
                return false;
            }
            limpiarError(inputNombre);
            return true;
        }

        function validarWhatsapp() {
            const val = inputWhatsapp.value.trim().replace(/\s+/g, '');
            const regexTel = /^[0-9]{8,15}$/;
            if (val === '') {
                mostrarError(inputWhatsapp, 'El WhatsApp es obligatorio.');
                return false;
            } else if (!regexTel.test(val)) {
                mostrarError(inputWhatsapp, 'Ingresá un número válido (mínimo 8 números).');
                return false;
            }
            limpiarError(inputWhatsapp);
            return true;
        }

        function validarFecha() {
            const val = inputFecha.value;
            if (!val) {
                mostrarError(inputFecha, 'Seleccioná la fecha del evento.');
                return false;
            }
            
            const fechaSeleccionada = new Date(val + 'T00:00:00');
            const hoy = new Date();
            hoy.setHours(0, 0, 0, 0);

            if (fechaSeleccionada < hoy) {
                mostrarError(inputFecha, 'La fecha no puede ser en el pasado.');
                return false;
            }
            limpiarError(inputFecha);
            return true;
        }

        function validarInvitados() {
            const val = parseInt(inputInvitados.value, 10);
            if (isNaN(val) || val <= 0) {
                mostrarError(inputInvitados, 'Ingresá una cantidad de invitados válida.');
                return false;
            }
            limpiarError(inputInvitados);
            return true;
        }

        function validarTipoEvento() {
            if (selectTipoEvento.value === '') {
                mostrarError(selectTipoEvento, 'Seleccioná un tipo de evento.');
                return false;
            }
            limpiarError(selectTipoEvento);
            return true;
        }

        // Eventos en tiempo real (si existen los campos)
        if (inputNombre) inputNombre.addEventListener('input', validarNombre);
        if (inputWhatsapp) inputWhatsapp.addEventListener('input', validarWhatsapp);
        if (inputFecha) inputFecha.addEventListener('change', validarFecha);
        if (inputInvitados) inputInvitados.addEventListener('input', validarInvitados);
        if (selectTipoEvento) selectTipoEvento.addEventListener('change', validarTipoEvento);

        // Envío del formulario
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const v1 = validarNombre();
            const v2 = validarWhatsapp();
            const v3 = validarFecha();
            const v4 = validarInvitados();
            const v5 = validarTipoEvento();

            if (v1 && v2 && v3 && v4 && v5) {
                alert('¡Gracias! Tu solicitud de presupuesto ha sido enviada con éxito. 🔥');
                form.reset();

                inputsDinamicos.forEach((input) => {
                    input.style.backgroundColor = "#2a2a2a";
                    input.style.color = "white";
                    input.style.fontWeight = "normal";
                });
            }
        });
    }
});