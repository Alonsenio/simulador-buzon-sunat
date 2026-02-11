<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>REMYPE - Registro de la Micro y Pequeña Empresa</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/remype.css">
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
            <img src="img/banner.png" alt="REMYPE - Registro Nacional de la Micro y Pequeña Empresa" class="header-banner">
        </div>
    </header>

    <!-- Contenedor Principal Centrado -->
    <div class="page-wrapper">
        <div class="page-container">
            <!-- Barra de Bienvenida -->
            <div class="welcome-bar">
                <div class="welcome-text">
                    <span>BIENVENIDO(A) AL REMYPE : <strong id="rucUsuario">20601234567</strong></span>
                    <br>
                    <span id="razonSocialUsuario" class="razon-social">EMPRESA DEMO MYPE S.A.C.</span>
                </div>
            </div>

            <!-- Contenedor del formulario -->
            <div class="main-container">
                <!-- Sidebar - En Paso 1 SOLO muestra Empresa (Trabajadores aparece desde Paso 2) -->
                <aside class="sidebar">
                    <button class="btn-navegacion">Navegación</button>
                    <div class="nav-item active">
                        <i class="fas fa-home"></i>
                        <span>Empresa</span>
                    </div>
                    <!-- Trabajadores NO se muestra en Paso 1 -->
                    <button class="btn-solicitud">Solicitud Incompleta</button>
                </aside>

                <!-- Contenido Principal -->
                <main class="content">
                    <!-- Título del Paso -->
                    <div class="paso-header">
                        <div class="paso-numero">
                            <span class="numero">1</span>
                        </div>
                        <div class="paso-titulo">
                            <span class="paso-text">Paso</span>
                            <span class="registro-text">Registro de Su Empresa</span>
                        </div>
                    </div>

                    <!-- Sección: Obtención de Datos de SUNAT -->
                    <div class="section">
                        <div class="section-header">
                            <span>OBTENCIÓN DE DATOS DE SUNAT</span>
                        </div>
                        <div class="section-content">
                            <div class="form-row">
                                <label>Número de RUC :</label>
                                <div class="input-display ruc-display" id="displayRuc">20601234567</div>
                            </div>
                            <div class="form-row">
                                <label>Razón Social de la Empresa :</label>
                                <div class="input-display large" id="displayRazonSocial">EMPRESA DEMO MYPE S.A.C.</div>
                            </div>
                            <div class="form-row">
                                <label>Actividad(es) Económica(s) :</label>
                                <div class="input-display" id="displayActividad">VTA. MAY. DE OTROS PRODUCTOS.</div>
                            </div>
                            <div class="form-row">
                                <label>Fecha de Inicio de Actividades :</label>
                                <div class="input-display" id="displayFechaInicio">16/08/2023</div>
                            </div>
                            <div class="form-row">
                                <label>Departamento:</label>
                                <div class="input-display" id="displayDepartamento">LIMA</div>
                            </div>
                            <div class="form-row">
                                <label>Provincia:</label>
                                <div class="input-display" id="displayProvincia">LIMA</div>
                            </div>
                            <div class="form-row">
                                <label>Distrito:</label>
                                <div class="input-display" id="displayDistrito">COMAS</div>
                            </div>
                            <div class="form-row">
                                <label>Avenida, Calle, Pasaje:</label>
                                <div class="form-inline">
                                    <select id="tipoVia" class="select-tipo-via">
                                        <option value="AVENIDA">AVENIDA</option>
                                        <option value="CALLE">CALLE</option>
                                        <option value="JIRON">JIRÓN</option>
                                        <option value="PASAJE">PASAJE</option>
                                    </select>
                                    <input type="text" id="nombreVia" class="input-via" value="PRO HOGAR">
                                </div>
                            </div>
                            <div class="form-row">
                                <label>Numeración de Domicilio:</label>
                                <div class="form-grid-domicilio">
                                    <div class="grid-item">
                                        <span class="grid-label">Número :</span>
                                        <input type="text" id="numero" class="input-small" value="703">
                                    </div>
                                    <div class="grid-item">
                                        <span class="grid-label">Lote :</span>
                                        <input type="text" id="lote" class="input-small" value="-">
                                    </div>
                                    <div class="grid-item">
                                        <span class="grid-label">Kilómetro :</span>
                                        <input type="text" id="kilometro" class="input-small" value="-">
                                    </div>
                                    <div class="grid-item">
                                        <span class="grid-label">Dpto :</span>
                                        <input type="text" id="dpto" class="input-small" value="-">
                                    </div>
                                    <div class="grid-item">
                                        <span class="grid-label">Manzana :</span>
                                        <input type="text" id="manzana" class="input-small" value="-">
                                    </div>
                                    <div class="grid-item">
                                        <span class="grid-label">Interior :</span>
                                        <input type="text" id="interior" class="input-small" value="-">
                                    </div>
                                </div>
                            </div>
                            <div class="form-row">
                                <label>Urbanización, Conjunto habitacional:</label>
                                <div class="form-inline">
                                    <select id="tipoUrbanizacion" class="select-tipo-via">
                                        <option value="">Seleccionar</option>
                                        <option value="URBANIZACION">URBANIZACIÓN</option>
                                        <option value="AA.HH.">AA.HH.</option>
                                        <option value="CONJUNTO HABITACIONAL">CONJUNTO HABITACIONAL</option>
                                        <option value="COOPERATIVA">COOPERATIVA</option>
                                    </select>
                                    <input type="text" id="nombreUrbanizacion" class="input-via" value="-">
                                </div>
                            </div>
                            <div class="form-row">
                                <label>Modalidad / Tipo Contribuyente :</label>
                                <div class="input-display tipo-contribuyente" id="displayTipoContribuyente">PERSONA NATURAL CON NEGOCIO</div>
                            </div>
                        </div>
                    </div>

                    <!-- Sección: Datos del Representante Legal -->
                    <div class="section">
                        <div class="section-header representante">
                            <i class="fas fa-user-tie"></i>
                            <span>Datos del Representante Legal</span>
                        </div>
                        <div class="section-content">
                            <div class="form-row">
                                <label>Documento de Identidad :</label>
                                <div class="form-inline">
                                    <select id="tipoDocumento" class="select-documento">
                                        <option value="DNI">DOCUMENTO NACIONAL DE IDENTIDAD</option>
                                        <option value="CE">CARNET DE EXTRANJERÍA</option>
                                        <option value="PASAPORTE">PASAPORTE</option>
                                    </select>
                                    <input type="text" id="numeroDocumento" class="input-documento" value="" maxlength="8">
                                    <button type="button" class="btn-actualizar" onclick="actualizarDatosRepresentante()">
                                        <i class="fas fa-sync-alt"></i> Actualizar
                                    </button>
                                    <button type="button" class="btn-ayuda-dni" onclick="mostrarAyudaDNI()" title="Ver DNIs de prueba disponibles">
                                        <i class="fas fa-info-circle"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="form-row">
                                <label>Apellido Paterno :</label>
                                <div class="input-display" id="displayApellidoPaterno"></div>
                            </div>
                            <div class="form-row">
                                <label>Apellido Materno :</label>
                                <div class="input-display" id="displayApellidoMaterno"></div>
                            </div>
                            <div class="form-row">
                                <label>Nombres :</label>
                                <div class="input-display" id="displayNombres"></div>
                            </div>
                            <div class="form-row">
                                <label>Género :</label>
                                <div class="form-inline">
                                    <select id="genero" class="select-small">
                                        <option value="F">F</option>
                                        <option value="M">M</option>
                                    </select>
                                </div>
                            </div>
                            <div class="form-row">
                                <label>Fecha de Nacimiento:</label>
                                <div class="input-display" id="displayFechaNacimiento"></div>
                            </div>
                        </div>
                    </div>

                    <!-- Sección: Datos Adicionales del Representante Legal -->
                    <div class="section">
                        <div class="section-header adicionales">
                            <span>DATOS ADICIONALES DEL REPRESENTANTE LEGAL (Información que debe registrar de Manera Obligatoria)</span>
                        </div>
                        <div class="section-content">
                            <div class="form-row">
                                <label>Teléfono :</label>
                                <div class="form-inline">
                                    <input type="text" id="telefonoRepresentante" class="input-text" placeholder="" maxlength="9">
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>
                            <div class="form-row">
                                <label>Correo Electrónico :</label>
                                <div class="form-inline">
                                    <input type="email" id="correoRepresentante" class="input-text large" placeholder="">
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>
                            <div class="form-row">
                                <label>El Representante legal, también es trabajador de la Empresa? :</label>
                                <div class="form-inline">
                                    <select id="esTrabajador" class="select-small">
                                        <option value="No">No</option>
                                        <option value="Si">Sí</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Sección: Datos Adicionales de la Empresa -->
                    <div class="section">
                        <div class="section-header adicionales">
                            <span>DATOS ADICIONALES DE LA EMPRESA (Información que debe registrar de Manera Obligatoria)</span>
                        </div>
                        <div class="section-content">
                            <div class="form-row">
                                <label>Correo Electrónico :</label>
                                <div class="form-inline">
                                    <input type="email" id="correoEmpresa" class="input-text large" placeholder="">
                                    <button type="button" class="btn-validar" onclick="validarCorreo('correoEmpresa')">...</button>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>
                            <div class="form-row">
                                <label>Teléfono de la empresa :</label>
                                <div class="form-inline">
                                    <input type="text" id="telefonoEmpresa" class="input-text" placeholder="" maxlength="12">
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Sección: Información sobre Registro de SUNARP -->
                    <div class="section">
                        <div class="section-header sunarp">
                            <span>Información sobre Registro de SUNARP (Solo para Personas Jurídicas). La Información se encuentra en la copia literal de la inscripción otorgado por los Registros Públicos</span>
                        </div>
                        <div class="section-content">
                            <div class="form-row">
                                <label>Fecha de Presentación del Título :</label>
                                <div class="form-inline">
                                    <input type="date" id="fechaTitulo" class="input-date">
                                    <span class="required-mark">(*)</span>
                                </div>
                                <span class="hint-text">La fecha no debe ser mayor a la fecha actual. Ejemplo : 25/05/2015</span>
                            </div>
                            <div class="form-row">
                                <label>Número de Título :</label>
                                <div class="form-inline">
                                    <input type="text" id="numeroTitulo" class="input-text" placeholder="">
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>
                            <div class="form-row">
                                <label>Número de Partida Registral :</label>
                                <div class="form-inline">
                                    <input type="text" id="partidaRegistral" class="input-text" placeholder="">
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>
                            <div class="form-row">
                                <label>De donde obtengo la información?</label>
                                <a href="#" class="pdf-link" onclick="mostrarAyudaSunarp()">
                                    <i class="fas fa-file-pdf"></i>
                                    <span>PDF</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    <!-- Mensaje de Verificación -->
                    <div class="mensaje-verificacion">
                        <span>VERIFIQUE BIEN LA INFORMACIÓN INGRESADA PORQUE UNA VEZ ACEPTADA LA SOLICITUD, NO HAY LUGAR A MODIFICACIÓN ALGUNA</span>
                    </div>

                    <!-- Botón de Continuar -->
                    <div class="acciones">
                        <button type="button" class="btn-continuar" onclick="guardarYContinuar()">
                            <i class="fas fa-save"></i>
                            Guardar y Continuar con el Paso 2
                        </button>
                    </div>
                </main>
            </div>
        </div>
    </div>

    <!-- Modal de Bienvenida -->
    <div id="modalBienvenida" class="modal">
        <div class="modal-content">
            <button class="modal-close" onclick="cerrarModal()">&times;</button>
            <div class="modal-header">
                <span>Mensaje Importante</span>
            </div>
            <div class="modal-body">
                <p class="modal-step">BIENVENIDO AL PASO 1</p>
                <p class="modal-message">Como primer Paso debe completar los datos faltantes de su</p>
                <p class="modal-highlight">EMPRESA Y REPRESENTANTE LEGAL <span class="punto-rojo">.</span></p>
                <div class="modal-image">
                    <div class="edificio-icon">
                        <i class="fas fa-building"></i>
                    </div>
                </div>
            </div>
            <button class="btn-aceptar" onclick="cerrarModal()">Aceptar</button>
        </div>
    </div>

    <!-- Modal de Ayuda SUNARP -->
    <div id="modalAyudaSunarp" class="modal">
        <div class="modal-content modal-sunarp">
            <button class="modal-close" onclick="cerrarModalSunarp()">&times;</button>
            <div class="modal-header">
                <span>¿Dónde obtengo la información de SUNARP?</span>
            </div>
            <div class="modal-body">
                <p>La información requerida se encuentra en la <strong>Copia Literal de la Inscripción</strong> que puede obtener en cualquier oficina de SUNARP o a través de su plataforma en línea.</p>
                <div class="sunarp-ejemplo">
                    <p><strong>Ubicación de datos:</strong></p>
                    <ul>
                        <li><strong>Fecha de Presentación:</strong> Parte superior del documento</li>
                        <li><strong>Número de Título:</strong> Código que identifica el trámite</li>
                        <li><strong>Partida Registral:</strong> Número único de la empresa en registros</li>
                    </ul>
                </div>
            </div>
            <button class="btn-aceptar" onclick="cerrarModalSunarp()">Entendido</button>
        </div>
    </div>

    <!-- Modal de Ayuda DNI - Representante Legal -->
    <div id="modalDniAyuda" class="modal">
        <div class="modal-content modal-dni-ayuda">
            <button class="modal-close" onclick="cerrarModalDniAyuda()">&times;</button>
            <div class="modal-header">
                <i class="fas fa-id-card"></i>
                <span>DNIs Ficticios de Prueba - Representante Legal</span>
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
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniFicticio('41739628')"><i class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>52847163</code></td>
                            <td>ROJAS MENDEZ, PATRICIA ELENA</td>
                            <td>F</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniFicticio('52847163')"><i class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>63951874</code></td>
                            <td>CHAVEZ PAREDES, LUIS MIGUEL</td>
                            <td>M</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniFicticio('63951874')"><i class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>74163952</code></td>
                            <td>MAMANI CONDORI, ROSA MARIA</td>
                            <td>F</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniFicticio('74163952')"><i class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>85274163</code></td>
                            <td>FERNANDEZ VILCHEZ, CARLOS EDUARDO</td>
                            <td>M</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniFicticio('85274163')"><i class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>96385274</code></td>
                            <td>TORRES AQUINO, MARIA LUISA</td>
                            <td>F</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniFicticio('96385274')"><i class="fas fa-check"></i> Usar</button></td>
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
        <p class="disclaimer">Simulador REMYPE - Uso Académico Exclusivo. El alumno es responsable por el uso de la plataforma.</p>
        <div class="footer-links">
            <a href="terminos.php">Términos y Condiciones</a>
            <a href="privacidad.php">Política de Privacidad</a>
        </div>
    </footer>

    <script src="js/remype.js"></script>
</body>
</html>