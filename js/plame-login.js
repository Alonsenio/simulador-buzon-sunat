/**
 * PDT PLAME - Login JavaScript
 * Simulador SUNAT - Uso Académico
 * Usa los mismos usuarios ficticios de login.php
 */

// ========== USUARIOS FICTICIOS (Mismos que login.php) ==========
const USUARIOS_PLAME = [
    { 
        ruc: '20601234567', 
        usuario: 'MYPE01', 
        clave: 'mype2025', 
        razonSocial: 'EMPRESA DEMO MYPE S.A.C.', 
        regimen: 'MYPE TRIBUTARIO',
        tipoEmpleador: 'PRIVADO',
        esRemype: true,
        aportaSenati: false,
        tieneConvenio: false
    },
    { 
        ruc: '20609876543', 
        usuario: 'MYPE02', 
        clave: 'tributario', 
        razonSocial: 'COMERCIAL EJEMPLO MYPE E.I.R.L.', 
        regimen: 'MYPE TRIBUTARIO',
        tipoEmpleador: 'PRIVADO',
        esRemype: true,
        aportaSenati: false,
        tieneConvenio: false
    },
    { 
        ruc: '10456789012', 
        usuario: 'PMYPE1', 
        clave: 'persona10', 
        razonSocial: 'GARCIA RODRIGUEZ JUAN CARLOS', 
        regimen: 'MYPE TRIBUTARIO',
        tipoEmpleador: 'PRIVADO',
        esRemype: false,
        aportaSenati: false,
        tieneConvenio: false
    },
    { 
        ruc: '20501122334', 
        usuario: 'ESPE01', 
        clave: 'especial01', 
        razonSocial: 'SERVICIOS ESPECIAL S.R.L.', 
        regimen: 'REGIMEN ESPECIAL',
        tipoEmpleador: 'PRIVADO',
        esRemype: false,
        aportaSenati: true,
        tieneConvenio: false
    },
    { 
        ruc: '20507788990', 
        usuario: 'ESPE02', 
        clave: 'rer2025', 
        razonSocial: 'DISTRIBUIDORA RER S.A.C.', 
        regimen: 'REGIMEN ESPECIAL',
        tipoEmpleador: 'PRIVADO',
        esRemype: false,
        aportaSenati: true,
        tieneConvenio: false
    },
    { 
        ruc: '10321654987', 
        usuario: 'PESPE1', 
        clave: 'persona15', 
        razonSocial: 'MARTINEZ LOPEZ MARIA ELENA', 
        regimen: 'REGIMEN ESPECIAL',
        tipoEmpleador: 'PRIVADO',
        esRemype: false,
        aportaSenati: false,
        tieneConvenio: false
    },
    { 
        ruc: '20100123456', 
        usuario: 'GENE01', 
        clave: 'general01', 
        razonSocial: 'CORPORACION GENERAL S.A.', 
        regimen: 'REGIMEN GENERAL',
        tipoEmpleador: 'PRIVADO',
        esRemype: false,
        aportaSenati: true,
        tieneConvenio: true
    },
    { 
        ruc: '20100654321', 
        usuario: 'GENE02', 
        clave: 'general02', 
        razonSocial: 'INDUSTRIAS PERU S.A.C.', 
        regimen: 'REGIMEN GENERAL',
        tipoEmpleador: 'PRIVADO',
        esRemype: false,
        aportaSenati: true,
        tieneConvenio: false
    }
];

// ========== VALIDAR USUARIO ==========
function validarUsuarioPlame(ruc, usuario, clave) {
    return USUARIOS_PLAME.find(u => 
        u.ruc === ruc && 
        u.usuario.toUpperCase() === usuario.toUpperCase() && 
        u.clave === clave
    ) || null;
}

// ========== MOSTRAR ERROR ==========
function mostrarErrorPlame(mensaje) {
    // Crear alerta modal estilo Windows XP
    const overlay = document.createElement('div');
    overlay.className = 'plame-alert-overlay';
    overlay.innerHTML = `
        <div class="plame-alert-box">
            <div class="plame-alert-header">
                <span>PDT PLAME</span>
                <button onclick="cerrarAlertaPlame(this)">&times;</button>
            </div>
            <div class="plame-alert-body">
                <div class="plame-alert-icon">⚠️</div>
                <div class="plame-alert-message">${mensaje}</div>
            </div>
            <div class="plame-alert-footer">
                <button onclick="cerrarAlertaPlame(this)">Aceptar</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    
    // Agregar estilos si no existen
    if (!document.getElementById('plame-alert-styles')) {
        const styles = document.createElement('style');
        styles.id = 'plame-alert-styles';
        styles.textContent = `
            .plame-alert-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.5);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
            }
            .plame-alert-box {
                background: #f0f0f0;
                border: 2px solid #0054a6;
                box-shadow: 3px 3px 10px rgba(0,0,0,0.3);
                min-width: 350px;
                max-width: 450px;
            }
            .plame-alert-header {
                background: linear-gradient(to bottom, #1d508a, #3a7bc8);
                color: white;
                padding: 5px 10px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-size: 13px;
                font-weight: bold;
            }
            .plame-alert-header button {
                background: none;
                border: none;
                color: white;
                font-size: 18px;
                cursor: pointer;
                padding: 0 5px;
            }
            .plame-alert-body {
                padding: 20px;
                display: flex;
                gap: 15px;
                align-items: flex-start;
            }
            .plame-alert-icon {
                font-size: 32px;
            }
            .plame-alert-message {
                font-size: 13px;
                color: #333;
                line-height: 1.5;
            }
            .plame-alert-footer {
                padding: 10px 20px 15px;
                text-align: center;
            }
            .plame-alert-footer button {
                background: linear-gradient(to bottom, #f0f0f0, #d0d0d0);
                border: 1px solid #888;
                padding: 5px 30px;
                font-size: 12px;
                cursor: pointer;
            }
            .plame-alert-footer button:hover {
                background: linear-gradient(to bottom, #e0e0e0, #c0c0c0);
            }
        `;
        document.head.appendChild(styles);
    }
}

// ========== CERRAR ALERTA ==========
function cerrarAlertaPlame(btn) {
    const overlay = btn.closest('.plame-alert-overlay');
    if (overlay) {
        overlay.remove();
    }
}

// ========== FUNCIÓN PRINCIPAL DE ACCESO ==========
function accederPlame() {
    const ruc = document.getElementById('ruc').value.trim();
    const usuario = document.getElementById('usuario').value.trim();
    const clave = document.getElementById('clave').value;
    
    // Obtener tipo de registro
    const tipoRegistro = document.querySelector('input[name="tipoRegistro"]:checked');
    const conClaveSol = tipoRegistro && tipoRegistro.value === 'conClave';
    
    // Validaciones
    if (!ruc) {
        mostrarErrorPlame('Debe ingresar el número de RUC.');
        document.getElementById('ruc').focus();
        return;
    }
    
    if (ruc.length !== 11) {
        mostrarErrorPlame('El RUC debe tener 11 dígitos.');
        document.getElementById('ruc').focus();
        return;
    }
    
    if (!/^[0-9]+$/.test(ruc)) {
        mostrarErrorPlame('El RUC solo debe contener números.');
        document.getElementById('ruc').focus();
        return;
    }
    
    if (conClaveSol) {
        if (!usuario) {
            mostrarErrorPlame('Debe ingresar el usuario SOL.');
            document.getElementById('usuario').focus();
            return;
        }
        
        if (!clave) {
            mostrarErrorPlame('Debe ingresar la clave SOL.');
            document.getElementById('clave').focus();
            return;
        }
        
        // Validar credenciales
        const usuarioValido = validarUsuarioPlame(ruc, usuario, clave);
        
        if (!usuarioValido) {
            mostrarErrorPlame('Las credenciales ingresadas no son válidas.\n\nVerifique su RUC, Usuario y Clave SOL.\n\nUse los usuarios de prueba disponibles.');
            return;
        }
        
        // Guardar datos del usuario en sessionStorage
        const datosEmpleador = {
            ruc: usuarioValido.ruc,
            usuario: usuarioValido.usuario.toUpperCase(),
            razonSocial: usuarioValido.razonSocial,
            regimen: usuarioValido.regimen,
            tipoEmpleador: usuarioValido.tipoEmpleador,
            esRemype: usuarioValido.esRemype,
            aportaSenati: usuarioValido.aportaSenati,
            tieneConvenio: usuarioValido.tieneConvenio,
            estado: 'ACTIVO',
            condicionDomicilio: 'HABIDO',
            direccion: 'AV. SIMULADOR 123, LIMA',
            fechaLogin: new Date().toLocaleString('es-PE'),
            modoAcceso: 'CON_CLAVE_SOL'
        };
        
        sessionStorage.setItem('plame_empleador', JSON.stringify(datosEmpleador));
        
    } else {
        // Sin Clave SOL - modo limitado
        // Buscar si el RUC existe en la base de usuarios
        const usuarioExistente = USUARIOS_PLAME.find(u => u.ruc === ruc);
        
        const datosEmpleador = {
            ruc: ruc,
            usuario: 'SIN_CLAVE',
            razonSocial: usuarioExistente ? usuarioExistente.razonSocial : 'CONTRIBUYENTE ' + ruc,
            regimen: usuarioExistente ? usuarioExistente.regimen : 'NO DETERMINADO',
            tipoEmpleador: usuarioExistente ? usuarioExistente.tipoEmpleador : 'PRIVADO',
            esRemype: usuarioExistente ? usuarioExistente.esRemype : false,
            aportaSenati: usuarioExistente ? usuarioExistente.aportaSenati : false,
            tieneConvenio: usuarioExistente ? usuarioExistente.tieneConvenio : false,
            estado: 'ACTIVO',
            condicionDomicilio: 'HABIDO',
            direccion: 'AV. SIMULADOR 123, LIMA',
            fechaLogin: new Date().toLocaleString('es-PE'),
            modoAcceso: 'SIN_CLAVE_SOL'
        };
        
        sessionStorage.setItem('plame_empleador', JSON.stringify(datosEmpleador));
    }
    
    // Redirigir al dashboard del PLAME
    window.location.href = 'plame-dashboard.php';
}

// ========== EVENTOS AL CARGAR ==========
document.addEventListener('DOMContentLoaded', function() {
    // Verificar si ya hay sesión activa
    const empleador = sessionStorage.getItem('plame_empleador');
    if (empleador) {
        // Ya está logueado, ir al dashboard
        window.location.href = 'plame-dashboard.php';
        return;
    }
    
    // Solo permitir números en RUC
    const rucInput = document.getElementById('ruc');
    if (rucInput) {
        rucInput.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9]/g, '');
        });
    }
    
    // Manejar cambio de tipo de registro
    const radios = document.querySelectorAll('input[name="tipoRegistro"]');
    radios.forEach(radio => {
        radio.addEventListener('change', function() {
            const usuarioInput = document.getElementById('usuario');
            const claveInput = document.getElementById('clave');
            const camposUsuarioClave = document.querySelectorAll('.campo-group');
            
            if (this.value === 'sinClave') {
                // Ocultar campos de usuario y clave
                camposUsuarioClave[1].style.display = 'none'; // Usuario
                camposUsuarioClave[2].style.display = 'none'; // Clave
                if (usuarioInput) usuarioInput.value = '';
                if (claveInput) claveInput.value = '';
            } else {
                // Mostrar campos
                camposUsuarioClave[1].style.display = 'flex';
                camposUsuarioClave[2].style.display = 'flex';
            }
        });
    });
    
    // Permitir Enter para acceder
    document.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            accederPlame();
        }
    });
});