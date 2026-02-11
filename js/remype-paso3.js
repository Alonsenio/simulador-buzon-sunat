/* =====================================================
   REMYPE PASO 3 - JavaScript
   Registro de Socios
   ===================================================== */

// Datos ficticios de personas para validación de DNI
const PERSONAS_FICTICIAS = {
    // ===== DNIs FICTICIOS PARA PRUEBAS =====
    '41739628': {
        apellidoPaterno: 'QUISPE',
        apellidoMaterno: 'HUANCA',
        nombres: 'MARCOS ANTONIO'
    },
    '52847163': {
        apellidoPaterno: 'ROJAS',
        apellidoMaterno: 'MENDEZ',
        nombres: 'PATRICIA ELENA'
    },
    '63951874': {
        apellidoPaterno: 'CHAVEZ',
        apellidoMaterno: 'PAREDES',
        nombres: 'LUIS MIGUEL'
    },
    '74163952': {
        apellidoPaterno: 'MAMANI',
        apellidoMaterno: 'CONDORI',
        nombres: 'ROSA MARIA'
    },
    '85274163': {
        apellidoPaterno: 'FERNANDEZ',
        apellidoMaterno: 'VILCHEZ',
        nombres: 'CARLOS EDUARDO'
    },
    '96385274': {
        apellidoPaterno: 'TORRES',
        apellidoMaterno: 'AQUINO',
        nombres: 'MARIA LUISA'
    }
};

// Variables globales
let sociosRegistrados = [];
let modoEdicion = false;
let indiceEdicion = -1;
let ordenActual = { campo: null, direccion: 'asc' };

// =====================================================
// INICIALIZACIÓN
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    // Verificar sesión
    const usuarioStr = sessionStorage.getItem('sunat_usuario');
    if (!usuarioStr) {
        window.location.href = 'login.php?redirect=remype-paso3';
        return;
    }
    
    const datosUsuario = JSON.parse(usuarioStr);
    
    // Cargar datos del usuario
    document.getElementById('rucUsuario').textContent = datosUsuario.ruc;
    document.getElementById('razonSocialUsuario').textContent = datosUsuario.razonSocial;
    
    // Cargar socios guardados
    cargarSociosGuardados();
    
    // Mostrar modal de bienvenida
    setTimeout(() => {
        mostrarModalBienvenida();
    }, 500);
});

// =====================================================
// MODAL BIENVENIDA
// =====================================================

function mostrarModalBienvenida() {
    const modal = document.getElementById('modalBienvenidaPaso3');
    modal.classList.add('active');
}

function cerrarModalBienvenida() {
    const modal = document.getElementById('modalBienvenidaPaso3');
    modal.classList.remove('active');
}

// =====================================================
// SOCIOS - CARGA Y VISUALIZACIÓN
// =====================================================

function cargarSociosGuardados() {
    const sociosStr = sessionStorage.getItem('remype_socios');
    if (sociosStr) {
        sociosRegistrados = JSON.parse(sociosStr);
        actualizarTablaSocios();
    }
}

function actualizarTablaSocios() {
    const tbody = document.getElementById('tablaSocios');
    
    if (sociosRegistrados.length === 0) {
        tbody.innerHTML = '<tr class="no-records"><td colspan="6">No records found.</td></tr>';
    } else {
        let html = '';
        sociosRegistrados.forEach((socio, index) => {
            html += `
                <tr>
                    <td>${socio.numeroDocumento}</td>
                    <td>${socio.apellidoPaterno}</td>
                    <td>${socio.apellidoMaterno}</td>
                    <td>${socio.nombres}</td>
                    <td><button class="btn-editar" onclick="editarSocio(${index})">Editar</button></td>
                    <td><button class="btn-eliminar" onclick="eliminarSocio(${index})">Eliminar</button></td>
                </tr>
            `;
        });
        tbody.innerHTML = html;
    }
}

// =====================================================
// ORDENAMIENTO DE TABLA
// =====================================================

function ordenarTabla(campo) {
    if (sociosRegistrados.length === 0) return;
    
    // Cambiar dirección si es el mismo campo
    if (ordenActual.campo === campo) {
        ordenActual.direccion = ordenActual.direccion === 'asc' ? 'desc' : 'asc';
    } else {
        ordenActual.campo = campo;
        ordenActual.direccion = 'asc';
    }
    
    // Mapeo de campos
    const mapeosCampos = {
        'dni': 'numeroDocumento',
        'apellidoPaterno': 'apellidoPaterno',
        'apellidoMaterno': 'apellidoMaterno',
        'nombres': 'nombres'
    };
    
    const campoReal = mapeosCampos[campo] || campo;
    
    sociosRegistrados.sort((a, b) => {
        let valorA = a[campoReal] || '';
        let valorB = b[campoReal] || '';
        
        if (ordenActual.direccion === 'asc') {
            return valorA.localeCompare(valorB);
        } else {
            return valorB.localeCompare(valorA);
        }
    });
    
    actualizarTablaSocios();
}

// =====================================================
// FORMULARIO SOCIO - ABRIR/CERRAR
// =====================================================

function abrirFormularioSocio() {
    limpiarFormularioSocio();
    const modal = document.getElementById('modalFormularioSocio');
    modal.classList.add('active');
}

function cerrarFormularioSocio() {
    const modal = document.getElementById('modalFormularioSocio');
    modal.classList.remove('active');
    limpiarFormularioSocio();
}

function limpiarFormularioSocio() {
    document.getElementById('formSocio').reset();
    document.getElementById('tipoSocio').value = 'PERSONA_NATURAL';
    document.getElementById('tipoDocumentoSocio').value = 'DNI';
    document.getElementById('numeroDocumentoSocio').value = '';
    document.getElementById('apellidoPaternoSocio').value = '';
    document.getElementById('apellidoMaternoSocio').value = '';
    document.getElementById('nombresSocio').value = '';
    
    // Restablecer campos como readonly
    document.getElementById('apellidoPaternoSocio').readOnly = true;
    document.getElementById('apellidoMaternoSocio').readOnly = true;
    document.getElementById('nombresSocio').readOnly = true;
    document.getElementById('numeroDocumentoSocio').readOnly = false;
    document.getElementById('numeroDocumentoSocio').maxLength = 8;
    
    modoEdicion = false;
    indiceEdicion = -1;
    
    cambiarTipoSocio();
}

// =====================================================
// CAMBIAR TIPO DE SOCIO
// =====================================================

function cambiarTipoSocio() {
    const tipoSocio = document.getElementById('tipoSocio').value;
    const selectDocumento = document.getElementById('tipoDocumentoSocio');
    const inputDocumento = document.getElementById('numeroDocumentoSocio');
    
    if (tipoSocio === 'PERSONA_NATURAL') {
        selectDocumento.innerHTML = `
            <option value="DNI">DOCUMENTO NACIONAL DE IDENTIDAD</option>
            <option value="CE">CARNET DE EXTRANJERÍA</option>
        `;
        inputDocumento.maxLength = 8;
        inputDocumento.placeholder = '';
    } else {
        selectDocumento.innerHTML = `
            <option value="RUC">RUC</option>
        `;
        inputDocumento.maxLength = 11;
        inputDocumento.placeholder = '';
    }
}

// =====================================================
// VALIDACIÓN DNI SOCIO - CON API
// =====================================================

async function validarDNISocio() {
    const numeroDocumento = document.getElementById('numeroDocumentoSocio').value.trim();
    const tipoDocumento = document.getElementById('tipoDocumentoSocio').value;
    
    if (numeroDocumento === '') {
        mostrarAlerta('Debe ingresar el número de documento', 'error');
        return;
    }
    
    if (tipoDocumento === 'DNI' && numeroDocumento.length !== 8) {
        mostrarAlerta('El DNI debe tener 8 dígitos', 'error');
        return;
    }
    
    if (tipoDocumento === 'RUC' && numeroDocumento.length !== 11) {
        mostrarAlerta('El RUC debe tener 11 dígitos', 'error');
        return;
    }
    
    // Verificar si ya está registrado (solo si no estamos editando)
    if (!modoEdicion) {
        const yaRegistrado = sociosRegistrados.some(s => s.numeroDocumento === numeroDocumento);
        if (yaRegistrado) {
            mostrarAlerta('Este socio ya está registrado', 'error');
            return;
        }
    }
    
    // Mostrar indicador de carga
    const btnValidar = document.querySelector('.btn-validar-dni-socio');
    const textoOriginal = btnValidar.innerHTML;
    btnValidar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Validando...';
    btnValidar.disabled = true;
    
    try {
        // 1. Primero intentar con la API de base de datos
        const response = await fetch(`api-consulta-dni.php?dni=${numeroDocumento}`);
        const resultado = await response.json();
        
        if (resultado.success && resultado.data) {
            // Datos encontrados en la API
            document.getElementById('apellidoPaternoSocio').value = resultado.data.apellido_paterno || '';
            document.getElementById('apellidoMaternoSocio').value = resultado.data.apellido_materno || '';
            document.getElementById('nombresSocio').value = resultado.data.nombres || '';
            mostrarAlerta('✓ Datos cargados desde la base de datos', 'success');
        } else {
            // 2. Si no está en la API, buscar en datos ficticios locales
            const datosPersona = PERSONAS_FICTICIAS[numeroDocumento];
            
            if (datosPersona) {
                document.getElementById('apellidoPaternoSocio').value = datosPersona.apellidoPaterno;
                document.getElementById('apellidoMaternoSocio').value = datosPersona.apellidoMaterno;
                document.getElementById('nombresSocio').value = datosPersona.nombres;
                mostrarAlerta('✓ Datos cargados correctamente', 'success');
            } else {
                // 3. No encontrado en ninguna fuente - permitir ingreso manual
                mostrarAlerta('Documento no encontrado. Ingrese los datos manualmente.', 'warning');
                document.getElementById('apellidoPaternoSocio').readOnly = false;
                document.getElementById('apellidoMaternoSocio').readOnly = false;
                document.getElementById('nombresSocio').readOnly = false;
                document.getElementById('apellidoPaternoSocio').value = '';
                document.getElementById('apellidoMaternoSocio').value = '';
                document.getElementById('nombresSocio').value = '';
            }
        }
    } catch (error) {
        console.error('Error al consultar API:', error);
        
        // Fallback: buscar en datos ficticios si hay error de conexión
        const datosPersona = PERSONAS_FICTICIAS[numeroDocumento];
        
        if (datosPersona) {
            document.getElementById('apellidoPaternoSocio').value = datosPersona.apellidoPaterno;
            document.getElementById('apellidoMaternoSocio').value = datosPersona.apellidoMaterno;
            document.getElementById('nombresSocio').value = datosPersona.nombres;
            mostrarAlerta('Datos cargados (modo offline)', 'success');
        } else {
            mostrarAlerta('Documento no encontrado. Ingrese los datos manualmente.', 'warning');
            document.getElementById('apellidoPaternoSocio').readOnly = false;
            document.getElementById('apellidoMaternoSocio').readOnly = false;
            document.getElementById('nombresSocio').readOnly = false;
        }
    } finally {
        // Restaurar botón
        btnValidar.innerHTML = textoOriginal;
        btnValidar.disabled = false;
    }
}

// =====================================================
// GUARDAR SOCIO
// =====================================================

function guardarSocio() {
    // Validar campos requeridos
    const tipoSocio = document.getElementById('tipoSocio').value;
    const tipoDocumento = document.getElementById('tipoDocumentoSocio').value;
    const numeroDocumento = document.getElementById('numeroDocumentoSocio').value.trim();
    const apellidoPaterno = document.getElementById('apellidoPaternoSocio').value.trim();
    const apellidoMaterno = document.getElementById('apellidoMaternoSocio').value.trim();
    const nombres = document.getElementById('nombresSocio').value.trim();
    
    // Validaciones
    if (!numeroDocumento) {
        mostrarAlerta('Debe ingresar el número de documento', 'error');
        return;
    }
    
    if (!apellidoPaterno) {
        mostrarAlerta('Debe ingresar el apellido paterno', 'error');
        return;
    }
    
    if (!nombres) {
        mostrarAlerta('Debe ingresar los nombres', 'error');
        return;
    }
    
    // Verificar duplicados (solo en modo nuevo)
    if (!modoEdicion) {
        const yaRegistrado = sociosRegistrados.some(s => s.numeroDocumento === numeroDocumento);
        if (yaRegistrado) {
            mostrarAlerta('Este socio ya está registrado', 'error');
            return;
        }
    }
    
    // Crear objeto socio
    const socio = {
        tipoSocio: tipoSocio,
        tipoDocumento: tipoDocumento,
        numeroDocumento: numeroDocumento,
        apellidoPaterno: apellidoPaterno,
        apellidoMaterno: apellidoMaterno,
        nombres: nombres
    };
    
    // Simular guardado
    const btnGuardar = document.querySelector('.btn-guardar-socio');
    const textoOriginal = btnGuardar.innerHTML;
    btnGuardar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando...';
    btnGuardar.disabled = true;
    
    setTimeout(() => {
        if (modoEdicion) {
            // Actualizar socio existente
            sociosRegistrados[indiceEdicion] = socio;
            mostrarMensajeExito(`${nombres} ${apellidoPaterno} ${apellidoMaterno} ha sido actualizado como Socio(a) Satisfactoriamente`);
            mostrarAlerta('Socio actualizado correctamente', 'success');
        } else {
            // Agregar nuevo socio
            sociosRegistrados.push(socio);
            mostrarMensajeExito(`${nombres} ${apellidoPaterno} ${apellidoMaterno} ha sido registrado como Socio(a) Satisfactoriamente`);
            mostrarAlerta('Socio registrado correctamente', 'success');
        }
        
        // Guardar en sessionStorage
        sessionStorage.setItem('remype_socios', JSON.stringify(sociosRegistrados));
        
        // Actualizar tabla
        actualizarTablaSocios();
        
        // Cerrar modal
        cerrarFormularioSocio();
        
        btnGuardar.innerHTML = textoOriginal;
        btnGuardar.disabled = false;
    }, 1500);
}

// =====================================================
// EDITAR Y ELIMINAR SOCIO
// =====================================================

function editarSocio(index) {
    const socio = sociosRegistrados[index];
    
    // Activar modo edición
    modoEdicion = true;
    indiceEdicion = index;
    
    // Abrir modal
    const modal = document.getElementById('modalFormularioSocio');
    modal.classList.add('active');
    
    // Cargar datos del socio en el formulario
    document.getElementById('tipoSocio').value = socio.tipoSocio;
    cambiarTipoSocio(); // Actualizar opciones de documento
    
    document.getElementById('tipoDocumentoSocio').value = socio.tipoDocumento;
    document.getElementById('numeroDocumentoSocio').value = socio.numeroDocumento;
    document.getElementById('numeroDocumentoSocio').readOnly = true; // No permitir cambiar documento
    document.getElementById('apellidoPaternoSocio').value = socio.apellidoPaterno;
    document.getElementById('apellidoMaternoSocio').value = socio.apellidoMaterno;
    document.getElementById('nombresSocio').value = socio.nombres;
    
    // Permitir edición de nombres
    document.getElementById('apellidoPaternoSocio').readOnly = false;
    document.getElementById('apellidoMaternoSocio').readOnly = false;
    document.getElementById('nombresSocio').readOnly = false;
}

function eliminarSocio(index) {
    const socio = sociosRegistrados[index];
    
    if (confirm(`¿Está seguro de eliminar al socio ${socio.nombres} ${socio.apellidoPaterno}?`)) {
        sociosRegistrados.splice(index, 1);
        sessionStorage.setItem('remype_socios', JSON.stringify(sociosRegistrados));
        actualizarTablaSocios();
        mostrarAlerta('Socio eliminado correctamente', 'success');
    }
}

// =====================================================
// MENSAJE DE ÉXITO
// =====================================================

function mostrarMensajeExito(texto) {
    const mensaje = document.getElementById('mensajeExito');
    document.getElementById('mensajeTexto').textContent = texto;
    mensaje.style.display = 'flex';
    
    // Ocultar después de 8 segundos
    setTimeout(() => {
        cerrarMensajeExito();
    }, 8000);
}

function cerrarMensajeExito() {
    const mensaje = document.getElementById('mensajeExito');
    mensaje.style.display = 'none';
}

// =====================================================
// CONTINUAR CON EL REGISTRO
// =====================================================

function continuarConRegistro() {
    if (sociosRegistrados.length === 0) {
        mostrarAlerta('Debe registrar al menos un socio antes de continuar', 'warning');
        return;
    }
    
    mostrarAlerta('¡Registro de socios completado!\n\nRedirigiendo al Paso 4...', 'success');
    
    // Redirigir al Paso 4 - Fin del Registro
    setTimeout(() => {
        window.location.href = 'remype-paso4.php';
    }, 1500);
}

// =====================================================
// UTILIDADES
// =====================================================

function mostrarAlerta(mensaje, tipo = 'info') {
    // Eliminar alertas existentes
    const alertasExistentes = document.querySelectorAll('.alerta-flotante');
    alertasExistentes.forEach(alerta => alerta.remove());
    
    // Crear nueva alerta
    const alerta = document.createElement('div');
    alerta.className = `alerta-flotante alerta-${tipo}`;
    
    let icono = 'fa-info-circle';
    let colorFondo = '#2196F3';
    
    switch(tipo) {
        case 'success':
            icono = 'fa-check-circle';
            colorFondo = '#4CAF50';
            break;
        case 'error':
            icono = 'fa-times-circle';
            colorFondo = '#f44336';
            break;
        case 'warning':
            icono = 'fa-exclamation-triangle';
            colorFondo = '#ff9800';
            break;
    }
    
    alerta.innerHTML = `
        <i class="fas ${icono}"></i>
        <span>${mensaje.replace(/\n/g, '<br>')}</span>
        <button onclick="this.parentElement.remove()" style="background:none;border:none;color:#fff;cursor:pointer;margin-left:15px;">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    alerta.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colorFondo};
        color: #fff;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
        font-size: 13px;
        line-height: 1.4;
    `;
    
    // Agregar animación CSS si no existe
    if (!document.getElementById('alertaAnimationStyle')) {
        const style = document.createElement('style');
        style.id = 'alertaAnimationStyle';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(alerta);
    
    // Auto-cerrar después de 5 segundos
    setTimeout(() => {
        if (alerta.parentElement) {
            alerta.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => alerta.remove(), 300);
        }
    }, 5000);
}

function cerrarSesion() {
    if (confirm('¿Está seguro de cerrar sesión?')) {
        sessionStorage.clear();
        window.location.href = 'sol.php';
    }
}

// =====================================================
// CERRAR MODALES CON ESCAPE
// =====================================================

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modalBienvenida = document.getElementById('modalBienvenidaPaso3');
        const modalFormulario = document.getElementById('modalFormularioSocio');
        
        if (modalBienvenida && modalBienvenida.classList.contains('active')) {
            cerrarModalBienvenida();
        }
        if (modalFormulario && modalFormulario.classList.contains('active')) {
            cerrarFormularioSocio();
        }
    }
});

// Cerrar modal al hacer clic fuera
document.addEventListener('click', function(e) {
    const modalBienvenida = document.getElementById('modalBienvenidaPaso3');
    const modalFormulario = document.getElementById('modalFormularioSocio');
    const modalDniAyuda = document.getElementById('modalDniAyudaSocio');
    
    if (e.target === modalBienvenida) {
        cerrarModalBienvenida();
    }
    if (e.target === modalFormulario) {
        if (confirm('¿Está seguro de cancelar? Se perderán los datos ingresados.')) {
            cerrarFormularioSocio();
        }
    }
    if (e.target === modalDniAyuda) {
        cerrarModalDniAyudaSocio();
    }
});

// =====================================================
// MODAL DE AYUDA CON DNIs FICTICIOS - SOCIOS
// =====================================================

function mostrarAyudaDNISocio() {
    const modal = document.getElementById('modalDniAyudaSocio');
    if (modal) {
        modal.classList.add('active');
    }
}

function cerrarModalDniAyudaSocio() {
    const modal = document.getElementById('modalDniAyudaSocio');
    if (modal) {
        modal.classList.remove('active');
    }
}

function usarDniSocio(dni) {
    const campoDoc = document.getElementById('numeroDocumentoSocio');
    if (campoDoc) {
        campoDoc.value = dni;
        cerrarModalDniAyudaSocio();
        // Validar automáticamente
        validarDNISocio();
    }
}