<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Carga Masiva de Prestadores de Servicios - T-Registro</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/t-registro.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/carga-masiva.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <!-- Estilos adicionales para el diálogo de directorio estilo SUNAT -->
    <style>
        /* Diálogo de selección de directorio estilo Windows/SUNAT */
        .pvs-dialog-directorio {
            width: 500px;
            max-width: 95%;
            background: #f0f0f0;
            border: 1px solid #999;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        }
        
        .pvs-dialog-content-dir {
            padding: 15px;
            background: #fff;
            margin: 10px;
            border: 1px solid #ccc;
        }
        
        .pvs-directorio-tree {
            background: #fff;
            border: 1px solid #ccc;
            padding: 10px;
            max-height: 200px;
            overflow-y: auto;
            margin-bottom: 15px;
            font-family: 'Segoe UI', Tahoma, sans-serif;
            font-size: 13px;
        }
        
        .pvs-tree-item {
            padding: 4px 8px;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        .pvs-tree-item:hover {
            background: #e5f3ff;
        }
        
        .pvs-tree-item i {
            color: #dcb67a;
            width: 16px;
            text-align: center;
        }
        
        .pvs-tree-item i.fa-desktop,
        .pvs-tree-item i.fa-hdd {
            color: #666;
        }
        
        .pvs-tree-child {
            padding-left: 25px;
        }
        
        .pvs-tree-level2 {
            padding-left: 40px;
        }
        
        .pvs-tree-level3 {
            padding-left: 55px;
        }
        
        .pvs-tree-level4 {
            padding-left: 70px;
        }
        
        .pvs-tree-level5 {
            padding-left: 85px;
        }
        
        .pvs-tree-selected {
            background: #cce8ff;
            border: 1px dotted #99d1ff;
        }
        
        .pvs-directorio-input-section {
            margin-top: 10px;
        }
        
        .pvs-directorio-input-section label {
            display: block;
            margin-bottom: 5px;
            font-weight: 600;
            color: #333;
            font-size: 12px;
        }
        
        .pvs-input-dir {
            width: 100%;
            padding: 8px 10px;
            border: 1px solid #ccc;
            font-size: 12px;
            font-family: 'Consolas', monospace;
            background: #fff;
        }
        
        .pvs-dir-nota {
            margin-top: 10px;
            font-size: 11px;
            color: #666;
            background: #fffde7;
            padding: 8px 10px;
            border-left: 3px solid #ffc107;
        }
        
        .pvs-dir-nota i {
            color: #ffc107;
            margin-right: 5px;
        }
        
        .pvs-dialog-directorio .pvs-dialog-buttons {
            padding: 10px 15px;
            background: #f0f0f0;
            display: flex;
            justify-content: flex-end;
            gap: 10px;
        }
        
        .pvs-btn-aceptar, .pvs-btn-cancelar {
            padding: 6px 20px;
            border: 1px solid #999;
            cursor: pointer;
            font-size: 12px;
            display: flex;
            align-items: center;
            gap: 5px;
        }
        
        .pvs-btn-aceptar {
            background: linear-gradient(to bottom, #f5f5f5, #e0e0e0);
        }
        
        .pvs-btn-aceptar:hover {
            background: linear-gradient(to bottom, #e8e8e8, #d0d0d0);
        }
        
        .pvs-btn-cancelar {
            background: linear-gradient(to bottom, #f5f5f5, #e0e0e0);
        }
        
        .pvs-btn-cancelar:hover {
            background: linear-gradient(to bottom, #e8e8e8, #d0d0d0);
        }
        
        /* Mejoras al botón de generar */
        .pvs-btn-generar-main {
            background: linear-gradient(to bottom, #4CAF50, #388E3C) !important;
            color: white !important;
            font-weight: bold;
            padding: 10px 25px !important;
            border: none !important;
            border-radius: 3px;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .pvs-btn-generar-main:hover {
            background: linear-gradient(to bottom, #43A047, #2E7D32) !important;
            transform: translateY(-1px);
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        }
        
        .pvs-btn-generar-main i {
            margin-right: 8px;
        }
        
        /* Mensaje de descarga exitosa */
        .pvs-actividad-descarga {
            color: #2196F3;
            font-weight: 600;
            margin-top: 8px;
        }
        
        .pvs-actividad-descarga i {
            color: #2196F3;
            margin-right: 5px;
        }
        
        /* ========== ESTILOS VISTA DETALLE DE CARGA ========== */
        .vista-detalle-carga {
            padding: 20px;
            background: #f5f5f5;
        }
        
        .estado-correcto {
            background: #4CAF50;
            color: white;
            padding: 2px 10px;
            font-weight: bold;
            margin-left: 20px;
        }
        
        .btn-retornar {
            background: linear-gradient(to bottom, #f5f5f5, #e0e0e0);
            border: 1px solid #999;
            padding: 6px 20px;
            cursor: pointer;
            font-size: 12px;
        }
        
        .btn-retornar:hover {
            background: linear-gradient(to bottom, #e8e8e8, #d0d0d0);
        }
        
        /* CIR Container */
        .cir-container {
            background: white;
            border: 1px solid #ccc;
            margin-bottom: 20px;
        }
        
        .cir-header {
            background: #e8f4fd;
            padding: 10px 15px;
            border-bottom: 1px solid #ccc;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 15px;
        }
        
        .cir-header h3 {
            margin: 0;
            font-size: 14px;
            color: #333;
        }
        
        .cir-nota {
            font-size: 11px;
            color: #666;
            font-style: italic;
        }
        
        .checkbox-mostrar-errores {
            margin-left: auto;
            font-size: 12px;
            display: flex;
            align-items: center;
            gap: 5px;
        }
        
        .tabla-cir-prestadores {
            width: 100%;
            border-collapse: collapse;
            font-size: 12px;
        }
        
        .tabla-cir-prestadores thead {
            background: #1a5276;
            color: white;
        }
        
        .tabla-cir-prestadores th {
            padding: 10px;
            text-align: left;
            font-weight: normal;
        }
        
        .tabla-cir-prestadores td {
            padding: 8px 10px;
            border-bottom: 1px solid #ddd;
        }
        
        .tabla-cir-prestadores tbody tr:hover {
            background: #f5f5f5;
        }
        
        .link-cir {
            color: #0066cc;
            text-decoration: none;
            cursor: pointer;
        }
        
        .link-cir:hover {
            text-decoration: underline;
        }
        
        /* CIR Descarga Masiva */
        .cir-descarga-container {
            background: white;
            border: 1px solid #ccc;
            padding: 15px;
        }
        
        .cir-descarga-container h3 {
            margin: 0 0 10px 0;
            font-size: 14px;
            color: #333;
        }
        
        .cir-descarga-nota {
            font-size: 11px;
            color: #666;
            margin-bottom: 15px;
        }
        
        .btn-solicitar-proceso {
            background: linear-gradient(to bottom, #f5f5f5, #e0e0e0);
            border: 1px solid #999;
            padding: 6px 15px;
            cursor: pointer;
            font-size: 12px;
        }
        
        .btn-solicitar-proceso:hover {
            background: linear-gradient(to bottom, #e8e8e8, #d0d0d0);
        }
        
        /* Link Ver Detalle */
        .link-ver-detalle {
            color: #0066cc;
            text-decoration: none;
            cursor: pointer;
        }
        
        .link-ver-detalle:hover {
            text-decoration: underline;
        }
    </style>
</head>

<body>
     <header class="main-header">
        <div class="logo-sunat">
            <img src="img/sunat.png" alt="SUNAT">
        </div>
        <div class="header-buttons">
            <a href="#" class="header-btn">
                <i class="fas fa-envelope"></i>
                Buzón Electrónico
            </a>
            <a href="#" class="header-btn">
                <i class="fas fa-star"></i>
                Favoritos
                <i class="fas fa-caret-down"></i>
            </a>
            <a href="#" class="header-btn" onclick="window.print()">
                <i class="fas fa-print"></i>
                Imprimir
            </a>
        </div>
    </header>

    <!-- Barra de usuario -->
    <div class="user-bar">
        <div class="user-bar-left">
            <span id="fechaHora"></span>
        </div>
        <div class="welcome-text">
            <div class="empresa-dropdown-container">
                <span class="empresa-link" onclick="toggleMenuEmpresa(event)">
                    Bienvenido, <strong id="nombreUsuario">USUARIO</strong> <i class="fas fa-caret-down"></i>
                </span>
                <!-- Menú desplegable de empresa -->
                <div id="menuEmpresa" class="empresa-dropdown-menu">
                    <div class="empresa-dropdown-header">
                        <div class="empresa-nombre" id="dropdownEmpresaNombre">Cargando...</div>
                        <div class="empresa-ruc">RUC: <span id="dropdownEmpresaRuc">---</span></div>
                        <div class="empresa-usuario">Usuario: <span id="dropdownUsuario">---</span></div>
                    </div>
                    <div class="empresa-dropdown-btn-container">
                        <button class="btn-ver-ficha" onclick="verFichaRuc()">Ver Ficha Ruc</button>
                    </div>
                    <div class="empresa-dropdown-divider"></div>
                    <div class="empresa-dropdown-title">OPERACIONES</div>
                    <ul class="empresa-dropdown-list">
                        <li onclick="actualizarDatosRuc()">Actualizar datos del RUC</li>
                        <li onclick="adminUsuariosSecundarios()">Administración de usuarios secundarios</li>
                        <li onclick="cambiarClave()">Cambiar clave</li>
                        <li onclick="modificarPreguntaSegura()">Modificar pregunta y respuesta segura</li>
                    </ul>
                </div>
            </div>
        </div>
        <div class="user-bar-right">
            <span class="domicilio">Domicilio: <span id="estadoDomicilio">Habido</span></span>
            <button class="btn-salir" onclick="cerrarSesion()">Salir</button>

        </div>
    </div>


    <!-- Contenedor Principal -->
    <div class="main-container">
        <!-- Sidebar -->
        <aside class="sidebar" id="sidebarTRegistro">
            <div class="sidebar-header" onclick="volverMenuSOL()">
                <i class="fas fa-home"></i>
                <span>Ir al inicio</span>
                <i class="fas fa-chevron-left" style="margin-left:auto;"></i>
            </div>

            <div class="menu-title">MI RUC Y OTROS REGISTROS</div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuTR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Mis Datos del RUC</span>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuTR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Actualizo información de mi RUC</span>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuTR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Reporte Tributario y Aduanero</span>
            </div>

            <div class="menu-subtitle" onclick="toggleSubmenuTR(this)">
                <i class="fas fa-caret-down"></i>
                <span>T-Registro</span>
            </div>
            <div class="submenu-items" style="display:block;">
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuTR(this)">
                    <i class="fas fa-caret-right"></i>
                    <span>Registro de Derechohabientes</span>
                </div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="derechohabientes.php" class="menu-item">
                        Registro
                        <i class="fas fa-chevron-right"></i>
                    </a>
                    <a href="carga-masiva-dh.php" class="menu-item">Carga Masiva</a>
                    <a href="consultas-reportes-dh.php" class="menu-item">Consultas y reportes</a>
                </div>
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuTR(this)">
                    <i class="fas fa-caret-right"></i>
                    <span>Registro del Empleador</span>
                </div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="registro-empleador.php" class="menu-item">
                        Registro
                        <i class="fas fa-chevron-right"></i>
                    </a>
                </div>
                <div class="menu-subtitle-inner" onclick="toggleSubmenuTR(this)">
                    <i class="fas fa-caret-down"></i>
                    <span>Registro de Trabaj., Pension., Pers. en forma</span>
                </div>
                <div class="submenu-items-inner" style="display:block;">
                    <a href="t-registro.php" class="menu-item">
                        Registro individual
                        <i class="fas fa-chevron-right"></i>
                    </a>
                    <a href="carga-masiva.php" class="menu-item active">Carga masiva</a>
                    <a href="consultas-reportes-tr.php" class="menu-item">Consultas y reportes</a>
                </div>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuTR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Registro del Trab. del Hogar y sus derechohabientes</span>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuTR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Exportadores de Servicios</span>
            </div>
        </aside>

        <!-- Contenido Principal -->
        <main class="main-content">
            <!-- ===== VISTA DETALLE DE CARGA MASIVA (oculta por defecto) ===== -->
            <div class="vista-detalle-carga" id="vistaDetalleCarga" style="display:none;">
                <div class="titulo-carga-masiva">
                    Detalle de la Carga Masiva de Prestadores de Servicios
                </div>
                
                <!-- Información de la carga en detalle -->
                <div class="info-carga-container" style="margin-bottom: 20px;">
                    <div class="info-carga-header">
                        <h3>Información de la carga</h3>
                    </div>
                    <table class="tabla-info-carga">
                        <tr>
                            <td>Característica de carga</td>
                            <td>Detalle</td>
                        </tr>
                        <tr>
                            <td>Número de ticket</td>
                            <td id="detalleTicket"></td>
                        </tr>
                        <tr>
                            <td>Fecha de inicio de carga</td>
                            <td id="detalleFechaInicio"></td>
                        </tr>
                        <tr>
                            <td>Fecha fin de carga</td>
                            <td id="detalleFechaFin"></td>
                        </tr>
                        <tr>
                            <td>Fecha de inicio del proceso</td>
                            <td id="detalleFechaInicioProceso"></td>
                        </tr>
                        <tr>
                            <td>Fecha fin del proceso</td>
                            <td id="detalleFechaFinProceso"></td>
                        </tr>
                        <tr>
                            <td>Estado del proceso</td>
                            <td id="detalleEstado"></td>
                        </tr>
                        <tr>
                            <td>Número de archivos</td>
                            <td id="detalleNumArchivos"></td>
                        </tr>
                        <tr>
                            <td>Archivo 1</td>
                            <td><span id="detalleNombreArchivo"></span> <span id="detalleEstadoArchivo" class="estado-correcto">CORRECTO</span></td>
                        </tr>
                    </table>
                    
                    <div style="text-align: right; margin-top: 10px;">
                        <button class="btn-retornar" onclick="retornarDeDetalle()">Retornar</button>
                    </div>
                </div>
                
                <!-- CIR - De Carga Masiva -->
                <div class="cir-container">
                    <div class="cir-header">
                        <h3>CIR - De Carga Masiva</h3>
                        <span class="cir-nota">(El nombre del prestador se visualizará solo si los datos de indentificación enviados son correctos)</span>
                        <label class="checkbox-mostrar-errores">
                            <input type="checkbox" id="chkMostrarErrores">
                            Mostrar solo registros con error
                        </label>
                    </div>
                    
                    <div class="filas-pagina">
                        <label>Filas por página:</label>
                        <select id="selectFilasCir">
                            <option value="5">5</option>
                            <option value="10">10</option>
                            <option value="20">20</option>
                        </select>
                    </div>
                    
                    <table class="tabla-cir-prestadores">
                        <thead>
                            <tr>
                                <th>Orden de procesamiento</th>
                                <th>Prestador</th>
                                <th>Categoría</th>
                                <th>Estado</th>
                                <th>CIR</th>
                            </tr>
                        </thead>
                        <tbody id="tbodyCirPrestadores">
                            <!-- Se llena dinámicamente -->
                        </tbody>
                    </table>
                </div>
                
                <!-- CIR - Descarga Masiva -->
                <div class="cir-descarga-container">
                    <h3>CIR - Descarga Masiva</h3>
                    <p class="cir-descarga-nota">( sólo se generarán las constancias de los prestadores que han sido cargados correctamente )</p>
                    <button class="btn-solicitar-proceso" onclick="solicitarProcesoCIR()">Solicitar Proceso</button>
                </div>
            </div>
            
            <!-- ===== VISTA PRINCIPAL CARGA MASIVA ===== -->
            <div class="carga-masiva-container">
                <!-- Título -->
                <div class="titulo-carga-masiva">
                    Carga Masiva de Prestadores de Servicios
                </div>

                <!-- Instrucciones -->
                <div class="instrucciones-carga">
                    <p>Esta opción permite el alta, modificación o baja de los trabajadores, pensionistas, personal en
                        formación y personal de terceros al T-REGISTRO. Los pasos que deberá seguir son:</p>
                    <ol>
                        <li>Elabore sus archivos de acuerdo a la estructura de datos definida en el Anexo 3.</li>
                        <li>Valide sus archivos en el PVS T-Registro* y genere sus archivos comprimidos.</li>
                        <li>Cargue sus archivos comprimidos a través de esta opción SOL. Con el botón "Examinar" podrá
                            seleccionar sus archivos, según corresponda al tipo de transacción a realizar, y luego pulse
                            "Cargar archivo".</li>
                    </ol>
                    <p class="nota-pvs">*En el módulo web Planilla Electrónica encontrará el PVS T-Registro, así como su
                        manual de uso. Utilizar la versión 2.22.</p>
                    <button class="btn-abrir-validador" onclick="abrirValidadorPVS()">
                        <i class="fas fa-external-link-alt"></i> Abrir PVS T-Registro (Validador)
                    </button>
                </div>

                <!-- Sección de archivo -->
                <div class="seccion-archivo">
                    <label>Archivo:</label>
                    <button class="btn-seleccionar"
                        onclick="document.getElementById('inputArchivo').click()">Seleccionar archivo</button>
                    <input type="file" id="inputArchivo" accept=".zip,.txt" style="display:none;"
                        onchange="archivoSeleccionado(this)">
                    <span class="archivo-nombre" id="nombreArchivoSeleccionado">Ningún archivo seleccionado</span>
                    <button class="btn-cargar" onclick="cargarArchivo()">Cargar archivo</button>
                    <span class="nota-tamano">(El tamaño máximo de los archivos debe ser 10MB)</span>
                </div>

                <!-- Estado de la carga -->
                <div class="estado-carga">
                    <span>Estado de la carga de los paquetes: <strong
                            id="estadoCargaPaquetes">Incompleto</strong></span>
                    <button class="btn-cancelar" id="btnCancelarCarga" disabled onclick="cancelarCarga()">Cancelar la
                        carga</button>
                </div>

                <!-- Información de la carga -->
                <div class="info-carga-container">
                    <div class="info-carga-header">
                        <h3>Información de la carga</h3>
                        <label class="checkbox-ultima-carga">
                            <input type="checkbox" id="chkMostrarUltima" onchange="mostrarUltimaCarga()">
                            Mostrar la última carga
                        </label>
                    </div>

                    <table class="tabla-info-carga">
                        <tr>
                            <td>Característica de carga</td>
                            <td>Detalle</td>
                        </tr>
                        <tr>
                            <td>Número de ticket</td>
                            <td id="infoNumTicket"></td>
                        </tr>
                        <tr>
                            <td>Fecha de inicio de carga</td>
                            <td id="infoFechaInicio"></td>
                        </tr>
                        <tr>
                            <td>Fecha fin de carga</td>
                            <td id="infoFechaFin"></td>
                        </tr>
                        <tr>
                            <td>Fecha de inicio del proceso</td>
                            <td id="infoFechaInicioProceso"></td>
                        </tr>
                        <tr>
                            <td>Fecha fin del proceso</td>
                            <td id="infoFechaFinProceso"></td>
                        </tr>
                        <tr>
                            <td>Estado del proceso</td>
                            <td id="infoEstadoProceso"></td>
                        </tr>
                        <tr>
                            <td>Número de archivos</td>
                            <td id="infoNumArchivos"></td>
                        </tr>
                        <tr>
                            <td>Detalle</td>
                            <td id="infoDetalle"></td>
                        </tr>
                    </table>
                </div>

                <!-- Lista de cargas -->
                <div class="lista-cargas-container">
                    <div class="lista-cargas-header">
                        <h3>Lista de cargas</h3>
                    </div>

                    <div class="filas-pagina">
                        <label>Filas por página:</label>
                        <select id="selectFilasPagina" onchange="cambiarFilasPagina()">
                            <option value="10">10</option>
                            <option value="20">20</option>
                            <option value="50">50</option>
                        </select>
                    </div>

                    <table class="tabla-lista-cargas">
                        <thead>
                            <tr>
                                <th>Fecha de inicio de la carga</th>
                                <th>Número de ticket</th>
                                <th>Número de archivos</th>
                                <th>Estado del proceso</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody id="tbodyListaCargas">
                            <!-- Se llena dinámicamente -->
                        </tbody>
                    </table>

                    <div class="paginacion-lista">
                        <span id="infoPaginacionLista">0 - 0 de 0 elementos</span>
                        <button onclick="paginaAnteriorLista()"><i class="fas fa-chevron-left"></i></button>
                        <span id="paginaActualLista">1</span>
                        <button onclick="paginaSiguienteLista()"><i class="fas fa-chevron-right"></i></button>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <!-- ========== MODAL PVS T-REGISTRO VALIDADOR ========== -->
    <div class="pvs-modal-overlay" id="pvsModalOverlay">
        <div class="pvs-window">
            <!-- Barra de título de la ventana -->
            <div class="pvs-title-bar">
                <div class="pvs-title-left">
                    <i class="fas fa-cog"></i>
                    <span>PVS T-Registro - Validador de Archivos de Importacion version 2.22 - SUNAT</span>
                </div>
                <div class="pvs-title-buttons">
                    <button class="pvs-btn-minimize" onclick="minimizarPVS()">─</button>
                    <button class="pvs-btn-maximize">□</button>
                    <button class="pvs-btn-close" onclick="cerrarValidadorPVS()">✕</button>
                </div>
            </div>

            <!-- Barra de menú -->
            <div class="pvs-menu-bar" id="pvsMenuBar">
                <span class="pvs-menu-item" id="pvsMenuText">Menú del Registro de Información Laboral</span>
                <a href="#" class="pvs-help-link"><i class="fas fa-question-circle"></i> Ayuda</a>
            </div>

            <!-- Contenido principal -->
            <div class="pvs-content">
                <!-- Panel izquierdo -->
                <div class="pvs-left-panel">
                    <div class="pvs-card-validador" id="pvsCardValidador" onclick="seleccionarValidador()">
                        <div class="pvs-card-icon">
                            <i class="fas fa-file-import"></i>
                        </div>
                        <div class="pvs-card-text">
                            <h3>Validador de Estructuras de Importación</h3>
                            <p>Valide sus archivos de importación para el T-Registro.</p>
                        </div>
                    </div>
                </div>

                <!-- Panel derecho -->
                <div class="pvs-right-panel">
                    <!-- Vista de Login -->
                    <div class="pvs-login-view" id="pvsLoginView">
                        <h2 class="pvs-title">PVS T-Registro</h2>
                        <p class="pvs-subtitle">Registro de Información Laboral</p>
                        <p class="pvs-anexo">(Anexo-3)</p>

                        <div class="pvs-form">
                            <div class="pvs-form-row">
                                <label>RUC:</label>
                                <div class="pvs-input-group">
                               
                                    <input type="text" id="pvsRuc" maxlength="11" placeholder="">
                                </div>
                            </div>

                            <div class="pvs-form-row">
                                <label>EMPLEADOR:</label>
                                <select id="pvsEmpleador">
                                    <option value="privado">Sector Privado</option>
                                    <option value="publico">Sector Público</option>
                                    <option value="otras">Otras entidades</option>
                                </select>
                            </div>

                            <div class="pvs-remype-section">
                                <p class="pvs-remype-question">¿ES UNA EMPRESA INSCRITA EN EL REMYPE?</p>
                                <div class="pvs-radio-group">
                                    <label><input type="radio" name="pvsRemype" value="SI" onchange="toggleRemypeOptions()"> SI</label>
                                    <label><input type="radio" name="pvsRemype" value="NO" checked onchange="toggleRemypeOptions()"> NO</label>
                                </div>
                                <div class="pvs-remype-options" id="pvsRemypeOptions" style="display:none;">
                                    <label><input type="radio" name="pvsTipoRemype" value="micro"> Microempresa</label>
                                    <label><input type="radio" name="pvsTipoRemype" value="pequena"> Pequeña empresa</label>
                                </div>
                            </div>

                            <div class="pvs-buttons">
                                <button class="pvs-btn-ingresar" onclick="ingresarPVS()">Ingresar</button>
                                <button class="pvs-btn-salir" onclick="cerrarValidadorPVS()">Salir</button>
                            </div>
                        </div>

                        <div class="pvs-info-section">
                            <p class="pvs-info-title">Información:</p>
                            <a href="#" class="pvs-info-link">Acerca del PVS T-Registro</a>
                            <a href="#" class="pvs-info-link">Estructuras del T-Registro</a>
                            <p class="pvs-info-central">
                                <a href="#">Central de Consultas:</a> 0-801-12-100
                            </p>
                        </div>
                    </div>

                    <!-- Vista de Bienvenida (después de ingresar) -->
                    <div class="pvs-welcome-view" id="pvsWelcomeView" style="display:none;">
                        <h2 class="pvs-title">PVS T-Registro</h2>
                        <p class="pvs-subtitle">Registro de Información Laboral</p>
                        <p class="pvs-anexo">(Anexo-3)</p>

                        <div class="pvs-welcome-box">
                            <p class="pvs-welcome-text">¡Bienvenido!</p>
                            <p class="pvs-welcome-info">Empleador : <span id="pvsEmpleadorTipo">Sector Privado</span></p>
                            <p class="pvs-welcome-ruc">RUC:  <span id="pvsRucMostrar"></span></p>
                        </div>

                        <button class="pvs-btn-cerrar-sesion" onclick="cerrarSesionPVS()">Cerrar Sesión</button>

                        <div class="pvs-info-section">
                            <p class="pvs-info-title">Información:</p>
                            <a href="#" class="pvs-info-link">Acerca del PVS T-Registro</a>
                            <a href="#" class="pvs-info-link">Estructuras del T-Registro:</a>
                            <p class="pvs-info-central">
                                <a href="#">Central de Consultas:</a> 0-801-12-100
                            </p>
                        </div>
                    </div>

                    <!-- Vista de Validación -->
                    <div class="pvs-validation-view" id="pvsValidationView" style="display:none;">
                        <h2 class="pvs-title">Validador de Estructuras</h2>
                        
                        <div class="pvs-validation-content">
                            <div class="pvs-file-section">
                                <label>Seleccione el archivo a validar:</label>
                                <div class="pvs-file-input-group">
                                    <input type="text" id="pvsArchivoPath" readonly placeholder="Ningún archivo seleccionado">
                                    <button onclick="document.getElementById('pvsArchivoInput').click()">Examinar...</button>
                                    <input type="file" id="pvsArchivoInput" style="display:none" accept=".txt,.zip" onchange="pvsArchivoSeleccionado(this)">
                                </div>
                            </div>

                            <div class="pvs-tipo-archivo">
                                <label>Tipo de archivo:</label>
                                <select id="pvsTipoArchivo">
                                    <option value="trabajadores">Trabajadores</option>
                                    <option value="pensionistas">Pensionistas</option>
                                    <option value="formacion">Personal en Formación</option>
                                    <option value="terceros">Personal de Terceros</option>
                                </select>
                            </div>

                            <div class="pvs-validation-buttons">
                                <button class="pvs-btn-validar" onclick="validarArchivoPVS()">
                                    <i class="fas fa-check-circle"></i> Validar
                                </button>
                                <button class="pvs-btn-generar" onclick="generarArchivoPVS()" id="btnGenerarPVS" disabled>
                                    <i class="fas fa-file-archive"></i> Generar Archivo
                                </button>
                            </div>

                            <div class="pvs-resultado-validacion" id="pvsResultadoValidacion" style="display:none;">
                                <h4>Resultado de la Validación:</h4>
                                <div class="pvs-resultado-content" id="pvsResultadoContent"></div>
                            </div>

                            <div class="pvs-log-section">
                                <h4>Log de validación:</h4>
                                <textarea id="pvsLogValidacion" readonly></textarea>
                            </div>
                        </div>

                        <button class="pvs-btn-volver" onclick="volverMenuPVS()">
                            <i class="fas fa-arrow-left"></i> Volver al Menú
                        </button>
                    </div>
                </div>
            </div>

            <!-- ===== VISTA VALIDADOR DE ARCHIVOS (PANTALLA COMPLETA) ===== -->
            <div class="pvs-validador-fullscreen" id="pvsValidadorFullscreen" style="display:none;">
                <div class="pvs-validador-header">
                    <div class="pvs-ruc-display">
                     
                        <span>RUC: <span id="pvsRucValidador"></span></span>
                    </div>
                    <h2 class="pvs-title-validador">PVS T-Registro</h2>
                </div>

                <div class="pvs-validador-toolbar">
                    <button class="pvs-btn-add" onclick="abrirSelectorArchivos()">
                        <i class="fas fa-plus-square"></i> Añadir archivo
                    </button>
                    <button class="pvs-btn-remove" onclick="removerArchivoSeleccionado()">
                        <i class="fas fa-times-circle"></i> Remover archivo
                    </button>
                    <input type="file" id="pvsFileInput" multiple accept=".ide,.tra,.per,.est,.edu,.txt" style="display:none" onchange="agregarArchivosPVS(this)">
                </div>

                <div class="pvs-tabla-archivos-container">
                    <table class="pvs-tabla-archivos" id="pvsTablaArchivos">
                        <thead>
                            <tr>
                                <th class="col-estructura">Estructura de Importación</th>
                                <th class="col-archivo">Archivo</th>
                            </tr>
                        </thead>
                        <tbody id="pvsTablaArchivosBody">
                            <!-- Se llena dinámicamente - vacío inicialmente -->
                        </tbody>
                    </table>
                </div>

                <div class="pvs-validador-footer">
                    <span class="pvs-total-archivos">Total Archivos: <strong id="pvsTotalArchivos">0</strong></span>
                </div>

                <div class="pvs-validador-actions">
                    <button class="pvs-btn-validar-main" onclick="validarArchivosPVS()">
                        <i class="fas fa-check-circle"></i> Validar
                    </button>
                </div>
            </div>

            <!-- ===== VISTA RESULTADOS VALIDACIÓN ===== -->
            <div class="pvs-resultados-fullscreen" id="pvsResultadosFullscreen" style="display:none;">
                <div class="pvs-validador-header">
                    <div class="pvs-ruc-display">
                       
                        <span>RUC:  <strong id="pvsRucResultados"></strong></span>
                    </div>
                    <h2 class="pvs-title-validador">PVS T-Registro</h2>
                </div>

                <div class="pvs-tabla-archivos-container">
                    <table class="pvs-tabla-resultados" id="pvsTablaResultados">
                        <thead>
                            <tr>
                                <th class="col-estructura">Estructura de Importación</th>
                                <th class="col-estado">Estado proceso</th>
                            </tr>
                        </thead>
                        <tbody id="pvsTablaResultadosBody">
                            <!-- Se llena dinámicamente -->
                        </tbody>
                    </table>
                </div>

                <div class="pvs-directorio-section">
                    <label>Directorio para la generacion de archivos ZIP:</label>
                    <div class="pvs-directorio-input">
                        <input type="text" id="pvsDirectorioZip" value="" readonly>
                        <button onclick="seleccionarDirectorio()">...</button>
                    </div>
                </div>

                <div class="pvs-validador-footer">
                    <span class="pvs-total-archivos">Total Archivos: <strong id="pvsTotalArchivosRes">0</strong></span>
                </div>

                <div class="pvs-resultados-actions">
                    <button class="pvs-btn-generar-main" id="btnGenerarZip" onclick="generarArchivoZIP()">
                        <i class="fas fa-file-archive"></i> Generar Archivos de Carga Masiva
                    </button>
                    <button class="pvs-btn-descargar-errores" onclick="descargarReporteErrores()">
                        <i class="fas fa-download"></i> Descarga total de reporte de errores
                    </button>
                </div>
            </div>

            <!-- Barra de estado -->
            <div class="pvs-status-bar">
                <span class="pvs-status-left">
                    <i class="fas fa-check-circle"></i> Acelerador detectado
                </span>
                <span class="pvs-status-right">
                    <span class="pvs-sunat-text">SUNAT</span>
                </span>
            </div>
        </div>
    </div>

    
   

    <!-- Diálogo Seleccionar Directorio - NUEVO ESTILO SUNAT -->
    <div class="pvs-dialog-overlay" id="pvsDialogDirectorioSeleccion" style="display:none;">
        <div class="pvs-dialog pvs-dialog-directorio">
            <div class="pvs-dialog-header">Explorar Carpeta</div>
            <div class="pvs-dialog-content-dir">
                <div class="pvs-directorio-tree">
                    <div class="pvs-tree-item">
                        <i class="fas fa-desktop"></i> Este equipo
                    </div>
                    <div class="pvs-tree-item pvs-tree-child">
                        <i class="fas fa-hdd"></i> Disco local (C:)
                    </div>
                    <div class="pvs-tree-item pvs-tree-child pvs-tree-level2">
                        <i class="fas fa-folder"></i> Users
                    </div>
                    <div class="pvs-tree-item pvs-tree-child pvs-tree-level3">
                        <i class="fas fa-folder"></i> PC
                    </div>
                    <div class="pvs-tree-item pvs-tree-child pvs-tree-level4 pvs-tree-selected">
                        <i class="fas fa-folder-open" style="color: #f1c40f;"></i> Downloads
                    </div>
                    <div class="pvs-tree-item pvs-tree-child pvs-tree-level5">
                        <i class="fas fa-folder" style="color: #f1c40f;"></i> T-REGISTRO
                    </div>
                </div>
                <div class="pvs-directorio-input-section">
                    <label>Carpeta seleccionada:</label>
                    <input type="text" id="pvsInputDirectorio" value="C:\Users\PC\Downloads\T-REGISTRO" class="pvs-input-dir">
                    <p class="pvs-dir-nota"><i class="fas fa-info-circle"></i> El archivo ZIP se descargará en la carpeta de Descargas de su navegador</p>
                </div>
            </div>
            <div class="pvs-dialog-buttons">
                <button onclick="confirmarDirectorio()" class="pvs-btn-aceptar"><i class="fas fa-check"></i> Aceptar</button>
                <button onclick="cancelarSeleccionDirectorio()" class="pvs-btn-cancelar"><i class="fas fa-times"></i> Cancelar</button>
            </div>
        </div>
    </div>

    <!-- Diálogo Seleccionar Directorio (legacy) -->
    <div class="pvs-dialog-overlay" id="pvsDialogDirectorio" style="display:none;">
        <div class="pvs-dialog">
            <div class="pvs-dialog-header">PVS T-Registro</div>
            <div class="pvs-dialog-content">
                <i class="fas fa-info-circle pvs-dialog-icon"></i>
                <p>Seleccione le directorio a crear los archivos (.ZIP)</p>
            </div>
            <div class="pvs-dialog-buttons">
                <button onclick="cerrarDialogDirectorio()">OK</button>
            </div>
        </div>
    </div>

    <!-- Diálogo Generando Archivos -->
    <div class="pvs-dialog-overlay" id="pvsDialogGenerando" style="display:none;">
        <div class="pvs-dialog pvs-dialog-progress">
            <div class="pvs-dialog-header-progress">Generando archivos de Carga Masiva</div>
            <div class="pvs-dialog-content-progress">
                <p class="pvs-tiempo">Tiempo transcurrido: <span id="pvsTiempoTranscurrido">00:00:00</span></p>
                <p class="pvs-actividad">Actividad Actual:</p>
                <p class="pvs-actividad-texto" id="pvsActividadTexto">Comprimiendo archivo.</p>
                <p class="pvs-espere">Espere un momento por favor...</p>
            </div>
        </div>
    </div>

    <!-- Diálogo Archivo Generado - ACTUALIZADO -->
    <div class="pvs-dialog-overlay" id="pvsDialogGenerado" style="display:none;">
        <div class="pvs-dialog pvs-dialog-progress">
            <div class="pvs-dialog-header-progress">Generando archivos de Carga Masiva</div>
            <div class="pvs-dialog-content-progress">
                <p class="pvs-tiempo">Tiempo transcurrido: <span id="pvsTiempoFinal">00:00:02</span></p>
                <p class="pvs-actividad">Actividad Actual:</p>
                <p class="pvs-actividad-exito"><i class="fas fa-check-circle"></i> Se generó correctamente el archivo de envío!</p>
                <p class="pvs-actividad-descarga"><i class="fas fa-download"></i> El archivo ZIP ha sido descargado a su carpeta de Descargas</p>
                <p class="pvs-actividad-nota" style="font-size: 11px; color: #666; margin-top: 10px;">
                    <i class="fas fa-info-circle"></i> Puede cargar este archivo en la opción SOL de Carga Masiva
                </p>
            </div>
            <div class="pvs-dialog-buttons">
                <button onclick="cerrarDialogGenerado()">Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Modal de Progreso -->
    <div class="modal-progreso" id="modalProgreso">
        <div class="modal-progreso-content">
            <h3>Cargando archivo...</h3>
            <div class="barra-progreso">
                <div class="barra-progreso-fill" id="barraProgresoFill"></div>
            </div>
            <p id="textoProgreso">0%</p>
        </div>
    </div>

 


    <!-- Footer -->
    <footer style="background: #0e2b6d; color: #fff; padding: 15px 30px; text-align: center; font-size: 12px;">
        <p style="margin-bottom: 8px; font-weight: 600;">Simulador SUNAT - Uso Académico Exclusivo. El alumno es
            responsable por el uso de la plataforma.</p>
        <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
            <a href="terminos.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Términos y Condiciones</a>
            <a href="privacidad.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Política de
                Privacidad</a>
        </div>
    </footer>

    <script src="js/carga-masiva.js?v=<?php echo time(); ?>"></script>
</body>


</html>