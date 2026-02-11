<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>REMYPE - Registro de Trabajadores</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/remype.css">
    <link rel="stylesheet" href="css/remype-paso2.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>

<body>
    <!-- Header Superior -->
    <div class="header-top-bar">
        <div class="header-top-content">
            <span class="header-link">GUÍA DE ACCESO AL REMYPE</span>
            <span class="header-separator">|</span>
            <a href="#" class="header-link" onclick="cerrarSesion()">CERRAR SESIÓN</a>
        </div>
    </div>

    <!-- Header Principal REMYPE con imagen banner -->
    <header class="header-remype">
        <div class="header-banner-container">
            <img src="img/banner.png" alt="REMYPE - Registro Nacional de la Micro y Pequeña Empresa"
                class="header-banner">
        </div>
    </header>

    <!-- Contenedor Principal Centrado -->
    <div class="page-wrapper">
        <div class="page-container">
            <!-- Barra de Bienvenida -->
            <div class="welcome-bar">
                <div class="welcome-text">
                    <span>BIENVENIDO(A) AL REMYPE : <strong id="rucUsuario">20611373831</strong></span>
                    <br>
                    <span id="razonSocialUsuario" class="razon-social">GIABRANT IMPORTS S.A.C.</span>
                </div>
            </div>

            <!-- Contenedor del formulario -->
            <div class="main-container">
                <!-- Sidebar - Desde Paso 2 se muestra Trabajadores -->
                <aside class="sidebar">
                    <button class="btn-navegacion">Navegación</button>
                    <div class="nav-item" onclick="window.location.href='remype.php'">
                        <i class="fas fa-home"></i>
                        <span>Empresa</span>
                    </div>
                    <div class="nav-item active">
                        <i class="fas fa-star"></i>
                        <span>Trabajadores</span>
                    </div>
                    <button class="btn-solicitud">Solicitud Incompleta</button>
                </aside>

                <!-- Contenido Principal -->
                <main class="content">
                    <!-- Título del Paso -->
                    <div class="paso-header">
                        <div class="paso-numero">
                            <span class="numero">2</span>
                        </div>
                        <div class="paso-titulo">
                            <span class="paso-text">Paso</span>
                            <span class="registro-text">Registro de Trabajadores</span>
                        </div>
                    </div>

                    <!-- Sección: Listado de Trabajadores -->
                    <div class="section">
                        <div class="section-header">
                            <span>LISTADO DE TRABAJADORES</span>
                        </div>
                        <div class="section-content">
                            <!-- Mensaje de éxito cuando se guarda un trabajador -->
                            <div id="mensajeExito" class="mensaje-exito" style="display:none;">
                                <i class="fas fa-info-circle"></i>
                                <span id="mensajeTexto">JOSE ABEL ORTIZ ha sido Registrado como Trabajador
                                    Satisfactoriamente</span>
                                <button onclick="cerrarMensajeExito()">×</button>
                            </div>

                            <!-- Tabla de trabajadores -->
                            <div class="tabla-trabajadores-container">
                                <table class="tabla-trabajadores">
                                    <thead>
                                        <tr>
                                            <th>DNI</th>
                                            <th>Apellidos</th>
                                            <th>Nombres</th>
                                            <th>Seguro Elegido</th>
                                            <th>Nro. Dep.</th>
                                            <th>Cargo</th>
                                            <th>Accion</th>
                                            <th>Accion</th>
                                            <th>Accion</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tablaTrabajadores">
                                        <tr class="no-records">
                                            <td colspan="9">No records found.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <!-- Mensaje cuando no hay trabajadores -->
                            <div class="alerta-trabajadores">
                                <span class="alerta-text">Se Encontraron 0 Trabajadores.</span>
                            </div>

                            <!-- Información importante -->
                            <div class="info-importante">
                                <span>* Si el trabajador tiene Dependientes Registrados No sera posible su
                                    Eliminacion.</span><br>
                                <span>** Leyenda : T = Trabajador , R = Representante Legal</span>
                            </div>

                            <!-- Botones de acción -->
                            <div class="botones-accion">
                                <button class="btn-nuevo-trabajador" onclick="abrirFormularioTrabajador()">
                                    Nuevo Trabajador
                                </button>
                                <button class="btn-continuar-registro" onclick="continuarConRegistro()">
                                    <i class="fas fa-check-circle"></i>
                                    Continuar con el Registro
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    </div>

    <!-- Modal de Bienvenida al Paso 2 -->
    <div id="modalBienvenidaPaso2" class="modal">
        <div class="modal-content">
            <button class="modal-close" onclick="cerrarModalBienvenida()">&times;</button>
            <div class="modal-header">
                <span>Mensaje Importante</span>
            </div>
            <div class="modal-body">
                <p class="modal-step">BIENVENIDO AL PASO 2</p>
                <p class="modal-message">Ahora debe registrar a sus <span
                        class="modal-highlight-inline">TRABAJADORES</span> y sus</p>
                <p class="modal-message"><span class="modal-highlight-inline">DEPENDIENTES</span> para continuar con el
                    Registro.</p>
                <div class="modal-image">
                    <div class="trabajadores-icon">
                        <i class="fas fa-user"></i>
                        <i class="fas fa-users"></i>
                    </div>
                </div>
            </div>
            <button class="btn-aceptar" onclick="cerrarModalBienvenida()">Aceptar</button>
        </div>
    </div>

    <!-- Modal: Formulario de Registro de Trabajador -->
    <div id="modalFormularioTrabajador" class="modal modal-formulario">
        <div class="modal-content modal-formulario-content">
            <button class="modal-close" onclick="cerrarFormularioTrabajador()">&times;</button>
            <div class="modal-header">
                <span>Formulario : Registro y/o Actualizacion de Datos Personales del Trabajador</span>
            </div>
            <div class="modal-body modal-formulario-body">
                <form id="formTrabajador">
                    <!-- Sección: Datos del Trabajador -->
                    <div class="form-section">
                        <div class="form-section-header">
                            <span>Datos del Trabajador(es)</span>
                        </div>
                        <div class="form-section-content">
                            <div class="form-row-modal">
                                <label>Documento de Identidad:</label>
                                <div class="form-inline">
                                    <select id="tipoDocumentoTrabajador" class="select-documento-modal">
                                        <option value="DNI">DOCUMENTO NACIONAL DE IDENTIDAD</option>
                                        <option value="CE">CARNET DE EXTRANJERÍA</option>
                                        <option value="PASAPORTE">PASAPORTE</option>
                                    </select>
                                    <input type="text" id="numeroDocumentoTrabajador" class="input-documento-modal"
                                        maxlength="8" placeholder="">
                                    <button type="button" class="btn-validar-dni"
                                        onclick="validarDNITrabajador()">Validar DNI</button>
                                    <button type="button" class="btn-ayuda-dni" onclick="mostrarAyudaDNITrabajador()"
                                        title="Ver DNIs de prueba disponibles">
                                        <i class="fas fa-info-circle"></i>
                                    </button>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>

                            <div class="form-row-modal">
                                <label>Apellido Paterno :</label>
                                <input type="text" id="apellidoPaternoTrabajador" class="input-text-modal" readonly>
                            </div>

                            <div class="form-row-modal">
                                <label>Apellido Materno :</label>
                                <input type="text" id="apellidoMaternoTrabajador" class="input-text-modal" readonly>
                            </div>

                            <div class="form-row-modal">
                                <label>Nombres :</label>
                                <input type="text" id="nombresTrabajador" class="input-text-modal" readonly>
                            </div>

                            <div class="form-row-modal">
                                <label>Fecha de Nacimiento :</label>
                                <input type="date" id="fechaNacimientoTrabajador" class="input-text-modal">
                            </div>

                            <div class="form-row-modal">
                                <label>Genero :</label>
                                <select id="generoTrabajador" class="select-small-modal">
                                    <option value="Masculino">Masculino</option>
                                    <option value="Femenino">Femenino</option>
                                </select>
                            </div>

                            <div class="form-row-modal">
                                <label>Tipo de Contrato:</label>
                                <div class="form-inline">
                                    <select id="tipoContrato" class="select-normal-modal">
                                        <option value="">Seleccionar</option>
                                        <option value="A_DOMICILIO">A DOMICILIO</option>
                                        <option value="A_PLAZO_INDETERMINADO">A PLAZO INDETERMINADO - D.LEG. 728
                                        </option>
                                        <option value="A_TIEMPO_PARCIAL">A TIEMPO PARCIAL</option>
                                        <option value="DE_EMERGENCIA">DE EMERGENCIA</option>
                                        <option value="DE_EXTRANJERO">DE EXTRANJERO - D.LEG. 689</option>
                                        <option value="DE_SUPLENCIA">DE SUPLENCIA</option>
                                        <option value="DE_TEMPORADA">DE TEMPORADA</option>
                                        <option value="INTERMITENTE">INTERMITENTE</option>
                                        <option value="MIGRANTE_ANDINO">MIGRANTE ANDINO DECISION 545</option>
                                        <option value="OCASIONAL">OCASIONAL</option>
                                        <option value="OBRA_DETERMINADA">PARA OBRA DETERMINADA O SERVICIO ESPECIFICO
                                        </option>
                                        <option value="INICIO_INCREMENTO">POR INICIO O INCREMENTO DE ACTIVIDAD</option>
                                        <option value="NECESIDADES_MERCADO">POR NECESIDADES DEL MERCADO</option>
                                        <option value="RECONVERSION_EMPRESARIAL">POR RECONVERSION EMPRESARIAL</option>
                                    </select>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>

                            <div class="form-row-modal">
                                <label>Ocupación :</label>
                                <div class="form-inline">
                                    <input type="text" id="ocupacion" class="input-text-modal ocupacion-input" readonly
                                        placeholder="">
                                    <span class="required-mark">(*)</span>
                                    <button type="button" class="btn-buscar"
                                        onclick="abrirBuscadorOcupaciones()">Buscar</button>
                                </div>
                            </div>

                            <div class="form-row-modal">
                                <label>Tipo de Regimen Laboral:</label>
                                <div class="form-inline">
                                    <select id="tipoRegimenLaboral" class="select-normal-modal">
                                        <option value="">Seleccionar</option>
                                        <option value="ESPECIAL">REGIMEN LABORAL ESPECIAL</option>
                                        <option value="GENERAL">REGIMEN LABORAL GENERAL</option>
                                    </select>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>

                            <div class="form-row-modal">
                                <label>Tipo de Seguro:</label>
                                <div class="form-inline">
                                    <select id="tipoSeguro" class="select-normal-modal">
                                        <option value="">Seleccionar</option>
                                        <option value="SIS_MICROEMPRESAS">SISTEMA INTEGRAL DE SALUD (SOLO MICROEMPRESAS)
                                        </option>
                                        <option value="ESSALUD">ESSALUD</option>
                                        <option value="EPS">EPS / SERVICIOS PROPIOS</option>
                                    </select>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>

                            <div class="form-row-modal">
                                <label>Tipo de Regimen pensionario:</label>
                                <div class="form-inline">
                                    <select id="tipoRegimenPensionario" class="select-normal-modal">
                                        <option value="">Seleccionar</option>
                                        <option value="ONP">DECRETO LEY 19990 - SISTEMA NACIONAL DE PENSIONES</option>
                                        <option value="SPP_INTEGRA">SPP INTEGRA</option>
                                        <option value="SPP_HORIZONTE">SPP HORIZONTE</option>
                                        <option value="SPP_PROFUTURO">SPP PROFUTURO</option>
                                        <option value="SPP_PRIMA">SPP PRIMA</option>
                                        <option value="SIN_REGIMEN">SIN REGIMEN PENSIONARIO</option>
                                        <option value="SPP_HABITAT">SPP HABITAT</option>
                                    </select>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>

                            <div class="form-row-modal">
                                <label>Trabajador con Discapacidad:</label>
                                <select id="trabajadorDiscapacidad" class="select-small-modal">
                                    <option value="No">NO</option>
                                    <option value="Si">SI</option>
                                </select>
                            </div>

                            <div class="form-row-modal">
                                <label>Trabajador es Socio :</label>
                                <select id="trabajadorSocio" class="select-small-modal">
                                    <option value="No">NO</option>
                                    <option value="Si">SI</option>
                                </select>
                            </div>

                            <div class="form-row-modal">
                                <label>Trabajador es Familiar de Socio :</label>
                                <select id="trabajadorFamiliar" class="select-small-modal">
                                    <option value="No">NO</option>
                                    <option value="Si">SI</option>
                                </select>
                            </div>

                            <div class="form-row-modal">
                                <label>Numero de Telefono :</label>
                                <div class="form-inline">
                                    <input type="text" id="telefonoTrabajador" class="input-text-modal" maxlength="12"
                                        placeholder="">
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>

                            <div class="form-row-modal">
                                <label>Correo Electronico :</label>
                                <div class="form-inline">
                                    <input type="email" id="correoTrabajador" class="input-text-modal" placeholder="">
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Sección: Domicilio del Trabajador -->
                    <div class="form-section">
                        <div class="form-section-header">
                            <span>Domicilio del Trabajador</span>
                        </div>
                        <div class="form-section-content">
                            <div class="form-row-modal">
                                <label>Departamento:</label>
                                <div class="form-inline">
                                    <select id="departamentoTrabajador" class="select-normal-modal"
                                        onchange="cargarProvinciasTrabajador()">
                                        <option value="">Seleccionar</option>
                                        <option value="LIMA">LIMA</option>
                                        <option value="AREQUIPA">AREQUIPA</option>
                                        <option value="CUSCO">CUSCO</option>
                                        <option value="PIURA">PIURA</option>
                                        <option value="LA LIBERTAD">LA LIBERTAD</option>
                                        <option value="LAMBAYEQUE">LAMBAYEQUE</option>
                                        <option value="JUNIN">JUNIN</option>
                                        <option value="CALLAO">CALLAO</option>
                                    </select>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>

                            <div class="form-row-modal">
                                <label>Provincia:</label>
                                <div class="form-inline">
                                    <select id="provinciaTrabajador" class="select-normal-modal"
                                        onchange="cargarDistritosTrabajador()">
                                        <option value="">Seleccionar</option>
                                    </select>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>

                            <div class="form-row-modal">
                                <label>Distrito:</label>
                                <div class="form-inline">
                                    <select id="distritoTrabajador" class="select-normal-modal">
                                        <option value="">Seleccionar</option>
                                    </select>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>

                            <div class="form-row-modal">
                                <label>Direccion :</label>
                                <div class="form-inline">
                                    <textarea id="direccionTrabajador" class="textarea-direccion" rows="3"
                                        placeholder=""></textarea>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Mensaje de advertencia -->
                    <div class="mensaje-verificacion-modal">
                        <i class="fas fa-info-circle"></i>
                        <span>VERIFIQUE LA INFORMACION INGRESADA PORQUE UNA VEZ ACEPTADA LA SOLICITUD, NO HAY LUGAR A
                            MODIFICACION ALGUNA</span>
                    </div>

                    <!-- Campos requeridos -->
                    <div class="campos-requeridos">
                        <span>(*) Campos Requeridos</span>
                    </div>

                    <!-- Botones del formulario -->
                    <div class="botones-formulario">
                        <button type="button" class="btn-guardar-trabajador" onclick="guardarTrabajador()">
                            <i class="fas fa-save"></i>
                            Guardar
                        </button>
                        <button type="button" class="btn-cancelar-trabajador" onclick="cerrarFormularioTrabajador()">
                            <i class="fas fa-times"></i>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Modal: Buscador de Ocupaciones -->
    <div id="modalBuscadorOcupaciones" class="modal modal-buscador">
        <div class="modal-content modal-buscador-content">
            <button class="modal-close" onclick="cerrarBuscadorOcupaciones()">&times;</button>
            <div class="modal-header">
                <span>Buscador de Ocupaciones</span>
            </div>
            <div class="modal-body">
                <div class="buscador-container">
                    <label>Busca Ocupación :</label>
                    <div class="form-inline">
                        <input type="text" id="campoBusquedaOcupacion" class="input-buscar-ocupacion"
                            placeholder="Escriba el nombre de la ocupación...">
                        <button type="button" class="btn-realizar-busqueda" onclick="buscarOcupaciones()">Realizar
                            Búsqueda</button>
                    </div>
                </div>

                <div class="resultados-busqueda-header">
                    <span>Resultados de Búsqueda</span>
                </div>

                <div class="tabla-ocupaciones-container">
                    <table class="tabla-ocupaciones">
                        <thead>
                            <tr>
                                <th>Nro.</th>
                                <th>Descripcion</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody id="tablaOcupaciones">
                            <tr>
                                <td colspan="3">Ingrese un término de búsqueda</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="paginacion">
                    <button onclick="cambiarPaginaOcupaciones('primera')">|◄◄</button>
                    <button onclick="cambiarPaginaOcupaciones('anterior')">◄◄</button>
                    <span id="paginaActual">1</span>
                    <button onclick="cambiarPaginaOcupaciones('siguiente')">►►</button>
                    <button onclick="cambiarPaginaOcupaciones('ultima')">►►|</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal de Ayuda DNI - Trabajadores -->
    <div id="modalDniAyudaTrabajador" class="modal">
        <div class="modal-content modal-dni-ayuda">
            <button class="modal-close" onclick="cerrarModalDniAyudaTrabajador()">&times;</button>
            <div class="modal-header">
                <i class="fas fa-id-card"></i>
                <span>DNIs Ficticios de Prueba - Trabajadores</span>
            </div>
            <div class="modal-body">
                <p class="modal-info-text">
                    <i class="fas fa-info-circle"></i>
                    Estos son DNIs ficticios habilitados para el simulador. Haga clic en "Usar" para seleccionar uno.
                </p>
                <table class="tabla-dni-ficticios">
                    <thead>
                        <tr>
                            <th>DNI</th>
                            <th>Nombre Completo</th>
                            <th>Género</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><code>41739628</code></td>
                            <td>QUISPE HUANCA, MARCOS ANTONIO</td>
                            <td>M</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniTrabajador('41739628')"><i
                                        class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>52847163</code></td>
                            <td>ROJAS MENDEZ, PATRICIA ELENA</td>
                            <td>F</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniTrabajador('52847163')"><i
                                        class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>63951874</code></td>
                            <td>CHAVEZ PAREDES, LUIS MIGUEL</td>
                            <td>M</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniTrabajador('63951874')"><i
                                        class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>74163952</code></td>
                            <td>MAMANI CONDORI, ROSA MARIA</td>
                            <td>F</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniTrabajador('74163952')"><i
                                        class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>85274163</code></td>
                            <td>FERNANDEZ VILCHEZ, CARLOS EDUARDO</td>
                            <td>M</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniTrabajador('85274163')"><i
                                        class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>96385274</code></td>
                            <td>TORRES AQUINO, MARIA LUISA</td>
                            <td>F</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniTrabajador('96385274')"><i
                                        class="fas fa-check"></i> Usar</button></td>
                        </tr>
                    </tbody>
                </table>
                <p class="modal-warning-text">
                    <i class="fas fa-exclamation-triangle"></i>
                    Estos DNIs son exclusivos para uso académico en el simulador.
                </p>
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer class="footer-academico">
        <p class="disclaimer">Simulador REMYPE - Uso Académico Exclusivo. El alumno es responsable por el uso de la
            plataforma.</p>
        <div class="footer-links">
            <a href="terminos.php">Términos y Condiciones</a>
            <a href="privacidad.php">Política de Privacidad</a>
        </div>
    </footer>

    <script src="js/remype.js"></script>
    <script src="js/remype-paso2.js"></script>
</body>

</html>