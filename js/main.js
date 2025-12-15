document.addEventListener('DOMContentLoaded', () => {
  

    const btnModoOscuro = document.getElementById('btn-modo-oscuro');
    const body = document.body;
    const CLASE_OSCURO = 'dark-mode';
    const KEY_PREFERENCIA = 'darkModePreference';

    
    function aplicarModoOscuro(activado) {
        if (activado) {
            body.classList.add(CLASE_OSCURO);
            btnModoOscuro.innerHTML = '☀️'; 
            btnModoOscuro.setAttribute('aria-label', 'Cambiar a modo claro');
        } else {
            body.classList.remove(CLASE_OSCURO);
            btnModoOscuro.innerHTML = '🌙'; 
            btnModoOscuro.setAttribute('aria-label', 'Cambiar a modo oscuro');
        }
     
        localStorage.setItem(KEY_PREFERENCIA, activado);
    }

    const preferenciaGuardada = localStorage.getItem(KEY_PREFERENCIA) === 'true';
    aplicarModoOscuro(preferenciaGuardada);


    btnModoOscuro.addEventListener('click', () => {
        const estaActivado = body.classList.contains(CLASE_OSCURO);
        aplicarModoOscuro(!estaActivado);
    });


    const formularioContacto = document.querySelector('.contacto__formulario');

    formularioContacto.addEventListener('submit', (e) => {
        e.preventDefault(); 

        
        const nombre = formularioContacto.elements['nombre'].value;
        const mensaje = formularioContacto.elements['mensaje'].value;

        if (nombre && mensaje) {
            
            console.log("Datos del formulario capturados:", { nombre, mensaje });
            
            alert(`¡Gracias, ${nombre}! Tu mensaje ha sido enviado. Pronto te contactaremos.`);
            
            formularioContacto.reset();

        } else {
            alert('Por favor, completa todos los campos requeridos.');
        }
    });

});