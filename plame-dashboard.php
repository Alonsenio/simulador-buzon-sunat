<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PDT PLAME V.4.5 Release (0)</title>
    <link rel="stylesheet" href="css/plame-dashboard.css?v=<?php echo time(); ?>">
</head>

<body>
    <div class="plame-app">
        <!-- Barra de título de la ventana -->
        <div class="window-titlebar">
            <span>PDT PLAME V.4.5 Release (0)</span>
            <div class="window-controls">
                <button class="btn-minimize">─</button>
                <button class="btn-maximize">□</button>
                <button class="btn-close" onclick="cerrarSesionPlame()">✕</button>
            </div>
        </div>



        <!-- Header principal -->
        <div class="plame-header">
            <div class="header-title">
                <span class="pdt-text">PDT</span>
                <span class="planilla-text">Planilla Electrónica -</span>
                <span class="plame-text">PLAME</span>
            </div>
            <div class="header-logo">
                <img src="img/sunat.png" alt="SUNAT">
            </div>
        </div>

        <!-- Barra de navegación de sección -->
        <div class="section-nav">
            <span class="nav-breadcrumb" id="navBreadcrumb">>> Empleador >> Modificar >> Identificación del
                Empleador</span>
            <div class="nav-actions">
                <span class="nav-help">?</span>
                <a href="#" class="nav-link" onclick="cerrarSesionPlame()">Cerrar Sesión</a>
                <a href="#" class="nav-link" onclick="salirPlame()">Salir</a>
            </div>
        </div>

        <!-- Contenedor principal -->
        <div class="main-container">
            <!-- Menú lateral izquierdo -->
            <div class="sidebar">
                <!-- Empleador -->
                <div class="menu-section" id="section-empleador">
                    <div class="menu-header active" onclick="toggleMenuSection('empleador')">
                        <div class="menu-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="8" r="4" stroke="#1d508a" stroke-width="2" />
                                <path d="M4 20c0-4 4-6 8-6s8 2 8 6" stroke="#1d508a" stroke-width="2" />
                            </svg>
                        </div>
                        <span class="menu-title">Empleador</span>
                    </div>
                    <div class="submenu active" id="submenu-empleador">
                        <div class="submenu-item active" data-seccion="modificar"
                            onclick="cargarSeccion('modificar', this)">
                            <span>Modificar</span>
                            <span class="arrow">»</span>
                        </div>
                        <div class="submenu-item" data-seccion="consultar-emp"
                            onclick="cargarSeccion('consultar-emp', this)">
                            <span>Consultar</span>
                            <span class="arrow">»</span>
                        </div>
                        <div class="submenu-item" data-seccion="eliminar-emp"
                            onclick="cargarSeccion('eliminar-emp', this)">
                            <span>Eliminar</span>
                            <span class="arrow">»</span>
                        </div>
                    </div>
                </div>

                <!-- Declaraciones Juradas -->
                <div class="menu-section" id="section-declaraciones">
                    <div class="menu-header" onclick="toggleMenuSection('declaraciones')">
                        <div class="menu-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <rect x="4" y="3" width="16" height="18" rx="2" stroke="#1d508a" stroke-width="2" />
                                <line x1="8" y1="8" x2="16" y2="8" stroke="#1d508a" stroke-width="1.5" />
                                <line x1="8" y1="12" x2="16" y2="12" stroke="#1d508a" stroke-width="1.5" />
                                <line x1="8" y1="16" x2="12" y2="16" stroke="#1d508a" stroke-width="1.5" />
                            </svg>
                        </div>
                        <span class="menu-title">Declaraciones Juradas</span>
                    </div>
                    <div class="submenu" id="submenu-declaraciones">
                        <div class="submenu-item" data-seccion="nueva-declaracion"
                            onclick="cargarSeccion('nueva-declaracion', this)">
                            <span>Nueva declaración</span>
                            <span class="arrow">»</span>
                        </div>
                        <div class="submenu-item" data-seccion="declaraciones-registradas"
                            onclick="cargarSeccion('declaraciones-registradas', this)">
                            <span>Declaraciones registradas</span>
                            <span class="arrow">»</span>
                        </div>
                        <div class="submenu-item" data-seccion="declaraciones-generadas"
                            onclick="cargarSeccion('declaraciones-generadas', this)">
                            <span>Declaraciones generadas</span>
                            <span class="arrow">»</span>
                        </div>
                    </div>
                </div>

                <!-- Reportes -->
                <div class="menu-section" id="section-reportes">
                    <div class="menu-header" onclick="toggleMenuSection('reportes')">
                        <div class="menu-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <rect x="3" y="3" width="18" height="18" rx="2" stroke="#1d508a" stroke-width="2" />
                                <polyline points="7,14 10,10 13,13 17,8" stroke="#cc6633" stroke-width="2"
                                    fill="none" />
                            </svg>
                        </div>
                        <span class="menu-title">Reportes</span>
                    </div>
                    <div class="submenu" id="submenu-reportes">
                        <div class="submenu-item" data-seccion="generar-reportes"
                            onclick="cargarSeccion('generar-reportes', this)">
                            <span>Generar reportes</span>
                            <span class="arrow">»</span>
                        </div>
                        <div class="submenu-item" data-seccion="administrar-reportes"
                            onclick="cargarSeccion('administrar-reportes', this)">
                            <span>Administrar reportes</span>
                            <span class="arrow">»</span>
                        </div>
                    </div>
                </div>

                <!-- Parámetros -->
                <div class="menu-section" id="section-parametros">
                    <div class="menu-header" onclick="toggleMenuSection('parametros')">
                        <div class="menu-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="3" stroke="#1d508a" stroke-width="2" />
                                <path
                                    d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
                                    stroke="#1d508a" stroke-width="2" />
                            </svg>
                        </div>
                        <span class="menu-title">Parámetros</span>
                    </div>
                    <div class="submenu" id="submenu-parametros">
                        <div class="submenu-item" data-seccion="param-ver"
                            onclick="cargarSeccion('param-ver', this)">
                            <span>Ver parámetros</span>
                            <span class="arrow">»</span>
                        </div>
                    </div>
                </div>

                <!-- Utilitarios -->
                <div class="menu-section" id="section-utilitarios">
                    <div class="menu-header" onclick="toggleMenuSection('utilitarios')">
                        <div class="menu-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <rect x="3" y="6" width="18" height="12" rx="2" stroke="#1d508a" stroke-width="2" />
                                <line x1="7" y1="10" x2="17" y2="10" stroke="#1d508a" stroke-width="1.5" />
                                <line x1="7" y1="14" x2="12" y2="14" stroke="#1d508a" stroke-width="1.5" />
                            </svg>
                        </div>
                        <span class="menu-title">Utilitarios</span>
                    </div>
                    <div class="submenu" id="submenu-utilitarios">
                        <div class="submenu-item" data-seccion="util-generar-backup"
                            onclick="cargarSeccion('util-generar-backup', this)">
                            <span>Generar Copia de Segur...</span>
                            <span class="arrow">»</span>
                        </div>
                        <div class="submenu-item" data-seccion="util-restaurar-backup"
                            onclick="cargarSeccion('util-restaurar-backup', this)">
                            <span>Restaurar Copia de Seg...</span>
                            <span class="arrow">»</span>
                        </div>
                        <div class="submenu-item" data-seccion="util-importar"
                            onclick="cargarSeccion('util-importar', this)">
                            <span>Importar archivo personaliza...</span>
                            <span class="arrow">»</span>
                        </div>
                        <div class="submenu-item" data-seccion="util-mantenimiento"
                            onclick="cargarSeccion('util-mantenimiento', this)">
                            <span>Mantenimiento de período</span>
                            <span class="arrow">»</span>
                        </div>
                        <div class="submenu-item" data-seccion="util-usuarios"
                            onclick="cargarSeccion('util-usuarios', this)">
                            <span>Administración de Usuarios</span>
                            <span class="arrow">»</span>
                        </div>
                        <div class="submenu-item" data-seccion="util-cambiar-clave"
                            onclick="cargarSeccion('util-cambiar-clave', this)">
                            <span>Cambiar Contraseña</span>
                            <span class="arrow">»</span>
                        </div>
                    </div>
                </div>

                <!-- Ayuda -->
                <div class="menu-section" id="section-ayuda">
                    <div class="menu-header" onclick="toggleMenuSection('ayuda')">
                        <div class="menu-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="9" stroke="#1d508a" stroke-width="2" />
                                <text x="12" y="16" text-anchor="middle" fill="#1d508a" font-size="12"
                                    font-weight="bold">?</text>
                            </svg>
                        </div>
                        <span class="menu-title">Ayuda</span>
                    </div>
                    <div class="submenu" id="submenu-ayuda">
                        <div class="submenu-item" data-seccion="ayuda-manual"
                            onclick="cargarSeccion('ayuda-manual', this)">
                            <span>Manual de Usuario</span>
                            <span class="arrow">»</span>
                        </div>
                        <div class="submenu-item" data-seccion="ayuda-acerca"
                            onclick="cargarSeccion('ayuda-acerca', this)">
                            <span>Acerca de...</span>
                            <span class="arrow">»</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Contenido principal -->
            <div class="content-area">

                <!-- ==================== VISTA EMPLEADOR ==================== -->
                <div class="vista-contenido active" id="vista-empleador">
                    <div class="content-tabs">
                        <div class="tab active" id="tab-identificacion" onclick="cambiarTab('identificacion')">
                            Identificación del Empleador</div>
                        <div class="tab" id="tab-conceptos" onclick="cambiarTab('conceptos')">Mantenimiento de Conceptos
                        </div>
                        <div class="tab tab-disabled" id="tab-convenio">Convenio</div>
                    </div>

                    <div class="tab-content active" id="content-identificacion">
                        <h2 class="section-title">Identificación del Empleador</h2>
                        <div class="form-section">
                            <h3 class="form-section-title">Datos generales:</h3>
                            <div class="form-row">
                                <label class="form-label">RUC:</label>
                                <input type="text" class="form-input form-input-ruc" id="empRuc" readonly>
                                <button class="btn btn-secondary btn-sincronizar"
                                    onclick="ejecutarSincronizacion('claveSol')">Sincronizar</button>
                            </div>
                            <div class="form-row" style="border-bottom: 1px solid #ddd; padding-bottom: 15px;">
                                <label class="form-label">Nombre / Razón Social:</label>
                                <input type="text" class="form-input form-input-razon" id="empRazonSocial" readonly>
                                <span class="badge-ruc">UE</span>
                            </div>
                            <div class="form-row">
                                <label class="form-label">Tipo de empleador:</label>
                                <select class="form-select" id="empTipoEmpleador">
                                    <option value="PRIVADO">PRIVADO</option>
                                    <option value="PUBLICO">PUBLICO</option>
                                    <option value="MIXTO">MIXTO</option>
                                </select>
                            </div>
                            <div class="form-row">
                                <label class="form-label">¿Es una microempresa inscrita en la REMYPE?</label>
                                <div class="radio-group">
                                    <label class="radio-option"><input type="radio" name="esRemype" value="SI"
                                            id="remypeSi"><span>SI</span></label>
                                    <label class="radio-option"><input type="radio" name="esRemype" value="NO"
                                            id="remypeNo"><span>NO</span></label>
                                </div>
                            </div>
                            <div class="form-row" style="border-bottom: 1px solid #ddd; padding-bottom: 15px;">
                                <label class="form-label">¿Realiza actividades por las que aporta al SENATI?</label>
                                <div class="radio-group">
                                    <label class="radio-option"><input type="radio" name="aportaSenati" value="SI"
                                            id="senatiSi"><span>SI</span></label>
                                    <label class="radio-option"><input type="radio" name="aportaSenati" value="NO"
                                            id="senatiNo"><span>NO</span></label>
                                </div>
                            </div>
                            <div class="form-row">
                                <label class="form-label">¿Tiene convenio de estabilidad y/o exoneración?</label>
                                <div class="radio-group">
                                    <label class="radio-option"><input type="radio" name="tieneConvenio" value="SI"
                                            id="convenioSi"><span>SI</span></label>
                                    <label class="radio-option"><input type="radio" name="tieneConvenio" value="NO"
                                            id="convenioNo" checked><span>NO</span></label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="tab-content" id="content-conceptos">
                        <div class="conceptos-container">
                            <!-- Cabecera RUC/Nombre -->
                            <div class="conceptos-header">
                                <span class="conceptos-ruc">RUC: <span id="conceptosRuc"></span></span>
                                <span class="conceptos-guion"> - </span>
                                <span class="conceptos-razon" id="conceptosRazonSocial"></span>
                            </div>

                            <!-- Tabla Maestra (Tipos de Conceptos) -->
                            <div class="tabla-maestra-container" id="containerTablaMaestra">
                                <table class="tabla-plame tabla-conceptos-maestra">
                                    <thead>
                                        <tr>
                                            <th style="width: 80px;">Código</th>
                                            <th>Descripción</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyConceptosMaestro">
                                        <!-- Se llena con JS -->
                                    </tbody>
                                </table>
                            </div>

                            <!-- Link Cerrar Detalle (fuera del header azul) -->
                            <div class="link-cerrar-container" id="containerCerrarDetalle" style="display:none;">
                                <a href="#" class="link-cerrar-detalle" onclick="cerrarDetalleConcepto(event)">cerrar
                                    detalle</a>
                            </div>

                            <!-- Título Detalle (Barra Azul) -->
                            <div class="detalle-concepto-titulo" id="tituloDetalleConcepto">
                                <span>Detalle de concepto</span>
                            </div>

                            <!-- Tabla Detalle (Conceptos Específicos) -->
                            <div class="tabla-detalle-container" id="containerTablaDetalle">
                                <table class="tabla-plame tabla-conceptos-detalle">
                                    <thead>
                                        <tr>
                                            <th style="width: 60px;">Código</th>
                                            <th>Descripción</th>
                                            <th style="width: 80px;">Afectación</th>
                                            <th style="width: 120px;">
                                                <div class="check-header">
                                                    <input type="checkbox" id="checkTodosConceptos"
                                                        onchange="toggleTodosConceptos(this)">
                                                    <label for="checkTodosConceptos"
                                                        style="cursor:pointer; font-weight:normal;">Seleccionar
                                                        Todos</label>
                                                </div>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyConceptosDetalle">
                                        <!-- Se llena con JS -->
                                    </tbody>
                                </table>
                            </div>

                            <div class="conceptos-footer">
                                <button class="btn btn-primary" onclick="grabarConceptos()">Grabar</button>
                            </div>
                        </div>
                    </div>

                    <div class="tab-content" id="content-convenio">
                        <h2 class="section-title">Convenio de Estabilidad</h2>
                        <p class="section-description">Configure los datos del convenio de estabilidad tributaria.</p>
                    </div>
                </div>

                <!-- ==================== VISTA CONSULTAR EMPLEADOR ==================== -->
                <div class="vista-contenido" id="vista-consultar-emp">
                    <h2 class="section-title">INFORMACIÓN REGISTRADA</h2>
                    
                    <!-- Datos Generales -->
                    <div class="consultar-seccion">
                        <h3 class="consultar-subtitulo">Datos Generales</h3>
                        <div class="consultar-datos">
                            <div class="consultar-fila">
                                <span class="consultar-label">RUC:</span>
                                <span class="consultar-valor" id="consultarRuc"></span>
                            </div>
                            <div class="consultar-fila">
                                <span class="consultar-label">Nombre / Razón Social:</span>
                                <span class="consultar-valor" id="consultarRazonSocial"></span>
                            </div>
                            <div class="consultar-fila">
                                <span class="consultar-label">Tipo de empleador:</span>
                                <span class="consultar-valor" id="consultarTipoEmpleador"></span>
                            </div>
                            <div class="consultar-fila">
                                <span class="consultar-label">¿Es una microempresa inscrita en el REMYPE?</span>
                                <span class="consultar-valor-badge" id="consultarRemype"></span>
                            </div>
                            <div class="consultar-fila">
                                <span class="consultar-label">¿Realiza actividades por las que aporta al SENATI?</span>
                                <span class="consultar-valor-badge" id="consultarSenati"></span>
                            </div>
                            <div class="consultar-fila">
                                <span class="consultar-label">¿Tiene convenios de estabilidad y/o exoneración?</span>
                                <span class="consultar-valor-badge" id="consultarConvenio"></span>
                            </div>
                        </div>
                    </div>

                    <!-- Conceptos Personalizados -->
                    <div class="consultar-seccion">
                        <h3 class="consultar-subtitulo">Conceptos Personalizados</h3>
                        <div class="tabla-consultar-conceptos-container">
                        <table class="tabla-plame tabla-consultar-conceptos">
                            <thead>
                                <tr>
                                    <th style="width: 80px;">Código</th>
                                    <th>Descripción del Concepto</th>
                                    <th style="width: 180px;">Conceptos seleccionados</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyConsultarConceptos">
                                <!-- Se llena con JS -->
                            </tbody>
                        </table>
                        </div>
                    </div>

                    <!-- Convenios -->
                    <div class="consultar-seccion">
                        <h3 class="consultar-subtitulo">Convenios</h3>
                        <div class="consultar-datos">
                            <div class="consultar-fila">
                                <span class="consultar-label">Tiene registrado:</span>
                                <span class="consultar-valor-badge" id="consultarConveniosRegistrados">0</span>
                            </div>
                        </div>
                        <div class="consultar-footer">
                            <button class="btn btn-primary" onclick="descargarDetalleEmpleador()">Descargar detalle</button>
                        </div>
                    </div>
                </div>

                <!-- ==================== VISTA DECLARACIONES JURADAS ==================== -->
                <div class="vista-contenido" id="vista-declaraciones">
                    <div class="content-tabs">
                        <div class="tab active" id="tab-info-general" onclick="cambiarTabDeclaracion('info-general')">
                            Información General</div>
                        <div class="tab" id="tab-detalle-declaracion"
                            onclick="cambiarTabDeclaracion('detalle-declaracion')">Detalle de Declaración</div>
                        <div class="tab" id="tab-determinacion-deuda"
                            onclick="cambiarTabDeclaracion('determinacion-deuda')">Determinación de la Deuda</div>
                    </div>

                    <!-- Contenido de Información General -->
                    <div class="tab-content active" id="content-info-general">
                        <h2 class="section-title">Datos básicos de la declaración</h2>
                        <div class="form-section" style="margin:0px">
                            <div class="form-row">
                                <label class="form-label">RUC:</label>
                                <input type="text" class="form-input form-input-ruc" id="declRuc" readonly>
                            </div>
                            <div class="form-row" style="border-bottom: 1px solid #ddd; padding-bottom: 15px;">
                                <label class="form-label">Nombre / Razón Social:</label>
                                <input type="text" class="form-input form-input-razon" id="declRazonSocial" readonly>
                                <span class="badge-ruc">UE</span>
                            </div>
                            <div class="form-row">
                                <label class="form-label">Período Tributario (mm/aaaa)</label>
                                <input type="text" class="form-input" id="declPeriodo" placeholder="mm/aaaa"
                                    maxlength="7" style="width: 100px; text-align: center;">
                            </div>
                            <div class="form-row" style="border-bottom: 1px solid #ddd; padding-bottom: 15px;">
                                <label class="form-label">¿Es declaración sustitutoria o rectificatoria?</label>
                                <div class="radio-group">
                                    <label class="radio-option"><input type="radio" name="esSustitutoria" value="SI"
                                            id="sustSi"><span>SI</span></label>
                                    <label class="radio-option"><input type="radio" name="esSustitutoria" value="NO"
                                            id="sustNo" checked><span>NO</span></label>
                                </div>
                            </div>
                        </div>
                        <div class="form-section">
                            <h3 class="form-section-title">Obtención de datos del T-REGISTRO*</h3>
                            <p class="section-description">Para obtener o actualizar prestadores del T-REGISTRO en su
                                declaración, seleccione una de las opciones y presione "Ejecutar".</p>
                            <div class="form-row">
                                <label class="radio-option"><input type="radio" name="tipoSincronizacion"
                                        value="claveSol" id="sincClaveSol"><span>Sincronizar datos con T-REGISTRO (Clave
                                        SOL)</span></label>
                                <button class="btn btn-secondary btn-small"
                                    onclick="ejecutarSincronizacion('claveSol')">Ejecutar</button>
                            </div>
                            <div class="form-row">
                                <label class="radio-option"><input type="radio" name="tipoSincronizacion" value="fecha"
                                        id="sincFecha" checked><span>Utilizar datos T-REGISTRO al</span></label>
                                <input type="text" class="form-input" id="fechaTRegistro" value="" style="width: 150px;"
                                    readonly>
                                <button class="btn btn-secondary btn-small"
                                    onclick="ejecutarSincronizacion('fecha')">Ejecutar</button>
                            </div>
                            <p class="nota-pequena">*Si solo cuenta con PS 4ta. Categoría el aplicativo verifica que no
                                registre prestadores en el T-REGISTRO.</p>
                        </div>
                        <div class="form-actions">
                            <button class="btn btn-secondary" onclick="validarDeclaracion()">Validar</button>
                            <button class="btn btn-secondary" onclick="guardarDeclaracion()">Guardar</button>
                        </div>
                    </div>

                    <!-- Contenido de Detalle de Declaración -->
                    <div class="tab-content" id="content-detalle-declaracion">
                        <!-- Info del empleador en detalle -->
                        <div class="detalle-header">
                            <div class="detalle-info">
                                <span class="detalle-label">RUC:</span>
                                <span class="detalle-value" id="detalleRuc"></span>
                            </div>
                            <div class="detalle-info detalle-razon">
                                <span class="detalle-value" id="detalleRazonSocial"></span>
                            </div>
                        </div>

                        <!-- Sub-tabs de tipo de personal -->
                        <div class="detalle-subtabs">
                            <div class="subtab active" id="subtab-trabajadores" onclick="cambiarSubtab('trabajadores')">
                                Trabajadores</div>
                            <div class="subtab" id="subtab-pensionistas" onclick="cambiarSubtab('pensionistas')">
                                Pensionistas</div>
                            <div class="subtab" id="subtab-formacion" onclick="cambiarSubtab('formacion')">Personal en
                                For...</div>
                            <div class="subtab" id="subtab-terceros" onclick="cambiarSubtab('terceros')">Personal
                                Tercer...</div>
                            <div class="subtab" id="subtab-4ta" onclick="cambiarSubtab('4ta')">PS 4ta Categoría</div>
                        </div>

                        <!-- Filtro y búsqueda -->
                        <div class="detalle-filtro">
                            <span class="filtro-label">Filtrar por:</span>
                            <select class="form-select filtro-select" id="filtroTipo">
                                <option value="nombre">Nombre</option>
                                <option value="documento">Documento</option>
                                <option value="apellidos">Apellidos</option>
                            </select>
                            <input type="text" class="form-input filtro-input" id="filtroTexto" placeholder="">
                            <button class="btn btn-secondary btn-small" onclick="buscarTrabajadores()">Buscar</button>
                            <button class="btn btn-secondary btn-small" onclick="mostrarTodos()">Mostrar todos</button>
                        </div>

                        <!-- ========== CONTENIDO TRABAJADORES ========== -->
                        <div id="content-trabajadores">
                            <!-- Tabla de trabajadores -->
                            <div class="tabla-container">
                                <table class="tabla-trabajadores" id="tablaTrabajadores">
                                    <thead>
                                        <tr>
                                            <th>Tip.Doc. -<br>Num.Doc.</th>
                                            <th>Apellidos y<br>Nombres</th>
                                            <th>Días<br>Lab.</th>
                                            <th>Ingresos</th>
                                            <th>Descuentos</th>
                                            <th>Aporte<br>Trab.</th>
                                            <th>Neto a<br>Pagar</th>
                                            <th>Aporte<br>Empl.</th>
                                            <th>Editar<br>detalle</th>
                                            <th>Est</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyTrabajadores">
                                        <!-- Se llena dinámicamente -->
                                    </tbody>
                                </table>
                            </div>

                            <!-- Paginación -->
                            <div class="tabla-paginacion" id="paginacionTrabajadores">
                                <span class="paginacion-info" id="paginacionInfo">No hay registros</span>
                                <span class="paginacion-pagina">Página <span id="paginaActual">0</span></span>
                                <div class="paginacion-controles">
                                    <button class="btn-pag" onclick="paginaPrimera()">«</button>
                                    <button class="btn-pag" onclick="paginaAnterior()">‹</button>
                                    <button class="btn-pag" onclick="paginaSiguiente()">›</button>
                                    <button class="btn-pag" onclick="paginaUltima()">»</button>
                                </div>
                                <span class="paginacion-ir">Ir a la página</span>
                                <input type="text" class="form-input paginacion-input" id="irPagina" size="3">
                                <span class="paginacion-total">Total: <span id="totalRegistros">0</span></span>
                            </div>
                        </div>

                        <!-- Vista detalle del trabajador INLINE (se muestra cuando se hace clic en editar) -->
                        <div id="vistaDetalleTrabajador" class="detalle-trabajador-inline" style="display: none;">
                            <!-- Fila resumen del trabajador seleccionado -->
                            <div class="trabajador-resumen-container">
                                <table class="tabla-resumen-trab">
                                    <thead>
                                        <tr>
                                            <th>Tip.Num. Doc.</th>
                                            <th>Apellidos y Nombres</th>
                                            <th>Días</th>
                                            <th>Ingresos</th>
                                            <th>Descuentos</th>
                                            <th>Aporte Trab.</th>
                                            <th>Neto a Pagar</th>
                                            <th>Aporte Empl</th>
                                            <th>Est</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyResumenTrab"></tbody>
                                </table>
                                <div class="cerrar-detalle-link">
                                    <a href="#" onclick="cerrarDetalleTrabajadorInline(); return false;">cerrar
                                        detalle</a>
                                </div>
                            </div>

                            <!-- Pestañas del detalle PLAME style -->
                            <div class="detalle-tabs-trab">
                                <div class="dtab active" id="dtab-datos" onclick="cambiarTabDetalleTrab('datos')">Datos
                                    del Trabaj...</div>
                                <div class="dtab" id="dtab-jornada" onclick="cambiarTabDetalleTrab('jornada')">Jornada
                                    Laboral</div>
                                <div class="dtab" id="dtab-ingresos" onclick="cambiarTabDetalleTrab('ingresos')">
                                    Ingresos</div>
                                <div class="dtab" id="dtab-descuentos" onclick="cambiarTabDetalleTrab('descuentos')">
                                    Descuentos</div>
                                <div class="dtab" id="dtab-tributos" onclick="cambiarTabDetalleTrab('tributos')">
                                    Tributos y Aport...</div>
                            </div>

                            <!-- Contenido de pestañas del detalle -->
                            <div class="dcontent active" id="dcontent-datos"></div>
                            <div class="dcontent" id="dcontent-jornada"></div>
                            <div class="dcontent" id="dcontent-ingresos"></div>
                            <div class="dcontent" id="dcontent-descuentos"></div>
                            <div class="dcontent" id="dcontent-tributos"></div>

                            <!-- Botón Grabar al final del detalle -->
                            <div class="detalle-footer-inline">
                                <button class="btn btn-primary" onclick="grabarDatosTrabajadorInline()">Grabar</button>
                            </div>
                        </div>

                        <!-- Botones de acción TRABAJADORES -->
                        <div class="detalle-acciones" id="acciones-trabajadores">
                            <button class="btn btn-primary" onclick="importarArchivo()">Importar archivo</button>
                            <button class="btn btn-secondary" onclick="validarDeclaracion()">Validar</button>
                            <button class="btn btn-secondary" onclick="guardarDeclaracion()">Guardar</button>
                        </div>
                    </div>

                    <!-- ========== CONTENIDO PENSIONISTAS ========== -->
                    <div class="subtab-content" id="content-pensionistas" style="display: none;">
                        <div class="detalle-filtro">
                            <span class="filtro-label">Filtrar por:</span>
                            <select class="form-select filtro-select">
                                <option value="nombre">Nombre</option>
                            </select>
                            <input type="text" class="form-input filtro-input" placeholder="">
                            <button class="btn btn-secondary btn-small">Buscar</button>
                            <button class="btn btn-secondary btn-small">Mostrar todos</button>
                        </div>
                        <div class="tabla-container">
                            <table class="tabla-trabajadores">
                                <thead>
                                    <tr>
                                        <th>Tip.Doc. -<br>Num.Doc.</th>
                                        <th>Apellidos y Nombres</th>
                                        <th>Ingresos</th>
                                        <th>Descuentos</th>
                                        <th>Aporte<br>Pensi.</th>
                                        <th>Neto a<br>Pagar</th>
                                        <th>Editar<br>detalle</th>
                                        <th>Est</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- Sin registros -->
                                </tbody>
                            </table>
                        </div>
                        <div class="tabla-paginacion">
                            <span class="paginacion-info">No hay registros</span>
                            <span class="paginacion-pagina">Página 0</span>
                            <div class="paginacion-controles">
                                <button class="btn-pag">«</button>
                                <button class="btn-pag">‹</button>
                                <button class="btn-pag">›</button>
                                <button class="btn-pag">»</button>
                            </div>
                            <span class="paginacion-ir">Ir a la página</span>
                            <input type="text" class="form-input paginacion-input" size="3">
                            <span class="paginacion-total">0</span>
                        </div>
                        <div class="detalle-acciones">
                            <button class="btn btn-primary">Importar archivo</button>
                            <button class="btn btn-secondary">Validar</button>
                            <button class="btn btn-secondary">Guardar</button>
                        </div>
                    </div>

                    <!-- ========== CONTENIDO PERSONAL EN FORMACIÓN ========== -->
                    <div class="subtab-content" id="content-formacion" style="display: none;">
                        <div class="detalle-filtro">
                            <span class="filtro-label">Filtrar por:</span>
                            <select class="form-select filtro-select">
                                <option value="nombre">Nombre</option>
                            </select>
                            <input type="text" class="form-input filtro-input" placeholder="">
                            <button class="btn btn-secondary btn-small">Buscar</button>
                            <button class="btn btn-secondary btn-small">Mostrar todos</button>
                        </div>
                        <div class="tabla-container">
                            <table class="tabla-trabajadores">
                                <thead>
                                    <tr>
                                        <th>Tip.Doc. -<br>Num.Doc.</th>
                                        <th>Apellidos y Nombres</th>
                                        <th>Monto</th>
                                        <th>Editar<br>detalle</th>
                                        <th>Est</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- Sin registros -->
                                </tbody>
                            </table>
                        </div>
                        <div class="tabla-paginacion">
                            <span class="paginacion-info">No hay registros</span>
                            <span class="paginacion-pagina">Página 0</span>
                            <div class="paginacion-controles">
                                <button class="btn-pag">«</button>
                                <button class="btn-pag">‹</button>
                                <button class="btn-pag">›</button>
                                <button class="btn-pag">»</button>
                            </div>
                            <span class="paginacion-ir">Ir a la página</span>
                            <input type="text" class="form-input paginacion-input" size="3">
                            <span class="paginacion-total">0</span>
                        </div>
                        <div class="detalle-acciones">
                            <button class="btn btn-primary">Importar archivo</button>
                            <button class="btn btn-secondary">Validar</button>
                            <button class="btn btn-secondary">Guardar</button>
                        </div>
                    </div>

                    <!-- ========== CONTENIDO PERSONAL TERCEROS ========== -->
                    <div class="subtab-content" id="content-terceros" style="display: none;">
                        <div class="detalle-filtro">
                            <span class="filtro-label">Filtrar por:</span>
                            <select class="form-select filtro-select">
                                <option value="nombre">Nombre</option>
                            </select>
                            <input type="text" class="form-input filtro-input" placeholder="">
                            <button class="btn btn-secondary btn-small">Buscar</button>
                            <button class="btn btn-secondary btn-small">Mostrar todos</button>
                        </div>
                        <div class="tabla-container">
                            <table class="tabla-trabajadores">
                                <thead>
                                    <tr>
                                        <th>Tip.Doc. -<br>Num.Doc.</th>
                                        <th>Apellidos y Nombres</th>
                                        <th>Tasa (%)</th>
                                        <th>Base de Cálculo</th>
                                        <th>EsSalud<br>SCTR</th>
                                        <th>Editar<br>detalle</th>
                                        <th>Est</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- Sin registros -->
                                </tbody>
                            </table>
                        </div>
                        <div class="tabla-paginacion">
                            <span class="paginacion-info">No hay registros</span>
                            <span class="paginacion-pagina">Página 0</span>
                            <div class="paginacion-controles">
                                <button class="btn-pag">«</button>
                                <button class="btn-pag">‹</button>
                                <button class="btn-pag">›</button>
                                <button class="btn-pag">»</button>
                            </div>
                            <span class="paginacion-ir">Ir a la página</span>
                            <input type="text" class="form-input paginacion-input" size="3">
                            <span class="paginacion-total">0</span>
                        </div>
                        <div class="detalle-acciones">
                            <button class="btn btn-primary">Importar archivo</button>
                            <button class="btn btn-secondary">Validar</button>
                            <button class="btn btn-secondary">Guardar</button>
                        </div>
                    </div>

                    <!-- ========== CONTENIDO PS 4TA CATEGORÍA (CON FUNCIONALIDAD) ========== -->
                    <div class="subtab-content" id="content-4ta" style="display: none;">
                        <div class="detalle-filtro">
                            <span class="filtro-label">Filtrar por:</span>
                            <select class="form-select filtro-select" id="filtroTipo4ta">
                                <option value="nombre">Nombre</option>
                            </select>
                            <input type="text" class="form-input filtro-input" id="filtroTexto4ta" placeholder="">
                            <button class="btn btn-secondary btn-small" onclick="buscarPS4ta()">Buscar</button>
                            <button class="btn btn-secondary btn-small" onclick="mostrarTodosPS4ta()">Mostrar todos</button>
                        </div>
                        <div class="tabla-container">
                            <table class="tabla-trabajadores" id="tablaPS4ta">
                                <thead>
                                    <tr>
                                        <th>Tip.Doc. -<br>Num.Doc.</th>
                                        <th>Apellidos y Nombres</th>
                                        <th>Monto</th>
                                        <th>Retenc Imp<br>Rta 4ta Cat</th>
                                        <th>Editar<br>detalle</th>
                                        <th>Eliminar</th>
                                        <th>Est</th>
                                    </tr>
                                </thead>
                                <tbody id="tbodyPS4ta">
                                    <!-- Se llena dinámicamente -->
                                </tbody>
                            </table>
                        </div>
                        <div class="tabla-paginacion">
                            <span class="paginacion-info" id="paginacionInfoPS4ta">No hay registros</span>
                            <span class="paginacion-pagina">Página <span id="paginaActualPS4ta">0</span></span>
                            <div class="paginacion-controles">
                                <button class="btn-pag">«</button>
                                <button class="btn-pag">‹</button>
                                <button class="btn-pag">›</button>
                                <button class="btn-pag">»</button>
                            </div>
                            <span class="paginacion-ir">Ir a la página</span>
                            <input type="text" class="form-input paginacion-input" size="3">
                            <span class="paginacion-total" id="totalPS4ta">0</span>
                        </div>

                        <!-- Vista detalle PS 4ta Categoría -->
                        <div id="vistaDetallePS4ta" class="detalle-trabajador-inline" style="display: none;">
                            <!-- Fila resumen del PS seleccionado -->
                            <div class="trabajador-resumen-container">
                                <table class="tabla-resumen-trab">
                                    <thead>
                                        <tr>
                                            <th>Tip-Num. Doc.</th>
                                            <th>Apellidos y Nombres</th>
                                            <th>Monto</th>
                                            <th>Retenc Imp Rta 4ta Cat</th>
                                            <th>Est</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyResumenPS4ta"></tbody>
                                </table>
                                <div class="cerrar-detalle-link">
                                    <a href="#" onclick="cerrarDetallePS4ta(); return false;">cerrar detalle</a>
                                </div>
                            </div>

                            <!-- Pestañas del detalle PS 4ta -->
                            <div class="detalle-tabs-trab">
                                <div class="dtab active" id="dtab-datosps4ta" onclick="cambiarTabDetallePS4ta('datosps4ta')">Datos PS 4ta Categoría</div>
                                <div class="dtab" id="dtab-comprobantes" onclick="cambiarTabDetallePS4ta('comprobantes')">Detalle de Comprobantes</div>
                            </div>

                            <!-- Contenido pestaña Datos PS 4ta Categoría -->
                            <div class="dcontent active" id="dcontent-datosps4ta">
                                <div class="datos-ps4ta-form">
                                    <h4>DATOS DE IDENTIFICACIÓN:</h4>
                                    <div class="form-row">
                                        <label>Tipo documento:</label>
                                        <select class="form-select" id="ps4ta-tipo-doc">
                                            <option value="06">06-RUC</option>
                                            <option value="01">01-DNI</option>
                                            <option value="04">04-C.EXT</option>
                                            <option value="07">07-PASAPORTE</option>
                                        </select>
                                    </div>
                                    <div class="form-row">
                                        <label>Nro de documento:</label>
                                        <input type="text" class="form-input" id="ps4ta-num-doc" maxlength="11">
                                        <button class="btn btn-secondary btn-small" onclick="validarRUCPS4ta()">Validar</button>
                                    </div>
                                    <div class="form-row">
                                        <label>Apellidos y Nombres:</label>
                                        <input type="text" class="form-input form-input-largo" id="ps4ta-nombres" readonly>
                                    </div>
                                    <div class="form-row">
                                        <label>Condición de domicilio según impuesto a la renta</label>
                                        <div class="radio-group">
                                            <label><input type="radio" name="ps4ta-domicilio" value="domiciliado" checked> Domiciliado</label>
                                            <label><input type="radio" name="ps4ta-domicilio" value="no-domiciliado"> No Domiciliado</label>
                                        </div>
                                    </div>
                                    <div class="form-row">
                                        <label>¿Tiene convenio para evitar doble imposición?</label>
                                        <div class="radio-group">
                                            <label><input type="radio" name="ps4ta-convenio" value="si"> SI</label>
                                            <label><input type="radio" name="ps4ta-convenio" value="no" checked> NO</label>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Contenido pestaña Detalle de Comprobantes -->
                            <div class="dcontent" id="dcontent-comprobantes">
                                <div class="comprobantes-container">
                                    <table class="tabla-comprobantes" id="tablaComprobantes">
                                        <thead>
                                            <tr>
                                                <th>Tipo Comp.</th>
                                                <th>Serie</th>
                                                <th>Nro Comp.</th>
                                                <th>Fecha Emisión<br>(dd/mm/aaaa)</th>
                                                <th>Fecha Pago<br>(dd/mm/aaaa)</th>
                                                <th>Monto</th>
                                                <th>Aplica<br>Retenc Rta</th>
                                                <th>%<br>Ret</th>
                                                <th>Retenc.<br>Imp Rta<br>4ta cat</th>
                                                <th>Modificar</th>
                                                <th>Eliminar</th>
                                            </tr>
                                        </thead>
                                        <tbody id="tbodyComprobantes">
                                            <!-- Se llena dinámicamente -->
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <!-- Botones del detalle PS 4ta -->
                            <div class="detalle-footer-inline">
                                <button class="btn btn-primary" onclick="grabarPS4ta()">Grabar</button>
                                <button class="btn btn-secondary" id="btnNuevoComprobante" onclick="nuevoComprobante()" style="display:none;">Nuevo</button>
                            </div>
                        </div>

                        <div class="detalle-acciones" id="acciones-ps4ta">
                            <button class="btn btn-primary" onclick="importarArchivoPS4ta()">Importar archivo</button>
                            <button class="btn btn-secondary" onclick="nuevoPS4ta()">Nuevo</button>
                            <button class="btn btn-secondary" onclick="seleccionarPS4ta()">Seleccionar PS-4ta</button>
                            <button class="btn btn-secondary" onclick="validarPS4ta()">Validar</button>
                            <button class="btn btn-secondary" onclick="guardarPS4ta()">Guardar</button>
                        </div>
                    </div>

                    <!-- Contenido de Determinación de la Deuda -->
                    <div class="tab-content" id="content-determinacion-deuda">
                        <!-- Tabla de Determinación de Deuda -->
                        <div class="determinacion-deuda-container">
                            <div class="tabla-deuda-scroll">
                                <table class="tabla-determinacion-deuda" id="tablaDeuda">
                                    <thead>
                                        <tr>
                                            <th class="col-concepto-deuda">Determinación Deuda</th>
                                            <th colspan="2">EsSalud Seguro Regular<br>– Trab.</th>
                                            <th colspan="2">Renta 5ta Cat.<br>Retenciones</th>
                                            <th colspan="2">Renta 4ta Cat.<br>Retenciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="fila-deuda">
                                            <td>Base Imponible</td>
                                            <td class="cod-tributo">452</td>
                                            <td><input type="text" class="input-deuda" id="deuda_452_base" value="0"></td>
                                            <td class="cod-tributo">455</td>
                                            <td><input type="text" class="input-deuda" id="deuda_455_base" value="0"></td>
                                            <td class="cod-tributo">481</td>
                                            <td><input type="text" class="input-deuda" id="deuda_481_base" value="0"></td>
                                        </tr>
                                        <tr class="fila-deuda">
                                            <td>Impuesto Resultante</td>
                                            <td class="cod-tributo">412</td>
                                            <td><input type="text" class="input-deuda" id="deuda_412_imp" value="0"></td>
                                            <td class="cod-tributo">415</td>
                                            <td><input type="text" class="input-deuda" id="deuda_415_imp" value="0"></td>
                                            <td class="cod-tributo">421</td>
                                            <td><input type="text" class="input-deuda" id="deuda_421_imp" value="0"></td>
                                        </tr>
                                        <tr class="fila-deuda">
                                            <td>Compensaciones (saldo a favor exp.)</td>
                                            <td class="cod-tributo"></td>
                                            <td><input type="text" class="input-deuda" value=""></td>
                                            <td class="cod-tributo">(407)</td>
                                            <td><input type="text" class="input-deuda" value=""></td>
                                            <td class="cod-tributo"></td>
                                            <td><input type="text" class="input-deuda" value=""></td>
                                        </tr>
                                        <tr class="fila-deuda">
                                            <td>Crédito EPS-Ley N° 26790</td>
                                            <td class="cod-tributo">602</td>
                                            <td><input type="text" class="input-deuda" id="deuda_602" value=""></td>
                                            <td class="cod-tributo"></td>
                                            <td><input type="text" class="input-deuda" value=""></td>
                                            <td class="cod-tributo"></td>
                                            <td><input type="text" class="input-deuda" value=""></td>
                                        </tr>
                                        <tr class="fila-deuda">
                                            <td>Crédito EPS periodos anteriores Ley N°26790</td>
                                            <td class="cod-tributo">612</td>
                                            <td><input type="text" class="input-deuda" id="deuda_612" value=""></td>
                                            <td class="cod-tributo"></td>
                                            <td><input type="text" class="input-deuda" value=""></td>
                                            <td class="cod-tributo"></td>
                                            <td><input type="text" class="input-deuda" value=""></td>
                                        </tr>
                                        <tr class="fila-deuda">
                                            <td>Otras deducciones permitidas por ley</td>
                                            <td class="cod-tributo"></td>
                                            <td><input type="text" class="input-deuda" value=""></td>
                                            <td class="cod-tributo">605</td>
                                            <td><input type="text" class="input-deuda input-readonly" id="deuda_605" value="(0)" readonly></td>
                                            <td class="cod-tributo">511</td>
                                            <td><input type="text" class="input-deuda input-readonly" id="deuda_511_ded" value="(0)" readonly></td>
                                        </tr>
                                        <tr class="fila-deuda">
                                            <td>Pagos previos ("Descarga pagos")</td>
                                            <td class="cod-tributo">502</td>
                                            <td><input type="text" class="input-deuda input-readonly" id="deuda_502" value="(0)" readonly></td>
                                            <td class="cod-tributo">505</td>
                                            <td><input type="text" class="input-deuda input-readonly" id="deuda_505" value="(0)" readonly></td>
                                            <td class="cod-tributo">511</td>
                                            <td><input type="text" class="input-deuda input-readonly" id="deuda_511_pag" value="(0)" readonly></td>
                                        </tr>
                                        <tr class="fila-deuda">
                                            <td>Interés Moratorio</td>
                                            <td class="cod-tributo">702</td>
                                            <td><input type="text" class="input-deuda" id="deuda_702" value=""></td>
                                            <td class="cod-tributo">705</td>
                                            <td><input type="text" class="input-deuda" id="deuda_705" value=""></td>
                                            <td class="cod-tributo">742</td>
                                            <td><input type="text" class="input-deuda" id="deuda_742" value=""></td>
                                        </tr>
                                        <tr class="fila-deuda fila-saldo">
                                            <td>Saldo a Pagar</td>
                                            <td class="cod-tributo">712</td>
                                            <td><input type="text" class="input-deuda" id="saldo_712" value="0"></td>
                                            <td class="cod-tributo">715</td>
                                            <td><input type="text" class="input-deuda" id="saldo_715" value="0"></td>
                                            <td class="cod-tributo">745</td>
                                            <td><input type="text" class="input-deuda" id="saldo_745" value="0"></td>
                                        </tr>
                                        <tr class="fila-deuda fila-importe">
                                            <td>Importe a Pagar</td>
                                            <td class="cod-tributo">802</td>
                                            <td><input type="text" class="input-deuda" id="importe_802" value="0" oninput="calcularTotalAPagar()"></td>
                                            <td class="cod-tributo">805</td>
                                            <td><input type="text" class="input-deuda" id="importe_805" value="0" oninput="calcularTotalAPagar()"></td>
                                            <td class="cod-tributo">811</td>
                                            <td><input type="text" class="input-deuda" id="importe_811" value="0" oninput="calcularTotalAPagar()"></td>
                                        </tr>
                                        <tr class="fila-deuda">
                                            <td>IGV</td>
                                            <td class="cod-tributo"></td>
                                            <td><input type="text" class="input-deuda" value=""></td>
                                            <td class="cod-tributo"></td>
                                            <td><input type="text" class="input-deuda" value=""></td>
                                            <td class="cod-tributo"></td>
                                            <td><input type="text" class="input-deuda" value=""></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <!-- Controles de pago -->
                            <div class="controles-pago">
                                <div class="pago-row">
                                    <div class="pago-grupo">
                                        <label>Forma de Pago:</label>
                                        <div class="radio-pago">
                                            <label><input type="radio" name="formaPago" value="efectivo" checked>
                                                Efectivo</label>
                                            <label><input type="radio" name="formaPago" value="cheque"> Cheque</label>
                                        </div>
                                    </div>
                                    <div class="pago-grupo">
                                        <label>Importe Total a Pagar:</label>
                                        <input type="text" class="input-total-pagar" id="importeTotalPagar" value="0"
                                            readonly>
                                    </div>
                                </div>
                                <div class="pago-row">
                                    <div class="pago-grupo">
                                        <label>Banco:</label>
                                        <select class="select-banco" id="selectBanco" disabled>
                                            <option value="">Seleccionar...</option>
                                            <option value="bcp">BCP</option>
                                            <option value="bbva">BBVA</option>
                                            <option value="interbank">Interbank</option>
                                            <option value="scotiabank">Scotiabank</option>
                                            <option value="banbif">BanBif</option>
                                        </select>
                                    </div>
                                    <div class="pago-grupo">
                                        <label>Número de Cheque:</label>
                                        <input type="text" class="input-cheque" id="numeroCheque" disabled>
                                    </div>
                                </div>
                            </div>

                            <!-- Botones de acción -->
                            <div class="deuda-acciones">
                                <button class="btn btn-primary" onclick="validarDeterminacionDeuda()">Validar</button>
                                <button class="btn btn-secondary" onclick="guardarDeterminacionDeuda()">Guardar</button>
                                <button class="btn btn-secondary" onclick="descargaPagos()">Descarga pagos</button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ==================== VISTA DECLARACIONES REGISTRADAS ==================== -->
                <div class="vista-contenido" id="vista-declaraciones-registradas" style="display: none;">
                    <!-- Título estilo PLAME real -->
                      <h2 class="utilitarios-titulo">Declaraciones registradas</h2>

                    <div class="declaraciones-reg-content">
                        <!-- Header con RUC (siempre visible) -->
                        <div class="decl-reg-header">
                            <span class="decl-reg-label">RUC:</span>
                            <span class="decl-reg-ruc" id="declRegRuc"></span>
                            <span class="decl-reg-linea"></span>
                            <span class="decl-reg-ue">UE</span>
                        </div>

                        <!-- SECCION 1: Tabla principal de declaraciones (se oculta al seleccionar) -->
                        <div id="seccionTablaDeclaraciones">
                            <div class="tabla-decl-reg-container">
                                <table class="tabla-decl-reg" id="tablaDeclaraciones">
                                    <thead>
                                        <tr>
                                            <th>Periodo</th>
                                            <th>Última Fecha Actualización</th>
                                            <th>Estado</th>
                                            <th>Copiar</th>
                                            <th>Modificar</th>
                                            <th>Eliminar</th>
                                            <th>Archivo Envío</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyDeclaraciones">
                                        <!-- Se llena dinámicamente -->
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <!-- SECCION 2: Detalle de declaración seleccionada (aparece al hacer clic, oculta la tabla) -->
                        <div class="detalle-decl-seleccionada" id="detalleDeclaracionSeleccionada"
                            style="display: none;">
                            <!-- Tabla de detalle -->
                            <table class="tabla-detalle-decl-sel">
                                <thead>
                                    <tr>
                                        <th>RUC</th>
                                        <th>Nombre / Raz.Social</th>
                                        <th>Periodo</th>
                                        <th>Fecha Ult. Act.</th>
                                        <th>Estado</th>
                                    </tr>
                                </thead>
                                <tbody id="tbodyDetalleDecl">
                                </tbody>
                            </table>
                            <div class="cerrar-detalle-decl-link">
                                <a href="#" onclick="cerrarDetalleDeclaracion(); return false;">cerrar detalle</a>
                            </div>

                            <!-- Sección Generar Archivo de Envío -->
                            <div class="generar-archivo-envio">
                                <div class="generar-archivo-titulo">Generar Archivo de Envío</div>
                                <div class="generar-archivo-contenido">
                                    <div class="generar-campo">
                                        <span class="generar-label">RUC:</span>
                                        <span class="generar-valor" id="envioRuc"></span>
                                    </div>
                                    <div class="generar-campo">
                                        <span class="generar-label">Su declaración será presentará por:</span>
                                    </div>
                                    <div class="generar-opciones">
                                        <label class="opcion-envio">
                                            <input type="radio" name="tipoEnvio" value="ventanilla">
                                            <span>Las ventanillas de SUNAT o Bancos autorizados</span>
                                        </label>
                                        <label class="opcion-envio">
                                            <input type="radio" name="tipoEnvio" value="internet" checked>
                                            <span>Internet SUNAT operaciones en línea</span>
                                        </label>
                                    </div>
                                    <div class="generar-ruta">
                                        <span class="generar-label">Unidad donde se guardará el archivo PDT:</span>
                                        <input type="text" class="input-ruta-pdt" id="rutaArchivoPDT"
                                            value="C:\PDTPLAME\2025" readonly>
                                        <button class="btn btn-secondary btn-examinar"
                                            onclick="seleccionarCarpetaPDT()">Examinar</button>
                                        <input type="file" id="inputCarpetaPDT" webkitdirectory directory
                                            style="display:none;">
                                    </div>
                                    <div class="generar-boton">
                                        <button class="btn btn-primary"
                                            onclick="generarYDescargarArchivo()">Generar</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ==================== VISTA GENERAR REPORTES ==================== -->
                <div class="vista-contenido" id="vista-generar-reportes" style="display: none;">
                  
                    <div class="tab-content active" style="display: block;">

                      <h2 class="utilitarios-titulo">Reportes</h2>


                        <div class="reportes-container">
                            <!-- Header con RUC y Razón Social -->
                            <div class="reportes-header">
                                <span class="reportes-label">RUC:</span>
                                <span class="reportes-ruc" id="reportesRuc"></span>
                                <span class="reportes-separador">|</span>
                                <span class="reportes-razon" id="reportesRazonSocial"></span>
                            </div>

                            <!-- Instrucción I -->
                            <p class="reportes-instruccion">I. Seleccione la declaración de la que quiere generar los reportes, dando Click en el período</p>

                            <!-- Tabla de declaraciones -->
                            <div class="tabla-reportes-container">
                                <table class="tabla-reportes" id="tablaReportesDecl">
                                    <thead>
                                        <tr>
                                            <th>Período</th>
                                            <th>Fecha de Actualización</th>
                                            <th>Estado</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyReportesDecl">
                                        <!-- Se llena dinámicamente -->
                                    </tbody>
                                </table>
                            </div>

                            <!-- Tipo de archivo -->
                            <div class="reportes-tipo-archivo">
                                <p class="reportes-instruccion">II. Seleccione el tipo de archivo a generar</p>
                                <div class="checkbox-group-reportes">
                                    <label class="checkbox-option-rep">
                                        <input type="checkbox" id="chkExcel" checked>
                                        <span>Archivo Excel</span>
                                    </label>
                                    <label class="checkbox-option-rep">
                                        <input type="checkbox" id="chkPDF">
                                        <span>Archivo PDF</span>
                                    </label>
                                </div>
                            </div>

                            <!-- Selección de reportes -->
                            <div class="reportes-seleccion" id="reportesSeleccionContainer">
                                <p class="reportes-instruccion">III. Seleccione el reporte a generar</p>
                                
                                <!-- Trabajadores -->
                                <div class="reportes-grupo">
                                    <div class="reportes-grupo-titulo">Trabajadores</div>
                                    <div class="reportes-opciones">
                                        <label class="checkbox-reporte">
                                            <input type="checkbox" name="reporte" value="R02">
                                            <span>R02: Trabajadores - Detalle de Ingresos</span>
                                        </label>
                                        <label class="checkbox-reporte">
                                            <input type="checkbox" name="reporte" value="R03">
                                            <span>R03: Trabajadores - Bases de Cálculo de Tributos y Aportes</span>
                                        </label>
                                        <label class="checkbox-reporte">
                                            <input type="checkbox" name="reporte" value="R04">
                                            <span>R04: Trabajadores - Tributos, aportes y conceptos a cargo del trabajador</span>
                                        </label>
                                        <label class="checkbox-reporte">
                                            <input type="checkbox" name="reporte" value="R05">
                                            <span>R05: Trabajadores - Tributos, aportes y conceptos a cargo del empleador</span>
                                        </label>
                                        <label class="checkbox-reporte">
                                            <input type="checkbox" name="reporte" value="R06">
                                            <span>R06: Trabajadores - Jornada Laboral</span>
                                        </label>
                                        <label class="checkbox-reporte">
                                            <input type="checkbox" name="reporte" value="R07">
                                            <span>R07: Trabajadores - Motivos de suspensión de labores</span>
                                        </label>
                                        <label class="checkbox-reporte" id="labelR08">
                                            <input type="checkbox" name="reporte" value="R08" id="chkR08" onchange="toggleDetalleR08()">
                                            <span>R08: Información por trabajador</span>
                                            <a href="#" class="link-detalle-reporte" id="linkDetalleR08" onclick="mostrarDetalleR08(event)" style="display:none;">Detalle</a>
                                        </label>
                                        <label class="checkbox-reporte">
                                            <input type="checkbox" name="reporte" value="R09">
                                            <span>R09: Trabajadores - Semana Contributiva</span>
                                        </label>
                                        <label class="checkbox-reporte">
                                            <input type="checkbox" name="reporte" value="R15">
                                            <span>R15: Determinación de la Deuda</span>
                                        </label>
                                    </div>
                                </div>

                                <!-- Pensionistas -->
                                <div class="reportes-grupo">
                                    <div class="reportes-grupo-titulo">Pensionistas</div>
                                    <div class="reportes-opciones">
                                        <label class="checkbox-reporte">
                                            <input type="checkbox" name="reporte" value="R10">
                                            <span>R10: Pensionistas - Datos de Ingresos, Tributos y Aportes</span>
                                        </label>
                                        <label class="checkbox-reporte">
                                            <input type="checkbox" name="reporte" value="R11">
                                            <span>R11: Pensionistas - Bases de Cálculo de Tributos y Aportes</span>
                                        </label>
                                    </div>
                                </div>

                                <!-- Personal en formación -->
                                <div class="reportes-grupo">
                                    <div class="reportes-grupo-titulo">Personal en formación</div>
                                    <div class="reportes-opciones">
                                        <span class="sin-reportes">(Sin reportes disponibles)</span>
                                    </div>
                                </div>

                                <!-- Personal de terceros -->
                                <div class="reportes-grupo">
                                    <div class="reportes-grupo-titulo">personal de terceros</div>
                                    <div class="reportes-opciones">
                                        <label class="checkbox-reporte">
                                            <input type="checkbox" name="reporte" value="R13">
                                            <span>R13: Personal de Terceros - Base de Cálculo del Aporte</span>
                                        </label>
                                    </div>
                                </div>

                                <!-- 4ta -->
                                <div class="reportes-grupo">
                                    <div class="reportes-grupo-titulo">4ta</div>
                                    <div class="reportes-opciones">
                                        <label class="checkbox-reporte">
                                            <input type="checkbox" name="reporte" value="R12">
                                            <span>R12: Rentas de Cuarta Categoría - Comprobantes</span>
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <!-- Panel Detalle R08 (oculto por defecto) -->
                            <div class="detalle-r08-panel" id="detalleR08Panel" style="display:none;">
                                <div class="detalle-r08-busqueda">
                                    <div class="busqueda-row">
                                        <label class="radio-busqueda">
                                            <input type="radio" name="tipoBusquedaR08" value="documento" checked>
                                            <span>Número de documento</span>
                                        </label>
                                        <input type="text" class="input-busqueda-r08" id="inputBusquedaR08" placeholder="">
                                        <label class="checkbox-todos">
                                            <input type="checkbox" id="chkTodosTrabajadores" checked>
                                            <span>Generar para todos los trabajadores</span>
                                        </label>
                                    </div>
                                    <div class="busqueda-row">
                                        <label class="radio-busqueda">
                                            <input type="radio" name="tipoBusquedaR08" value="nombres">
                                            <span>Apellidos y Nombres</span>
                                        </label>
                                        <button class="btn btn-buscar-r08" onclick="buscarTrabajadoresR08()">Buscar</button>
                                    </div>
                                </div>
                                <div class="tabla-trabajadores-r08-container">
                                    <table class="tabla-trabajadores-r08" id="tablaTrabajadoresR08">
                                        <thead>
                                            <tr>
                                                <th>Tipo</th>
                                                <th>Numero doc</th>
                                                <th>Nombres</th>
                                            </tr>
                                        </thead>
                                        <tbody id="tbodyTrabajadoresR08">
                                            <!-- Se llena dinámicamente -->
                                        </tbody>
                                    </table>
                                </div>
                                <a href="#" class="link-cerrar-detalle" onclick="cerrarDetalleR08(event)">cerrar_detalle</a>
                            </div>

                            <!-- Botón Generar -->
                            <div class="reportes-acciones">
                                <button class="btn btn-primary btn-generar-reporte" onclick="generarReportes()">Generar</button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ==================== VISTA ADMINISTRAR REPORTES ==================== -->
                <div class="vista-contenido" id="vista-administrar-reportes" style="display: none;">
                    
                    <div class="tab-content active" style="display: block;">

                      <h2 class="utilitarios-titulo">Reportes</h2>

                        <div class="reportes-container">
                            <!-- Header con RUC y Razón Social -->
                            <div class="reportes-header">
                                <span class="reportes-label">RUC:</span>
                                <span class="reportes-ruc" id="adminReportesRuc"></span>
                                <span class="reportes-separador">|</span>
                                <span class="reportes-razon" id="adminReportesRazonSocial"></span>
                            </div>

                            <!-- Instrucción I -->
                            <p class="reportes-instruccion">I. Seleccione la declaración para obtener sus reportes.</p>

                            <!-- Tabla de declaraciones -->
                            <div class="tabla-reportes-container">
                                <table class="tabla-reportes" id="tablaAdminReportesDecl">
                                    <thead>
                                        <tr>
                                            <th>Período</th>
                                            <th>Fecha de Actualización</th>
                                            <th>Estado</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyAdminReportesDecl">
                                        <!-- Se llena dinámicamente -->
                                    </tbody>
                                </table>
                            </div>

                            <!-- Botones de acción -->
                            <div class="reportes-botones-admin">
                                <button class="btn btn-secondary" onclick="depurarArchivos()">Depurar Archivos</button>
                                <button class="btn btn-secondary" onclick="refrescarListaReportes()">Refrescar Lista</button>
                            </div>

                            <!-- Instrucción II -->
                            <p class="reportes-instruccion">II. Dar "Click" en el reporte que desea visualizar.</p>

                            <!-- Tabla de reportes generados -->
                            <div class="tabla-reportes-container tabla-admin-container">
                                <table class="tabla-reportes-admin" id="tablaReportesGenerados">
                                    <thead>
                                        <tr>
                                            <th class="col-codigo">Código</th>
                                            <th class="col-descripcion">Descripción del Reporte</th>
                                            <th class="col-visualizar" colspan="2">Visualizar</th>
                                            <th class="col-eliminar">Eliminar</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyReportesGenerados">
                                        <!-- Se llena dinámicamente -->
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ==================== VISTA GENERAR COPIA DE SEGURIDAD ==================== -->
                <div class="vista-contenido" id="vista-generar-backup" style="display: none;">
                    
                    <div class="tab-content active" style="display: block;">
                        <div class="utilitarios-container">
                            <!-- Título -->
                            <h2 class="utilitarios-titulo">Generar Copia de Seguridad</h2>
                            
                            <!-- Header con RUC -->
                            <div class="utilitarios-header">
                                <span class="utilitarios-label">RUC:</span>
                                <span class="utilitarios-ruc" id="backupRuc"></span>
                                <span class="utilitarios-separador">-</span>
                                <span class="utilitarios-razon" id="backupRazonSocial"></span>
                            </div>

                            <!-- Sección 1: Copia integral -->
                            <div class="backup-seccion">
                                <p class="backup-descripcion">
                                    Esta opción le generará una copia integral de toda la base de datos del PDT PLAME, el archivo se denomina
                                    <strong id="nombreArchivoBackup">PDTPLAMEBACKUP20601234567.zip</strong>
                                </p>
                                
                                <div class="backup-ruta-group">
                                    <label class="backup-ruta-label">Ruta donde se guardará el archivo PDT:</label>
                                    <div class="backup-ruta-input-group">
                                        <input type="text" id="rutaBackupIntegral" class="backup-ruta-input" readonly>
                                        <button class="btn btn-secondary" onclick="examinarRutaBackup('integral')">Examinar</button>
                                    </div>
                                </div>
                                
                                <button class="btn btn-primary btn-generar-backup" onclick="generarBackupIntegral()">Generar</button>
                            </div>

                            <!-- Separador -->
                            <hr class="backup-separador">

                            <!-- Sección 2: Copia de conceptos -->
                            <div class="backup-seccion">
                                <p class="backup-descripcion">
                                    Esta opción le generará exclusivamente una copia de seguridad de los conceptos habilitados a través de
                                    "mantenimiento de conceptos", el archivo se denomina <strong id="nombreArchivoConceptos">PDTPLAMECONCEPTOS20601234567.zip</strong>
                                </p>
                                
                                <div class="backup-ruta-group">
                                    <label class="backup-ruta-label">Ruta donde se guardará el archivo PDT:</label>
                                    <div class="backup-ruta-input-group">
                                        <input type="text" id="rutaBackupConceptos" class="backup-ruta-input" readonly>
                                        <button class="btn btn-secondary" onclick="examinarRutaBackup('conceptos')">Examinar</button>
                                    </div>
                                </div>
                                
                                <button class="btn btn-primary btn-generar-backup" onclick="generarBackupConceptos()">Generar</button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ==================== VISTA RESTAURAR COPIA DE SEGURIDAD ==================== -->
                <div class="vista-contenido" id="vista-restaurar-backup" style="display: none;">
                    
                    <div class="tab-content active" style="display: block;">
                        <div class="utilitarios-container">
                            <!-- Título -->
                            <h2 class="utilitarios-titulo">Restaurar Copia de Seguridad</h2>
                            
                            <!-- Header con RUC -->
                            <div class="utilitarios-header">
                                <span class="utilitarios-label">RUC:</span>
                                <span class="utilitarios-ruc" id="restaurarRuc"></span>
                                <span class="utilitarios-separador">-</span>
                                <span class="utilitarios-razon" id="restaurarRazonSocial"></span>
                            </div>

                            <!-- Sección de restaurar -->
                            <div class="backup-seccion">
                                <div class="backup-ruta-group">
                                    <label class="backup-ruta-label">Seleccione Archivo del backup:</label>
                                    <div class="backup-ruta-input-group">
                                        <input type="text" id="rutaArchivoRestaurar" class="backup-ruta-input backup-ruta-input-largo" readonly>
                                        <button class="btn btn-secondary" onclick="examinarArchivoRestaurar()">Examinar</button>
                                    </div>
                                </div>
                                
                                <button class="btn btn-primary btn-generar-backup" onclick="restaurarBackup()">Restaurar</button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ==================== VISTA VER PARÁMETROS ==================== -->
                <div class="vista-contenido" id="vista-param-ver" style="display: none;">
                    <div class="parametros-container">
                        <h2 class="parametros-titulo">Consulta de parámetros</h2>
                        
                        <p class="parametros-subtitulo">Seleccione Parámetro</p>
                        
                        <div class="tabla-parametros-container">
                            <table class="tabla-parametros" id="tablaParametros">
                                <thead>
                                    <tr>
                                        <th>Código</th>
                                        <th>Descripción Larga</th>
                                        <th>Ver Detalles</th>
                                    </tr>
                                </thead>
                                <tbody id="tbodyParametros">
                                    <tr onclick="seleccionarParametro(this, 16, 'BANCOS')">
                                        <td class="text-center">16</td>
                                        <td>BANCOS</td>
                                        <td class="text-center"><button class="btn-ver-detalle" onclick="verDetalleParametro(event, 16, 'BANCOS')">🔍</button></td>
                                    </tr>
                                    <tr onclick="seleccionarParametro(this, 8, 'ENTIDADES PRESTADORAS DE SALUD')">
                                        <td class="text-center">8</td>
                                        <td>ENTIDADES PRESTADORAS DE SALUD</td>
                                        <td class="text-center"><button class="btn-ver-detalle" onclick="verDetalleParametro(event, 8, 'ENTIDADES PRESTADORAS DE SALUD')">🔍</button></td>
                                    </tr>
                                    <tr onclick="seleccionarParametro(this, 5, 'REGIMEN DE ASEGURAMIENTO DE SALUD')">
                                        <td class="text-center">5</td>
                                        <td>REGIMEN DE ASEGURAMIENTO DE SALUD</td>
                                        <td class="text-center"><button class="btn-ver-detalle" onclick="verDetalleParametro(event, 5, 'REGIMEN DE ASEGURAMIENTO DE SALUD')">🔍</button></td>
                                    </tr>
                                    <tr onclick="seleccionarParametro(this, 6, 'REGIMEN PENSIONARIO')">
                                        <td class="text-center">6</td>
                                        <td>REGIMEN PENSIONARIO</td>
                                        <td class="text-center"><button class="btn-ver-detalle" onclick="verDetalleParametro(event, 6, 'REGIMEN PENSIONARIO')">🔍</button></td>
                                    </tr>
                                    <tr onclick="seleccionarParametro(this, 30, 'REMUNERACION MINIMA VITAL')">
                                        <td class="text-center">30</td>
                                        <td>REMUNERACION MINIMA VITAL</td>
                                        <td class="text-center"><button class="btn-ver-detalle" onclick="verDetalleParametro(event, 30, 'REMUNERACION MINIMA VITAL')">🔍</button></td>
                                    </tr>
                                    <tr onclick="seleccionarParametro(this, 11, 'SITUACION DEL TRABAJADOR O PENSIONISTA')">
                                        <td class="text-center">11</td>
                                        <td>SITUACION DEL TRABAJADOR O PENSIONISTA</td>
                                        <td class="text-center"><button class="btn-ver-detalle" onclick="verDetalleParametro(event, 11, 'SITUACION DEL TRABAJADOR O PENSIONISTA')">🔍</button></td>
                                    </tr>
                                    <tr onclick="seleccionarParametro(this, 7, 'TIPO DE SUSPENSION DE LA RELACION LABORAL')">
                                        <td class="text-center">7</td>
                                        <td>TIPO DE SUSPENSION DE LA RELACION LABORAL</td>
                                        <td class="text-center"><button class="btn-ver-detalle" onclick="verDetalleParametro(event, 7, 'TIPO DE SUSPENSION DE LA RELACION LABORAL')">🔍</button></td>
                                    </tr>
                                    <tr onclick="seleccionarParametro(this, 8, 'TIPO DE TRABAJADOR')">
                                        <td class="text-center">8</td>
                                        <td>TIPO DE TRABAJADOR</td>
                                        <td class="text-center"><button class="btn-ver-detalle" onclick="verDetalleParametro(event, 8, 'TIPO DE TRABAJADOR')">🔍</button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        
                        <div class="parametro-seleccionado-container" id="parametroSeleccionadoContainer" style="display:none;">
                            <p class="parametro-seleccionado-titulo">Parámetro Seleccionado: <span id="nombreParametroSeleccionado"></span></p>
                            
                            <div class="tabla-detalle-parametro-container">
                                <table class="tabla-detalle-parametro" id="tablaDetalleParametro">
                                    <thead>
                                        <tr>
                                            <th>Código</th>
                                            <th>Descripción</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyDetalleParametro">
                                        <!-- Se llena dinámicamente -->
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ==================== VISTA IMPORTAR ARCHIVO PERSONALIZADO ==================== -->
                <div class="vista-contenido" id="vista-util-importar" style="display: none;">
                    <div class="utilitarios-container">
                        <h2 class="utilitarios-titulo">Importar Archivo Personalizado</h2>
                        
                        <div class="utilitarios-header">
                            <span class="utilitarios-label">RUC:</span>
                            <span class="utilitarios-ruc" id="importarRuc"></span>
                            <span class="utilitarios-separador">-</span>
                            <span class="utilitarios-razon" id="importarRazonSocial"></span>
                        </div>
                        
                        <div class="importar-contenido">
                            <div class="importar-fila">
                                <label>Seleccione Archivo a Importar:</label>
                                <input type="text" class="input-archivo-importar" id="inputArchivoImportar" readonly>
                                <button class="btn btn-examinar" onclick="examinarArchivoImportar()">Examinar</button>
                                <input type="file" id="fileInputImportar" style="display:none;" accept=".txt,.csv,.dat" onchange="archivoImportarSeleccionado(this)">
                            </div>
                            
                            <div class="importar-acciones">
                                <button class="btn btn-importar-personalizado" onclick="importarArchivoPersonalizado()">Importar Personalizado</button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ==================== VISTA MANTENIMIENTO DE PERÍODO ==================== -->
                <div class="vista-contenido" id="vista-util-mantenimiento" style="display: none;">
                    <div class="utilitarios-container">
                        <h2 class="utilitarios-titulo">Mantenimiento de Periodos</h2>
                        
                        <div class="utilitarios-header">
                            <span class="utilitarios-label">RUC:</span>
                            <span class="utilitarios-ruc" id="mantenimientoRuc"></span>
                            <span class="utilitarios-separador">-</span>
                            <span class="utilitarios-razon" id="mantenimientoRazonSocial"></span>
                        </div>
                        
                        <div class="tabla-periodos-container">
                            <table class="tabla-periodos" id="tablaPeriodos">
                                <thead>
                                    <tr>
                                        <th>Periodo</th>
                                        <th>Fecha Inicio</th>
                                        <th>Fecha Fin</th>
                                        <th>Nro. de días</th>
                                        <th>Modificar</th>
                                    </tr>
                                </thead>
                                <tbody id="tbodyPeriodos">
                                    <!-- Se llena dinámicamente -->
                                </tbody>
                            </table>
                        </div>
                        
                        <div class="periodos-acciones">
                            <button class="btn btn-nuevo-periodo" onclick="nuevoPeriodo()">Nuevo</button>
                        </div>
                    </div>
                </div>

                <!-- ==================== VISTA CAMBIAR CONTRASEÑA ==================== -->
                <div class="vista-contenido" id="vista-util-cambiar-clave" style="display: none;">
                    <div class="utilitarios-container">
                        <h2 class="utilitarios-titulo">Cambiar Contraseña</h2>
                        
                        <div class="cambiar-clave-contenido">
                            <div class="campo-clave">
                                <label>Contraseña Antigua:</label>
                                <input type="password" class="input-clave" id="claveAntigua">
                            </div>
                            <div class="campo-clave">
                                <label>Contraseña Nueva:</label>
                                <input type="password" class="input-clave" id="claveNueva">
                            </div>
                            <div class="campo-clave">
                                <label>Confirme Contraseña Nueva:</label>
                                <input type="password" class="input-clave" id="claveConfirmar">
                            </div>
                            
                            <div class="clave-acciones">
                                <button class="btn btn-aceptar-clave" onclick="cambiarContrasena()">Aceptar</button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ==================== VISTA EN DESARROLLO ==================== -->
                <div class="vista-contenido" id="vista-desarrollo">
                    <div class="content-tabs">
                        <div class="tab active">Sección en Desarrollo</div>
                    </div>
                    <div class="tab-content active">
                        <h2 class="section-title" id="titulo-desarrollo">Sección en Desarrollo</h2>
                        <p class="section-description">Esta sección se encuentra en desarrollo.</p>
                    </div>
                </div>

            </div>
        </div>

        <!-- Barra de estado inferior -->
        <div class="status-bar">
            <span class="status-icon">✓</span>
            <span>Con conexión a Internet </span>
            <span class="status-separator">|</span>
            <span id="statusFecha"></span>
            <span class="status-separator">|</span>
            <span id="statusUsuario"></span>
        </div>
    </div>



    <script src="js/plame-dashboard.js?v=<?php echo time(); ?>"></script>
</body>

</html>