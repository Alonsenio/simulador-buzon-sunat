/**
 * DERECHOHABIENTES - JavaScript
 * Módulo de Registro de Derechohabientes
 * Simulador SUNAT - Uso Académico
 * 
 * VERSIÓN CON INTEGRACIÓN A BASE DE DATOS
 */

let titularActual = null;
let derechohabientesRegistrados = [];
let derechohabienteSeleccionado = null;
let direccionActual = 1;

// ========== TITULARES DE PRUEBA (Trabajadores) ==========
const TITULARES_SIMULADOS = [
    // Usando BD local
    { tipoDoc: '01', numDoc: '02394932', apellidoPaterno: 'GUTIERREZ', apellidoMaterno: 'SANCHEZ', nombres: 'ROBERTO CARLOS', fechaNac: '15/03/1990', sexo: 'M' },
    { tipoDoc: '01', numDoc: '03847261', apellidoPaterno: 'FERNANDEZ', apellidoMaterno: 'TORRES', nombres: 'MARIA ISABEL', fechaNac: '22/07/1992', sexo: 'F' },
    // Originales
    { tipoDoc: '01', numDoc: '46992400', apellidoPaterno: 'LOPEZ', apellidoMaterno: 'ALBURQUEQUE', nombres: 'PATRICIA GRACIELA', fechaNac: '08/03/1991', sexo: 'F' },
    { tipoDoc: '01', numDoc: '45529541', apellidoPaterno: 'MEDINA', apellidoMaterno: 'BURGOS', nombres: 'CARMENCITA ELIZABETH', fechaNac: '15/05/1985', sexo: 'F' },
    { tipoDoc: '01', numDoc: '32165498', apellidoPaterno: 'RODRIGUEZ', apellidoMaterno: 'PEREZ', nombres: 'CARLOS ALBERTO', fechaNac: '12/10/1996', sexo: 'M' }
];

// ========== PERSONAS DE PRUEBA PARA DERECHOHABIENTES (FIJOS) ==========
const PERSONAS_DH = [
    // ===== HOMBRES ADULTOS =====
    { tipoDoc: 'LE_DNI', numDoc: '04517283', fechaNac: '10/06/1988', paisDoc: 'PERU', apellidoPaterno: 'TORRES', apellidoMaterno: 'RAMOS', nombres: 'PEDRO ANTONIO', sexo: 'M' },
    { tipoDoc: 'LE_DNI', numDoc: '05629174', fechaNac: '25/11/1975', paisDoc: 'PERU', apellidoPaterno: 'VARGAS', apellidoMaterno: 'SILVA', nombres: 'ROBERTO CARLOS', sexo: 'M' },

    // ===== MUJERES ADULTAS =====
    { tipoDoc: 'LE_DNI', numDoc: '06738295', fechaNac: '15/04/1990', paisDoc: 'PERU', apellidoPaterno: 'FLORES', apellidoMaterno: 'CASTRO', nombres: 'ANA MARÍA', sexo: 'F' },
    { tipoDoc: 'LE_DNI', numDoc: '07849316', fechaNac: '30/09/1985', paisDoc: 'PERU', apellidoPaterno: 'SÁNCHEZ', apellidoMaterno: 'DÍAZ', nombres: 'CARMEN ROSA', sexo: 'F' },

    // ===== NIÑOS (Menores de edad) =====
    { tipoDoc: 'LE_DNI', numDoc: '08951427', fechaNac: '05/03/2015', paisDoc: 'PERU', apellidoPaterno: 'GARCÍA', apellidoMaterno: 'TORRES', nombres: 'DIEGO ALEJANDRO', sexo: 'M' },
    { tipoDoc: 'LE_DNI', numDoc: '09162538', fechaNac: '18/12/2018', paisDoc: 'PERU', apellidoPaterno: 'MENDOZA', apellidoMaterno: 'FLORES', nombres: 'VALENTINA NICOLE', sexo: 'F' },

    // ===== ORIGINALES =====
    { tipoDoc: 'LE_DNI', numDoc: '71234567', fechaNac: '15/04/1995', paisDoc: 'PERU', apellidoPaterno: 'LOPEZ', apellidoMaterno: 'MENDOZA', nombres: 'JUAN CARLOS', sexo: 'M' },
    { tipoDoc: 'LE_DNI', numDoc: '72345678', fechaNac: '10/08/2015', paisDoc: 'PERU', apellidoPaterno: 'LOPEZ', apellidoMaterno: 'ALBURQUEQUE', nombres: 'SOFIA VALENTINA', sexo: 'F' },
    { tipoDoc: 'LE_DNI', numDoc: '08263106', fechaNac: '08/05/1959', paisDoc: 'PERU', apellidoPaterno: 'OSORIO', apellidoMaterno: 'VENTURA DE ALDAVE', nombres: 'MARIA JESUS', sexo: 'F' }
];

const DEPARTAMENTOS = [
    { codigo: '15', nombre: 'LIMA' },
    { codigo: '07', nombre: 'CALLAO' }
];

const PROVINCIAS = {
    '15': [{ codigo: '01', nombre: 'LIMA' }],
    '07': [{ codigo: '01', nombre: 'CALLAO' }]
};

const DISTRITOS = {
    '15-01': [
        { codigo: '01', nombre: 'LIMA' },
        { codigo: '08', nombre: 'CHORRILLOS' },
        { codigo: '21', nombre: 'MIRAFLORES' },
        { codigo: '36', nombre: 'SANTIAGO DE SURCO' },
        { codigo: '07', nombre: 'CARMEN DE LA LEGUA-REYNOSO' }
    ],
    '07-01': [
        { codigo: '01', nombre: 'CALLAO' },
        { codigo: '02', nombre: 'BELLAVISTA' }
    ]
};

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function () {
    cargarDatosUsuarioDH();
    actualizarFechaHoraDH();
    setInterval(actualizarFechaHoraDH, 1000);
    cargarDepartamentosDH();
    cargarDerechohabientesStorage();
});

function cargarDatosUsuarioDH() {
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const nombreUsuario = document.getElementById('nombreUsuario');
    if (nombreUsuario) nombreUsuario.textContent = usuarioData.razonSocial || 'USUARIO';
}

function actualizarFechaHoraDH() {
    const fechaHora = document.getElementById('fechaHora');
    if (fechaHora) {
        const now = new Date();
        const fecha = now.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' });
        const hora = now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
        fechaHora.textContent = `${fecha} ${hora}`;
    }
}

function cerrarSesion() {
    if (confirm('¿Está seguro que desea cerrar sesión?')) {
        sessionStorage.clear();
        window.location.href = 'index.php';
    }
}

function volverMenuSOL() { window.location.href = 'menu-sol.php'; }
function navegarTRegistro() { window.location.href = 't-registro.php'; }

function toggleSubmenuDH(element) {
    const icon = element.querySelector('i');
    const submenu = element.nextElementSibling;
    if (submenu && (submenu.classList.contains('submenu-items') || submenu.classList.contains('submenu-items-inner'))) {
        if (submenu.style.display === 'block') {
            submenu.style.display = 'none';
            icon.classList.remove('fa-caret-down');
            icon.classList.add('fa-caret-right');
        } else {
            submenu.style.display = 'block';
            icon.classList.remove('fa-caret-right');
            icon.classList.add('fa-caret-down');
        }
    }
}

function ocultarTodasVistas() {
    ['vistaBusquedaTitular', 'vistaListaDerechohabientes', 'vistaAltaDerechohabiente', 'vistaBusquedaPersonas', 'vistaDomicilioDH', 'vistaConstanciaAlta', 'vistaBajaDerechohabiente'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
}

function mostrarVistaRegistroDH(event) {
    if (event) event.preventDefault();
    ocultarTodasVistas();
    document.getElementById('vistaBusquedaTitular').style.display = 'block';
}

// ========== BÚSQUEDA DE TITULAR ==========
async function buscarTitular() {
    const numDoc = document.getElementById('numDocTitular').value.trim();
    if (!numDoc) { alert('Ingrese el número de documento'); return; }

    // 1. Primero buscar en titulares simulados (fijos)
    let titular = TITULARES_SIMULADOS.find(t => t.numDoc === numDoc);

    if (titular) {
        titularActual = titular;
        mostrarListaDerechohabientes();
        return;
    }

    // 2. Buscar en titulares dinámicos (cargados masivamente)
    try {
        const dataTitulares = sessionStorage.getItem('titulares_dinamicos');
        if (dataTitulares) {
            const titularesDinamicos = JSON.parse(dataTitulares);
            titular = titularesDinamicos.find(t => t.numDoc === numDoc);
            if (titular) {
                titularActual = {
                    tipoDoc: '01',
                    numDoc: titular.numDoc,
                    apellidoPaterno: titular.apellidoPaterno,
                    apellidoMaterno: titular.apellidoMaterno,
                    nombres: titular.nombres,
                    fechaNac: titular.fechaNac || '',
                    sexo: titular.sexo || ''
                };
                mostrarListaDerechohabientes();
                return;
            }
        }
    } catch (e) {
        console.error('Error al buscar en titulares dinámicos:', e);
    }

    // 3. Si no está en simulados ni en dinámicos, buscar en BD
    try {
        const response = await fetch(`api-consulta-dni.php?dni=${numDoc}`);
        const resultado = await response.json();

        if (resultado.success) {
            const persona = resultado.data;
            titularActual = {
                tipoDoc: '01',
                numDoc: persona.dni,
                apellidoPaterno: persona.apellido_paterno,
                apellidoMaterno: persona.apellido_materno,
                nombres: persona.nombres,
                fechaNac: persona.fecha_nacimiento,
                sexo: persona.sexo
            };
            mostrarListaDerechohabientes();
        } else {
            mostrarMensajeAyudaTitular();
        }
    } catch (error) {
        console.error('Error al consultar BD:', error);
        mostrarMensajeAyudaTitular();
    }
}

function mostrarMensajeAyudaTitular() {
    alert('No se encontró el titular.\n\n' +
        '💡 Puedes usar tu propio DNI si estás registrado como estudiante o docente.\n\n' +
        '═══════════════════════════════════\n' +
        'DNIs de PRUEBA para TITULARES:\n' +
        '═══════════════════════════════════\n' +
        '👨 Hombre: 00000001\n' +
        '👩 Mujer:  00000002\n' +
        '═══════════════════════════════════');
}

function limpiarBusquedaTitular() { document.getElementById('numDocTitular').value = ''; }

// ========== LISTA DE DERECHOHABIENTES ==========
function mostrarListaDerechohabientes() {
    ocultarTodasVistas();
    const tipoDocSelect = document.getElementById('tipoDocTitular');
    const tipoDocTexto = tipoDocSelect.options[tipoDocSelect.selectedIndex].text;
    document.getElementById('titularTipoNumDoc').textContent = `${tipoDocTexto} - ${titularActual.numDoc}`;
    document.getElementById('titularNombres').textContent = `${titularActual.apellidoPaterno} ${titularActual.apellidoMaterno}, ${titularActual.nombres}`;
    cargarTablaDerechohabientes();
    document.getElementById('vistaListaDerechohabientes').style.display = 'block';
}

function cargarTablaDerechohabientes() {
    const tbody = document.getElementById('tbodyDerechohabientes');
    const verBaja = document.getElementById('verDadosBaja').checked;
    let dhFiltrados = derechohabientesRegistrados.filter(dh => dh.titularNumDoc === titularActual.numDoc);
    if (!verBaja) dhFiltrados = dhFiltrados.filter(dh => dh.situacion !== 'Baja');

    tbody.innerHTML = '';
    if (dhFiltrados.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:20px;color:#666;">No hay derechohabientes registrados</td></tr>';
        return;
    }

    dhFiltrados.forEach((dh, index) => {
        const tr = document.createElement('tr');
        tr.className = dh.situacion === 'Baja' ? 'baja' : '';
        tr.onclick = () => seleccionarDerechohabiente(dh, tr);
        tr.innerHTML = `<td><input type="radio" name="selDh" ${derechohabienteSeleccionado?.id === dh.id ? 'checked' : ''}></td>
            <td>${dh.numDoc}</td><td>${dh.apellidoPaterno}</td><td>${dh.apellidoMaterno}</td>
            <td>${dh.nombres}</td><td>${dh.fechaNac}</td><td>${dh.vinculo}</td><td>${dh.situacion}</td>`;
        tbody.appendChild(tr);
    });
}

function seleccionarDerechohabiente(dh, row) {
    document.querySelectorAll('.tabla-dh tbody tr').forEach(tr => tr.classList.remove('selected'));
    row.classList.add('selected');
    row.querySelector('input[type="radio"]').checked = true;
    derechohabienteSeleccionado = dh;
}

function filtrarDerechohabientes() { cargarTablaDerechohabientes(); }
function retornarBusqueda() { ocultarTodasVistas(); document.getElementById('vistaBusquedaTitular').style.display = 'block'; titularActual = null; derechohabienteSeleccionado = null; }

// ========== ALTA DE DERECHOHABIENTE ==========
function nuevoDerechohabiente() {
    ocultarTodasVistas();
    limpiarFormularioDH();
    // Mostrar datos del titular
    const tipoDocSelect = document.getElementById('tipoDocTitular');
    const tipoDocTexto = tipoDocSelect.options[tipoDocSelect.selectedIndex].text.split(':')[1]?.trim() || 'L.E / DNI';
    document.getElementById('altaTitularInfo').textContent = `${tipoDocTexto} - ${titularActual.numDoc}   ${titularActual.apellidoPaterno} ${titularActual.apellidoMaterno}, ${titularActual.nombres}`;
    document.getElementById('vistaAltaDerechohabiente').style.display = 'block';
}

function cambiarVinculo() {
    const vinculo = document.getElementById('vinculoFamiliar').value;
    document.getElementById('filaMesConcepcion').style.display = vinculo === 'GESTANTE' ? 'table-row' : 'none';
}

function retornarListaDH() { mostrarListaDerechohabientes(); }

// ========== BÚSQUEDA DE PERSONAS ==========
function abrirBusquedaPersonaDH(event) {
    if (event) event.preventDefault();
    ocultarTodasVistas();
    limpiarBusquedaPersonaDH();
    document.getElementById('vistaBusquedaPersonas').style.display = 'block';
}

async function buscarPersonaDH() {
    const numDoc = document.getElementById('bpNumDoc').value.trim();
    const fechaNac = document.getElementById('bpFechaNac').value.trim();

    if (!numDoc) { alert('Ingrese el número de documento'); return; }
    if (!fechaNac) { alert('Ingrese la fecha de nacimiento'); return; }

    // Validar formato de fecha
    if (!validarFechaCompletaDH(fechaNac)) {
        alert('Fecha inválida. Use el formato dd/mm/aaaa');
        return;
    }

    // Primero buscar en personas ficticias locales
    let persona = PERSONAS_DH.find(p => p.numDoc === numDoc);

    if (persona) {
        mostrarDatosPersonaEncontrada(persona, fechaNac);
        return;
    }

    // Si no está en ficticias, buscar en BD
    try {
        const response = await fetch(`api-consulta-dni.php?dni=${numDoc}`);
        const resultado = await response.json();

        if (resultado.success) {
            const data = resultado.data;
            persona = {
                tipoDoc: 'LE_DNI',
                numDoc: data.dni,
                fechaNac: fechaNac,
                paisDoc: 'PERU',
                apellidoPaterno: data.apellido_paterno,
                apellidoMaterno: data.apellido_materno,
                nombres: data.nombres,
                sexo: data.sexo
            };
            mostrarDatosPersonaEncontrada(persona, fechaNac);
        } else {
            mostrarMensajeAyudaPersonas();
        }
    } catch (error) {
        console.error('Error al consultar BD:', error);
        mostrarMensajeAyudaPersonas();
    }
}

function mostrarDatosPersonaEncontrada(persona, fechaNac) {
    // Mostrar datos en el formulario de búsqueda
    document.getElementById('bpApPaterno').value = persona.apellidoPaterno;
    document.getElementById('bpApMaterno').value = persona.apellidoMaterno;
    document.getElementById('bpNombres').value = persona.nombres;
    const sexoRadio = document.querySelector(`input[name="bpSexo"][value="${persona.sexo}"]`);
    if (sexoRadio) sexoRadio.checked = true;

    // ENVIAR DATOS AUTOMÁTICAMENTE al formulario de alta
    const tipoDoc = document.getElementById('bpTipoDoc');
    document.getElementById('dhTipoDoc').textContent = tipoDoc.options[tipoDoc.selectedIndex].text;
    document.getElementById('dhNumDoc').textContent = persona.numDoc;
    document.getElementById('dhApPaterno').textContent = persona.apellidoPaterno;
    document.getElementById('dhApMaterno').textContent = persona.apellidoMaterno;
    document.getElementById('dhNombres').textContent = persona.nombres;
    document.getElementById('dhPaisDoc').textContent = document.getElementById('bpPaisDoc').value;
    document.getElementById('dhFechaNac').textContent = fechaNac || persona.fechaNac;
    document.getElementById('dhSexo').textContent = persona.sexo === 'M' ? 'MASCULINO' : 'FEMENINO';

    window.personaEncontrada = persona;

    // Retornar automáticamente al formulario de alta
    alert('✓ Persona encontrada. Los datos han sido cargados.');
    retornarAltaDH();
}

function mostrarMensajeAyudaPersonas() {
    alert('No se encontró la persona.\n\n' +
        '💡 Puedes usar tu propio DNI si estás registrado como estudiante o docente.\n\n' +
        '═══════════════════════════════════════════════════════\n' +
        'DNIs de PRUEBA para DERECHOHABIENTES:\n' +
        '═══════════════════════════════════════════════════════\n' +
        '👨 HOMBRES ADULTOS:\n' +
        '   DNI: 00000011 | Fecha: 10/06/1988\n' +
        '   DNI: 00000012 | Fecha: 25/11/1975\n\n' +
        '👩 MUJERES ADULTAS:\n' +
        '   DNI: 00000021 | Fecha: 15/04/1990\n' +
        '   DNI: 00000022 | Fecha: 30/09/1985\n\n' +
        '👦 NIÑOS (Menores):\n' +
        '   DNI: 00000031 | Fecha: 05/03/2015 (Niño)\n' +
        '   DNI: 00000032 | Fecha: 18/12/2018 (Niña)\n' +
        '═══════════════════════════════════════════════════════');
}

function limpiarBusquedaPersonaDH() {
    document.getElementById('bpNumDoc').value = '';
    document.getElementById('bpFechaNac').value = '';
    document.getElementById('bpApPaterno').value = '';
    document.getElementById('bpApMaterno').value = '';
    document.getElementById('bpNombres').value = '';
    document.querySelectorAll('input[name="bpSexo"]').forEach(r => r.checked = false);
    window.personaEncontrada = null;
}

function grabarPersonaDH() {
    const apPaterno = document.getElementById('bpApPaterno').value.trim();
    const nombres = document.getElementById('bpNombres').value.trim();
    if (!apPaterno || !nombres) { alert('Primero busque una persona'); return; }

    const tipoDoc = document.getElementById('bpTipoDoc');
    document.getElementById('dhTipoDoc').textContent = tipoDoc.options[tipoDoc.selectedIndex].text;
    document.getElementById('dhNumDoc').textContent = document.getElementById('bpNumDoc').value;
    document.getElementById('dhApPaterno').textContent = apPaterno;
    document.getElementById('dhApMaterno').textContent = document.getElementById('bpApMaterno').value;
    document.getElementById('dhNombres').textContent = nombres;
    document.getElementById('dhPaisDoc').textContent = document.getElementById('bpPaisDoc').value;
    document.getElementById('dhFechaNac').textContent = document.getElementById('bpFechaNac').value;
    const sexoRadio = document.querySelector('input[name="bpSexo"]:checked');
    document.getElementById('dhSexo').textContent = sexoRadio ? (sexoRadio.value === 'M' ? 'MASCULINO' : 'FEMENINO') : '';

    retornarAltaDH();
}

function retornarAltaDH() {
    ocultarTodasVistas();
    document.getElementById('vistaAltaDerechohabiente').style.display = 'block';
}

// ========== DOMICILIO ==========
function abrirDomicilioDH(event, numDireccion) {
    if (event) event.preventDefault();
    direccionActual = numDireccion;
    ocultarTodasVistas();
    limpiarDomicilioDH();
    document.getElementById('vistaDomicilioDH').style.display = 'block';
}

function cargarDepartamentosDH() {
    const select = document.getElementById('domDepartamento');
    if (!select) return;
    select.innerHTML = '<option value="">-</option>';
    DEPARTAMENTOS.forEach(dep => { select.innerHTML += `<option value="${dep.codigo}">${dep.nombre}</option>`; });
}

function cargarProvinciasDH() {
    const depCodigo = document.getElementById('domDepartamento').value;
    const selectProv = document.getElementById('domProvincia');
    const selectDist = document.getElementById('domDistrito');
    selectProv.innerHTML = '<option value="">-</option>';
    selectDist.innerHTML = '<option value="">-</option>';
    if (depCodigo && PROVINCIAS[depCodigo]) {
        PROVINCIAS[depCodigo].forEach(prov => { selectProv.innerHTML += `<option value="${prov.codigo}">${prov.nombre}</option>`; });
    }
}

function cargarDistritosDH() {
    const depCodigo = document.getElementById('domDepartamento').value;
    const provCodigo = document.getElementById('domProvincia').value;
    const selectDist = document.getElementById('domDistrito');
    selectDist.innerHTML = '<option value="">-</option>';
    const key = `${depCodigo}-${provCodigo}`;
    if (DISTRITOS[key]) {
        DISTRITOS[key].forEach(dist => { selectDist.innerHTML += `<option value="${dist.codigo}">${dist.nombre}</option>`; });
    }
}

function aceptarDomicilioDH() {
    const tipoVia = document.getElementById('domTipoVia').value;
    const nombreVia = document.getElementById('domNombreVia').value;
    const numeroVia = document.getElementById('domNumeroVia').value;
    const distrito = document.getElementById('domDistrito');
    const distritoNombre = distrito.options[distrito.selectedIndex]?.text || '';

    let direccion = '';
    if (tipoVia) direccion += tipoVia + '. ';
    if (nombreVia) direccion += nombreVia + ' ';
    if (numeroVia) direccion += numeroVia + '. ';
    if (distritoNombre && distritoNombre !== '-') direccion += distritoNombre;

    if (direccionActual === 1) {
        document.getElementById('dhPrimeraDireccion').textContent = direccion;
    } else {
        document.getElementById('dhSegundaDireccion').textContent = direccion;
    }
    retornarAltaDH();
}

function limpiarDomicilioDH() {
    document.getElementById('domDepartamento').value = '';
    document.getElementById('domProvincia').innerHTML = '<option value="">-</option>';
    document.getElementById('domDistrito').innerHTML = '<option value="">-</option>';
    document.getElementById('domTipoVia').value = '';
    document.getElementById('domNombreVia').value = '';
    document.getElementById('domNumeroVia').value = '';
    document.getElementById('domDpto').value = '';
    document.getElementById('domInterior').value = '';
    document.getElementById('domManzana').value = '';
    document.getElementById('domLote').value = '';
    document.getElementById('domKm').value = '';
    document.getElementById('domBlock').value = '';
    document.getElementById('domEtapa').value = '';
    document.getElementById('domTipoZona').value = '';
    document.getElementById('domNombreZona').value = '';
    document.getElementById('domReferencia').value = '';
}

// ========== GRABAR DERECHOHABIENTE ==========
function grabarDerechohabiente() {
    const vinculo = document.getElementById('vinculoFamiliar').value;
    const numDoc = document.getElementById('dhNumDoc').textContent;
    const nombres = document.getElementById('dhNombres').textContent;

    if (!vinculo) { alert('Seleccione el vínculo familiar'); return; }
    if (!numDoc || !nombres) { alert('Ingrese los datos del derechohabiente usando "Búsqueda de persona"'); return; }

    const vinculoSelect = document.getElementById('vinculoFamiliar');
    const docVinculoSelect = document.getElementById('docSustentaVinculo');

    const nuevoDerechohabiente = {
        id: Date.now(),
        titularNumDoc: titularActual.numDoc,
        tipoDoc: document.getElementById('dhTipoDoc').textContent,
        numDoc: numDoc,
        apellidoPaterno: document.getElementById('dhApPaterno').textContent,
        apellidoMaterno: document.getElementById('dhApMaterno').textContent,
        nombres: nombres,
        fechaNac: document.getElementById('dhFechaNac').textContent,
        sexo: document.getElementById('dhSexo').textContent,
        paisDoc: document.getElementById('dhPaisDoc').textContent,
        vinculo: vinculoSelect.options[vinculoSelect.selectedIndex].text,
        vinculoValue: vinculo,
        docVinculo: docVinculoSelect.options[docVinculoSelect.selectedIndex].text,
        docVinculoValue: docVinculoSelect.value,
        numDocVinculo: document.getElementById('numDocVinculo').value,
        direccion: document.getElementById('dhPrimeraDireccion').textContent,
        telefono: document.getElementById('dhTelefono').value,
        codCiudad: document.getElementById('dhCodCiudad').value,
        correo: document.getElementById('dhCorreo').value,
        situacion: 'Activo',
        fechaRegistro: new Date().toLocaleDateString('es-PE')
    };

    derechohabientesRegistrados.push(nuevoDerechohabiente);
    guardarDerechohabientesStorage();
    mostrarConstanciaAlta(nuevoDerechohabiente);
}

function mostrarConstanciaAlta(dh) {
    ocultarTodasVistas();

    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const now = new Date();
    const fechaHoy = now.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const nroOrden = Math.floor(Math.random() * 9000000) + 1000000;
    const ruc = usuarioData.ruc || '10159403322';
    const razonSocial = usuarioData.razonSocial || 'ALDAVE ROJAS EUFEMIO JOAQUIN';

    // === VERSIÓN PANTALLA ===
    document.getElementById('constEmpPantalla').textContent = `RUC: ${ruc} - ${razonSocial}`;
    document.getElementById('constTitPantalla').textContent = `Tipo y Nro. de Documento: L.E / DNI - ${titularActual.numDoc}\nApellidos y Nombres: ${titularActual.apellidoPaterno} ${titularActual.apellidoMaterno}, ${titularActual.nombres}`;

    document.getElementById('constDhIdentPantalla').innerHTML = `
        Tipo y Nro. de documento: ${dh.tipoDoc} - ${dh.numDoc}<br>
        Fecha de Nac.: ${dh.fechaNac}<br>
        País Emisor del Documento: ${dh.paisDoc || 'PERÚ'}<br>
        Apellidos y Nombres: ${dh.apellidoPaterno} ${dh.apellidoMaterno}, ${dh.nombres}<br>
        Estado Civil: ${dh.vinculo === 'CONYUGE' ? 'CASADO' : 'SOLTERO'}<br>
        Sexo: ${dh.sexo}
    `;

    document.getElementById('constDhVincPantalla').innerHTML = `
        Tipo de Vínculo: ${dh.vinculo}<br>
        Tipo Documento que Sustenta el Vínculo: ${dh.docVinculo || '-'}<br>
        Nro. de Documento que Sustenta el Vínculo: ${dh.numDocVinculo || '-'}
    `;

    document.getElementById('constDhDirPantalla').innerHTML = `
        Dirección 1: ${dh.direccion || '-'}<br>
        Ubigeo de la Dirección 1: ${dh.direccion ? '-CALLAO-CARMEN DE LA LEGUA-REYNOSO' : '-'}<br>
        Dirección 2:<br>
        Ubigeo de la Dirección 2:<br>
        Referente para Centro Asistencial EsSalud: ${dh.direccion || '-'}<br>
        Teléfono: (Cód. de Ciudad + Nro. de Teléfono): ${dh.codCiudad && dh.telefono ? dh.codCiudad + dh.telefono : '-'}<br>
        Correo Electrónico: ${dh.correo || '-'}
    `;

    // === VERSIÓN IMPRESIÓN ===
    document.getElementById('constFechaHoy').textContent = fechaHoy;
    document.getElementById('constNroOrden').textContent = nroOrden;
    document.getElementById('constEmpRuc').textContent = ruc;
    document.getElementById('constEmpRazon').textContent = razonSocial;
    document.getElementById('constTitDoc').textContent = `L.E / DNI - ${titularActual.numDoc}`;
    document.getElementById('constTitNombres').textContent = `${titularActual.apellidoPaterno} ${titularActual.apellidoMaterno}, ${titularActual.nombres}`;

    document.getElementById('constDhFechaReg').textContent = fechaHoy;
    document.getElementById('constDhDoc').textContent = `${dh.tipoDoc} - ${dh.numDoc}`;
    document.getElementById('constDhFechaNac').textContent = dh.fechaNac;
    document.getElementById('constDhPais').textContent = dh.paisDoc || 'PERÚ';
    document.getElementById('constDhNombres').textContent = `${dh.apellidoPaterno} ${dh.apellidoMaterno}, ${dh.nombres}`;
    document.getElementById('constDhEstadoCivil').textContent = dh.vinculo === 'CONYUGE' ? 'CASADO' : 'SOLTERO';
    document.getElementById('constDhSexo').textContent = dh.sexo;
    document.getElementById('constDhVinculo').textContent = dh.vinculo;
    document.getElementById('constDhTipoDocVinculo').textContent = dh.docVinculo || '-';
    document.getElementById('constDhNroDocVinculo').textContent = dh.numDocVinculo || '-';
    document.getElementById('constDhDir1').textContent = dh.direccion || '-';
    document.getElementById('constDhUbigeo1').textContent = dh.direccion ? '-CALLAO-CARMEN DE LA LEGUA-REYNOSO' : '-';
    document.getElementById('constDhRefEssalud').textContent = dh.direccion || '-';
    document.getElementById('constDhTelefono').textContent = dh.codCiudad && dh.telefono ? `1 ${dh.codCiudad}${dh.telefono}` : '-';
    document.getElementById('constDhCorreo').textContent = dh.correo || '-';

    document.getElementById('vistaConstanciaAlta').style.display = 'block';
}

function imprimirConstanciaDH() { window.print(); }

// ========== MODIFICAR ==========
function modificarDerechohabiente() {
    if (!derechohabienteSeleccionado) { alert('Seleccione un derechohabiente de la tabla'); return; }
    if (derechohabienteSeleccionado.situacion === 'Baja') { alert('No se puede modificar un derechohabiente dado de baja'); return; }

    ocultarTodasVistas();
    const tipoDocSelect = document.getElementById('tipoDocTitular');
    const tipoDocTexto = tipoDocSelect.options[tipoDocSelect.selectedIndex].text.split(':')[1]?.trim() || 'L.E / DNI';
    document.getElementById('altaTitularInfo').textContent = `${tipoDocTexto} - ${titularActual.numDoc}   ${titularActual.apellidoPaterno} ${titularActual.apellidoMaterno}, ${titularActual.nombres}`;

    document.getElementById('vinculoFamiliar').value = derechohabienteSeleccionado.vinculoValue || '';
    document.getElementById('dhTipoDoc').textContent = derechohabienteSeleccionado.tipoDoc;
    document.getElementById('dhNumDoc').textContent = derechohabienteSeleccionado.numDoc;
    document.getElementById('dhApPaterno').textContent = derechohabienteSeleccionado.apellidoPaterno;
    document.getElementById('dhApMaterno').textContent = derechohabienteSeleccionado.apellidoMaterno;
    document.getElementById('dhNombres').textContent = derechohabienteSeleccionado.nombres;
    document.getElementById('dhFechaNac').textContent = derechohabienteSeleccionado.fechaNac;
    document.getElementById('dhSexo').textContent = derechohabienteSeleccionado.sexo;
    document.getElementById('dhPaisDoc').textContent = derechohabienteSeleccionado.paisDoc;
    document.getElementById('dhPrimeraDireccion').textContent = derechohabienteSeleccionado.direccion || '';
    document.getElementById('dhTelefono').value = derechohabienteSeleccionado.telefono || '';
    document.getElementById('dhCorreo').value = derechohabienteSeleccionado.correo || '';

    document.getElementById('vistaAltaDerechohabiente').style.display = 'block';
}

// ========== BAJA ==========
function bajaDerechohabiente() {
    if (!derechohabienteSeleccionado) { alert('Seleccione un derechohabiente de la tabla'); return; }
    if (derechohabienteSeleccionado.situacion === 'Baja') { alert('Este derechohabiente ya está dado de baja'); return; }

    ocultarTodasVistas();
    document.getElementById('bajaDhDoc').textContent = `${derechohabienteSeleccionado.tipoDoc} - ${derechohabienteSeleccionado.numDoc}`;
    document.getElementById('bajaDhNombres').textContent = `${derechohabienteSeleccionado.apellidoPaterno} ${derechohabienteSeleccionado.apellidoMaterno}, ${derechohabienteSeleccionado.nombres}`;
    document.getElementById('bajaDhVinculo').textContent = derechohabienteSeleccionado.vinculo;
    document.getElementById('bajaDhFechaNac').textContent = derechohabienteSeleccionado.fechaNac;
    document.getElementById('bajaDhSexo').textContent = derechohabienteSeleccionado.sexo;
    document.getElementById('fechaBajaDH').valueAsDate = new Date();
    document.getElementById('vistaBajaDerechohabiente').style.display = 'block';
}

function confirmarBajaDH() {
    const motivo = document.getElementById('motivoBajaDH').value;
    const fecha = document.getElementById('fechaBajaDH').value;
    if (!motivo) { alert('Seleccione el motivo de baja'); return; }
    if (!fecha) { alert('Ingrese la fecha de baja'); return; }

    const index = derechohabientesRegistrados.findIndex(dh => dh.id === derechohabienteSeleccionado.id);
    if (index !== -1) {
        derechohabientesRegistrados[index].situacion = 'Baja';
        derechohabientesRegistrados[index].motivoBaja = motivo;
        derechohabientesRegistrados[index].fechaBaja = fecha;
        guardarDerechohabientesStorage();
    }
    alert('Baja registrada correctamente');
    mostrarListaDerechohabientes();
}

// ========== CONSULTAR ==========
function consultarDerechohabiente() {
    if (!derechohabienteSeleccionado) { alert('Seleccione un derechohabiente de la tabla'); return; }
    alert(`DATOS DEL DERECHOHABIENTE\n-------------------------\nDocumento: ${derechohabienteSeleccionado.tipoDoc} - ${derechohabienteSeleccionado.numDoc}\nNombres: ${derechohabienteSeleccionado.apellidoPaterno} ${derechohabienteSeleccionado.apellidoMaterno}, ${derechohabienteSeleccionado.nombres}\nFecha Nac.: ${derechohabienteSeleccionado.fechaNac}\nSexo: ${derechohabienteSeleccionado.sexo}\nVínculo: ${derechohabienteSeleccionado.vinculo}\nSituación: ${derechohabienteSeleccionado.situacion}`);
}

// ========== LIMPIAR FORMULARIO ==========
function limpiarFormularioDH() {
    document.getElementById('vinculoFamiliar').value = '';
    document.getElementById('docSustentaVinculo').value = '';
    document.getElementById('numDocVinculo').value = '';
    document.getElementById('mesConcepcion').value = '';
    document.getElementById('filaMesConcepcion').style.display = 'none';
    document.getElementById('dhTipoDoc').textContent = '';
    document.getElementById('dhNumDoc').textContent = '';
    document.getElementById('dhApPaterno').textContent = '';
    document.getElementById('dhApMaterno').textContent = '';
    document.getElementById('dhNombres').textContent = '';
    document.getElementById('dhFechaNac').textContent = '';
    document.getElementById('dhSexo').textContent = '';
    document.getElementById('dhPaisDoc').textContent = '';
    document.getElementById('dhPrimeraDireccion').textContent = '';
    document.getElementById('dhSegundaDireccion').textContent = '';
    document.getElementById('dhCodCiudad').value = '';
    document.getElementById('dhTelefono').value = '';
    document.getElementById('dhCorreo').value = '';
}

// ========== STORAGE ==========
function guardarDerechohabientesStorage() { sessionStorage.setItem('derechohabientes', JSON.stringify(derechohabientesRegistrados)); }
function cargarDerechohabientesStorage() { const data = sessionStorage.getItem('derechohabientes'); if (data) derechohabientesRegistrados = JSON.parse(data); }

// ========== FUNCIÓN PARA FORMATEAR FECHA (dd/mm/aaaa) ==========
function formatearFechaDH(input) {
    // Obtener solo números
    let valor = input.value.replace(/\D/g, '');

    // Limitar a 8 dígitos
    if (valor.length > 8) {
        valor = valor.substring(0, 8);
    }

    // Validar día (máximo 31)
    if (valor.length >= 2) {
        let dia = parseInt(valor.substring(0, 2), 10);
        if (dia > 31) dia = 31;
        if (dia < 1 && valor.length >= 2) dia = 1;
        valor = dia.toString().padStart(2, '0') + valor.substring(2);
    }

    // Validar mes (máximo 12)
    if (valor.length >= 4) {
        let mes = parseInt(valor.substring(2, 4), 10);
        if (mes > 12) mes = 12;
        if (mes < 1 && valor.length >= 4) mes = 1;
        valor = valor.substring(0, 2) + mes.toString().padStart(2, '0') + valor.substring(4);
    }

    // Validar año
    if (valor.length >= 8) {
        let anio = parseInt(valor.substring(4, 8), 10);
        const anioActual = new Date().getFullYear();
        if (anio > anioActual) anio = anioActual;
        if (anio < 1900) anio = 1900;
        valor = valor.substring(0, 4) + anio.toString();
    }

    // Formatear con slashes
    let fechaFormateada = '';
    if (valor.length > 0) {
        fechaFormateada = valor.substring(0, 2);
    }
    if (valor.length > 2) {
        fechaFormateada += '/' + valor.substring(2, 4);
    }
    if (valor.length > 4) {
        fechaFormateada += '/' + valor.substring(4, 8);
    }

    input.value = fechaFormateada;
}

// Validar fecha completa
function validarFechaCompletaDH(fecha) {
    if (!fecha || fecha.length !== 10) return false;

    const partes = fecha.split('/');
    if (partes.length !== 3) return false;

    const dia = parseInt(partes[0], 10);
    const mes = parseInt(partes[1], 10);
    const anio = parseInt(partes[2], 10);

    if (isNaN(dia) || isNaN(mes) || isNaN(anio)) return false;
    if (dia < 1 || dia > 31) return false;
    if (mes < 1 || mes > 12) return false;
    if (anio < 1900 || anio > new Date().getFullYear()) return false;

    // Validar días según el mes
    const diasPorMes = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    // Año bisiesto
    if ((anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0)) {
        diasPorMes[1] = 29;
    }

    if (dia > diasPorMes[mes - 1]) return false;

    return true;
}

// ========== INICIALIZAR EVENTOS DE FECHA ==========
document.addEventListener('DOMContentLoaded', function () {
    // Agregar evento de formato a campos de fecha
    const camposFecha = document.querySelectorAll('input[placeholder="dd/mm/aaaa"]');
    camposFecha.forEach(campo => {
        campo.setAttribute('maxlength', '10');
        campo.addEventListener('input', function () {
            formatearFechaDH(this);
        });
    });
});

console.log('✅ Módulo Derechohabientes cargado con integración BD');
// ========== MENÚ DESPLEGABLE DE EMPRESA ==========
/**
 * Toggle del menú desplegable de empresa
 */
function toggleMenuEmpresa(event) {
    event.stopPropagation();
    var menu = document.getElementById('menuEmpresa');
    var link = document.querySelector('.empresa-link');
    
    if (menu.classList.contains('show')) {
        menu.classList.remove('show');
        if (link) link.classList.remove('active');
    } else {
        menu.classList.add('show');
        if (link) link.classList.add('active');
        // Actualizar datos del dropdown con la información de sesión
        actualizarDatosDropdown();
    }
}

/**
 * Actualizar datos del dropdown con información de la empresa
 */
function actualizarDatosDropdown() {
    var nombreEl = document.getElementById('dropdownEmpresaNombre');
    var rucEl = document.getElementById('dropdownEmpresaRuc');
    var usuarioEl = document.getElementById('dropdownUsuario');
    
    // Intentar obtener de empresaActual primero
    var empresaData = sessionStorage.getItem('empresaActual');
    if (empresaData) {
        try {
            var empresa = JSON.parse(empresaData);
            if (nombreEl && empresa.razonSocial) nombreEl.textContent = empresa.razonSocial;
            if (rucEl && empresa.ruc) rucEl.textContent = empresa.ruc;
            if (usuarioEl && empresa.usuario) usuarioEl.textContent = empresa.usuario;
            return;
        } catch(e) {
            console.log('Error parsing empresaActual:', e);
        }
    }
    
    // Si no hay empresaActual, intentar con sunat_usuario
    var usuarioData = sessionStorage.getItem('sunat_usuario');
    if (usuarioData) {
        try {
            var usuario = JSON.parse(usuarioData);
            if (nombreEl && usuario.razonSocial) nombreEl.textContent = usuario.razonSocial;
            if (rucEl && usuario.ruc) rucEl.textContent = usuario.ruc;
            if (usuarioEl && usuario.usuario) usuarioEl.textContent = usuario.usuario;
            return;
        } catch(e) {
            console.log('Error parsing sunat_usuario:', e);
        }
    }
    
    // Si no hay datos de sesión, mostrar que no hay sesión
    if (nombreEl) nombreEl.textContent = 'Sin sesión activa';
    if (rucEl) rucEl.textContent = '---';
    if (usuarioEl) usuarioEl.textContent = '---';
}

/**
 * Cerrar menú al hacer clic fuera
 */
document.addEventListener('click', function(e) {
    var menu = document.getElementById('menuEmpresa');
    var container = document.querySelector('.empresa-dropdown-container');
    var link = document.querySelector('.empresa-link');
    
    if (menu && container && !container.contains(e.target)) {
        menu.classList.remove('show');
        if (link) link.classList.remove('active');
    }
});

/**
 * Funciones de operaciones del menú
 */
function verFichaRuc() {
    mostrarNotificacion('Abriendo Ficha RUC...', 'info');
    // Aquí se abriría la ficha RUC en una nueva ventana o modal
    toggleMenuEmpresa(event);
}

function actualizarDatosRuc() {
    mostrarNotificacion('Función de actualizar datos del RUC', 'info');
    var menu = document.getElementById('menuEmpresa');
    if (menu) menu.classList.remove('show');
}

function adminUsuariosSecundarios() {
    mostrarNotificacion('Administración de usuarios secundarios', 'info');
    var menu = document.getElementById('menuEmpresa');
    if (menu) menu.classList.remove('show');
}

function cambiarClave() {
    mostrarNotificacion('Función de cambiar clave', 'info');
    var menu = document.getElementById('menuEmpresa');
    if (menu) menu.classList.remove('show');
}

function modificarPreguntaSegura() {
    mostrarNotificacion('Función de modificar pregunta segura', 'info');
    var menu = document.getElementById('menuEmpresa');
    if (menu) menu.classList.remove('show');
}