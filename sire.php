<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SUNAT - SIRE</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/sire.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <!-- Header SUNAT -->
    <header class="header">
        <div class="header-content">
            <div class="logo-sunat">
                <img src="img/sunat.png" alt="SUNAT" onerror="this.outerHTML='<span class=\'logo-text\'><i class=\'fas fa-landmark\'></i> SUNAT</span>'">
            </div>
            <div class="header-actions">
                <a href="#" class="header-link">
                    <i class="fas fa-envelope"></i>
                    Buzón Electrónico
                </a>
                <a href="#" class="header-link">
                    <i class="fas fa-star"></i>
                    Favoritos
                    <i class="fas fa-caret-down"></i>
                </a>
                <a href="#" class="header-link" onclick="window.print()">
                    <i class="fas fa-print"></i>
                    Imprimir
                </a>
            </div>
        </div>
    </header>

    <!-- Barra de usuario -->
    <div class="user-bar">
        <div class="user-bar-left">
            <span id="fechaHora"></span>
        </div>
        <div class="welcome-text">
            <span>Bienvenido, <strong id="nombreUsuario">USUARIO</strong></span>
        </div>
        <div class="user-bar-right">
            <span class="domicilio">Domicilio: <span id="estadoDomicilio">Habido</span></span>
            <button class="btn-salir" onclick="cerrarSesion()">Salir</button>
        </div>
    </div>

    <!-- Contenedor Principal -->
    <div class="main-container">
        <!-- Sidebar -->
        <aside class="sidebar">
            <div class="sidebar-header">
                <a href="menu-sol.php" class="home-link">
                    <i class="fas fa-home"></i>
                    Ir al inicio
                </a>
                <button class="sidebar-toggle" onclick="toggleSidebar()">
                    <i class="fas fa-chevron-left"></i>
                </button>
            </div>

            <div class="sidebar-title">
                SISTEMA INTEGRADO DE<br>
                REGISTROS ELECTRONICOS
            </div>

            <nav class="sidebar-menu">
                <div class="menu-section">
                    <div class="menu-item" onclick="toggleSubmenu(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Registros Electronicos</span>
                    </div>
                    <div class="submenu">
                        <div class="submenu-item" onclick="toggleSubmenu2(this)">
                            <i class="fas fa-caret-right"></i>
                            <span>Registro de Ventas e Ingresos Electronico</span>
                        </div>
                        <div class="submenu2">
                            <a href="#" class="submenu2-item" onclick="cambiarVista('ventas')">
                                Gestión de Ventas e Ingresos Electrónicos
                            </a>
                        </div>

                        <div class="submenu-item" onclick="toggleSubmenu2(this)">
                            <i class="fas fa-caret-right"></i>
                            <span>Registro de Compras Electronico</span>
                        </div>
                        <div class="submenu2">
                            <a href="#" class="submenu2-item" onclick="cambiarVista('compras')">
                                Gestion de Compras
                            </a>
                        </div>
                    </div>

                    <div class="menu-item active-menu" onclick="cambiarVista('generacion')">
                        <i class="fas fa-caret-right"></i>
                        <span>Generacion de Registros Electronicos</span>
                    </div>

                    <div class="menu-item">
                        <i class="fas fa-caret-right"></i>
                        <span>Modulo de reportes</span>
                    </div>

                    <div class="menu-item">
                        <i class="fas fa-caret-right"></i>
                        <span>Registros Electronicos</span>
                    </div>
                </div>
            </nav>
        </aside>

        <!-- Contenido Principal -->
        <main class="main-content">
            <!-- ========== VISTA: GENERACION DE REGISTROS ========== -->
            <div class="vista-content active" id="vista-generacion">
                <div class="section-header">
                    <h1>Generación de Registros Electrónicos</h1>
                </div>

                <!-- Selector de Período -->
                <div class="periodo-selector">
                    <label>Período:</label>
                    <select id="periodoAnio">
                        <option value="2025" selected>2025</option>
                        <option value="2024" >2024</option>
                        <option value="2023">2023</option>
                    </select>
                    <select id="periodoMes">
                        <option value="01">Enero</option>
                        <option value="02">Febrero</option>
                        <option value="03">Marzo</option>
                        <option value="04">Abril</option>
                        <option value="05">Mayo</option>
                        <option value="06">Junio</option>
                        <option value="07">Julio</option>
                        <option value="08">Agosto</option>
                        <option value="09">Septiembre</option>
                        <option value="10">Octubre</option>
                        <option value="11">Noviembre</option>
                        <option value="12" selected>Diciembre</option>
                    </select>
                    <button class="btn-aceptar" onclick="cargarPeriodo()">Aceptar</button>
                </div>

                <!-- Tabla de Registros -->
                <div class="generacion-tables">
                    <div class="table-container">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>REGISTRO</th>
                                    <th>PERIODO</th>
                                    <th>INDICADOR DE CONTENIDO</th>
                                    <th>DETALLE DEL PRELIMINAR</th>
                                    <th>ELIMINACIÓN DEL PRELIMINAR</th>
                                    <th>ESTADO DE ACTUALIZACIÓN</th>
                                    <th>ESTADO DE GENERACIÓN</th>
                                    <th>SELECCIONAR</th>
                                </tr>
                            </thead>
                            <tbody id="tablaRegistros">
                                <tr>
                                    <td>Registro de Compras (RCE)</td>
                                    <td id="periodoGeneracionRCE">2024-12</td>
                                    <td id="indicadorCompras">Sin Información</td>
                                    <td id="detallePreliminarCompras"><span style="color:#999">-</span></td>
                                    <td><i class="fas fa-ban" style="color:#666"></i></td>
                                    <td id="estadoActCompras">Pendiente</td>
                                    <td id="estadoCompras" class="estado-no-generado">No Generado</td>
                                    <td><input type="checkbox" id="checkCompras" disabled></td>
                                </tr>
                                <tr>
                                    <td>Registro de Ventas e Ingresos (RVIE)</td>
                                    <td id="periodoGeneracionRVIE">2024-12</td>
                                    <td id="indicadorVentas">Sin Información</td>
                                    <td id="detallePreliminarVentas"><span style="color:#999">-</span></td>
                                    <td><i class="fas fa-ban" style="color:#666"></i></td>
                                    <td id="estadoActVentas">Pendiente</td>
                                    <td id="estadoVentas" class="estado-no-generado">No Generado</td>
                                    <td><input type="checkbox" id="checkVentas" disabled></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Tabla de Propuesta de Casillas -->
                    <div class="table-container" style="margin-top: 30px;">
                        <h3 style="margin-bottom:15px; color:#333;">Propuesta de Casillas</h3>
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>PROPUESTA DE CASILLAS</th>
                                    <th>PERIODO</th>
                                    <th>INDICADOR DE CONTENIDO</th>
                                    <th>DETALLE</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Casilla FV621</td>
                                    <td id="periodoCasilla">2024-12</td>
                                    <td id="indicadorCasillas">Sin Información</td>
                                    <td><a href="#" class="link-ver" onclick="verCasillas621()"><i class="fas fa-eye"></i> Ver Casillas</a></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Botones de acción -->
                    <div class="generacion-buttons">
                        <button class="btn-generacion rvie" onclick="cambiarVista('ventas')">
                            <i class="fas fa-file-invoice"></i> Ir al RVIE
                        </button>
                        <button class="btn-generacion rce" onclick="cambiarVista('compras')">
                            <i class="fas fa-shopping-cart"></i> Ir al RCE
                        </button>
                        <button class="btn-generacion generar" id="btnGenerarRegistro" onclick="generarRegistro()">
                            <i class="fas fa-check-circle"></i> Generar Registro
                        </button>
                    </div>
                </div>
            </div>

            <!-- ========== VISTA: REGISTRO DE VENTAS ========== -->
            <div class="vista-content" id="vista-ventas">
                <div class="section-header">
                    <h1>Registro de Ventas e Ingresos Electrónicos</h1>
                </div>

                <!-- Selector de Período estilo SUNAT -->
                <div class="periodo-selector-sunat">
                    <label>Período:</label>
                    <div class="periodo-input-group">
                        <select id="periodoAnioVentas" class="periodo-anio-select" onchange="actualizarMesesVentas()">
                            <option value="2025" selected>2025-Presentado</option>
                            <option value="2024">2024-Presentado</option>
                            <option value="2023">2023-Presentado</option>
                        </select>
                        <button class="btn-limpiar-periodo" onclick="limpiarPeriodoVentas()" title="Limpiar">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="periodo-mes-dropdown">
                        <select id="periodoMesVentas" class="periodo-mes-select">
                            <option value="">Seleccionar</option>
                            <option value="12" data-estado="no-presentado">DIC-No Presentado</option>
                            <option value="11" data-estado="no-presentado">NOV-No Presentado</option>
                            <option value="10" data-estado="presentado">OCT-Presentado</option>
                            <option value="09" data-estado="presentado">SEP-Presentado</option>
                            <option value="08" data-estado="presentado">AGO-Presentado</option>
                            <option value="07" data-estado="presentado">JUL-Presentado</option>
                            <option value="06" data-estado="presentado">JUN-Presentado</option>
                            <option value="05" data-estado="presentado">MAY-Presentado</option>
                            <option value="04" data-estado="presentado">ABR-Presentado</option>
                            <option value="03" data-estado="presentado">MAR-Presentado</option>
                            <option value="02" data-estado="presentado">FEB-Presentado</option>
                            <option value="01" data-estado="presentado">ENE-Presentado</option>
                        </select>
                    </div>
                    <button class="btn-aceptar" onclick="cargarPeriodoVentasConLoading()">Aceptar</button>
                    <div class="tipo-contabilidad-inline">
                        Tipo de Contabilidad: <strong>Moneda Nacional (SOL)</strong>
                    </div>
                </div>

                <!-- Tabs Principales (Generación / Información) -->
                <div class="tabs-principales">
                    <button class="tab-principal active" onclick="cambiarTabPrincipal(this, 'generacion')">Generación de Registro</button>
                    <button class="tab-principal" onclick="cambiarTabPrincipal(this, 'informacion')">Información de Gestión</button>
                </div>

                <!-- Loading Spinner -->
                <div class="loading-overlay" id="loadingOverlay" style="display: none;">
                    <div class="loading-spinner">
                        <div class="spinner"></div>
                        <p>Cargando información...</p>
                    </div>
                </div>

                <!-- Contenedor Principal de Contenido (inicialmente oculto) -->
                <div id="contenidoVentas" class="contenido-periodo" style="display: none;">

                <!-- Tabs -->
                <div class="tabs-container">
                    <div class="subtabs-nav">
                        <button class="subtab-btn active" onclick="cambiarSubtabVentas(this, 'resumen')">Resumen de CP</button>
                        <button class="subtab-btn" onclick="cambiarSubtabVentas(this, 'propuesta')">Propuesta del RVIE</button>
                        <button class="subtab-btn" onclick="cambiarSubtabVentas(this, 'preliminar')">Preliminar del RVIE</button>
                        <button class="subtab-btn" onclick="cambiarSubtabVentas(this, 'inconsistencias')">Inconsistencias</button>
                        <button class="subtab-btn" onclick="cambiarSubtabVentas(this, 'generacion-rvie')">Generación del RVIE</button>
                        <button class="subtab-btn" onclick="cambiarSubtabVentas(this, 'ajustes')">Gestión de Ajustes Posteriores</button>
                    </div>
                </div>

                <!-- ===== TAB: RESUMEN CP VENTAS ===== -->
                <div class="tab-content active" id="content-resumen-ventas">
                    <div class="resumen-header">
                        <h2>Resumen de CP - Ventas</h2>
                    </div>

                    <div class="resumen-subtabs">
                        <button class="resumen-tab active" onclick="cambiarResumenSubtab(this, 'propuesta')">Resumen Propuesta RVIE</button>
                        <button class="resumen-tab" onclick="cambiarResumenSubtab(this, 'noIncluidos')">Resumen CP No Incluidos</button>
                        <button class="resumen-tab" onclick="cambiarResumenSubtab(this, 'preliminar')">Resumen Preliminar RVIE</button>
                        <button class="resumen-tab" onclick="cambiarResumenSubtab(this, 'generado')">Resumen RVIE Generado</button>
                    </div>

                    <div class="table-controls">
                        <div class="mostrar-control">
                            <span>Mostrar:</span>
                            <select id="registrosPorPaginaResumen">
                                <option>20</option>
                                <option>50</option>
                                <option>100</option>
                            </select>
                            <span>registros</span>
                        </div>
                        <button class="btn-exportar">
                            <i class="fas fa-download"></i> Exportar
                            <i class="fas fa-caret-down"></i>
                        </button>
                    </div>

                    <!-- Contenedor de tabla con scroll horizontal -->
                    <div class="table-scroll-container">
                        <table class="data-table resumen-table-completa">
                            <thead>
                                <tr>
                                    <th class="th-sticky">Tipo de Documento</th>
                                    <th>Total Documentos</th>
                                    <th>Valor Facturado de la Exportación</th>
                                    <th>Base Imponible de la Operación Gravada</th>
                                    <th>Descuento de la Base Imponible</th>
                                    <th>Monto Total del IGV y/o IPM</th>
                                    <th>Descuento del IGV y/o IPM</th>
                                    <th>Importe Total de la Operación Exonerada</th>
                                    <th>Importe total de la Operación Inafecta</th>
                                    <th>Importe Total del ISC</th>
                                    <th>Base imponible de la operación gravada con el Impuesto a las Ventas del Arroz Pilado</th>
                                    <th>Impuesto a las Ventas del Arroz Pilado</th>
                                    <th>Importe Total del ICBP</th>
                                    <th>Otros conceptos, tributos y cargos que no forman parte de la base imponible</th>
                                    <th>Importe Total del CP</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyResumenVentas">
                                <!-- Se llena dinámicamente -->
                            </tbody>
                        </table>
                    </div>

                    <div class="pagination">
                        <span>Mostrando del 1 al <span id="cantidadMostradaVentas">2</span> de un total <span id="totalRegistrosResumenVentas">2</span> registros</span>
                        <div class="pagination-controls">
                            <button class="page-btn" disabled><i class="fas fa-chevron-left"></i> Anterior</button>
                            <span class="page-number">1</span>
                            <button class="page-btn">Siguiente <i class="fas fa-chevron-right"></i></button>
                        </div>
                    </div>

                    <!-- Sección de Gráficos de Inconsistencias -->
                    <div class="graficos-inconsistencias">
                        <div class="grafico-container">
                            <h3 class="grafico-titulo">CP con Inconsistencias (Cantidad de CP)</h3>
                            <div class="grafico-donut-wrapper">
                                <div class="donut-chart" id="donutCantidadCP">
                                    <svg viewBox="0 0 100 100" class="donut-svg">
                                        <circle class="donut-ring" cx="50" cy="50" r="40"></circle>
                                        <!-- Segmentos se generan dinámicamente -->
                                    </svg>
                                    <div class="donut-center">
                                        <span class="donut-value" id="valorCantidadCP">-</span>
                                    </div>
                                </div>
                                <div class="donut-percentage" id="porcentajeCantidadCP">-</div>
                            </div>
                            <div class="grafico-leyenda">
                                <div class="leyenda-item">
                                    <span class="leyenda-color rojo"></span>
                                    <span>Relacionadas al Fiscal</span>
                                </div>
                                <div class="leyenda-item">
                                    <span class="leyenda-color amarillo"></span>
                                    <span>No relacionadas al Fiscal</span>
                                </div>
                                <div class="leyenda-item">
                                    <span class="leyenda-color verde"></span>
                                    <span>Sin Inconsistencias</span>
                                </div>
                            </div>
                        </div>

                        <div class="grafico-container">
                            <h3 class="grafico-titulo">CP con Inconsistencias (Monto de CP)</h3>
                            <div class="grafico-donut-wrapper">
                                <div class="donut-chart" id="donutMontoCP">
                                    <svg viewBox="0 0 100 100" class="donut-svg">
                                        <circle class="donut-ring" cx="50" cy="50" r="40"></circle>
                                        <!-- Segmentos se generan dinámicamente -->
                                    </svg>
                                    <div class="donut-center">
                                        <span class="donut-value" id="valorMontoCP">-</span>
                                    </div>
                                </div>
                                <div class="donut-percentage" id="porcentajeMontoCP">-</div>
                            </div>
                            <div class="grafico-leyenda">
                                <div class="leyenda-item">
                                    <span class="leyenda-color rojo"></span>
                                    <span>Relacionadas al Fiscal</span>
                                </div>
                                <div class="leyenda-item">
                                    <span class="leyenda-color amarillo"></span>
                                    <span>No relacionadas al Fiscal</span>
                                </div>
                                <div class="leyenda-item">
                                    <span class="leyenda-color verde"></span>
                                    <span>Sin Inconsistencias</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ===== TAB: PROPUESTA RVIE (CON FILTROS Y TABLA COMO SUNAT) ===== -->
                <div class="tab-content" id="content-propuesta-ventas">
                    <!-- Tabs Incluidos / No Incluidos -->
                    <div class="tabs-incluidos">
                        <button class="tab-incluido active" onclick="cambiarTabIncluidos(this, 'incluidos')">Incluidos</button>
                        <button class="tab-incluido" onclick="cambiarTabIncluidos(this, 'noIncluidos')">No Incluidos</button>
                    </div>

                    <div class="propuesta-header-sunat">
                        <h2>Propuesta de RVIE</h2>
                    </div>
                    
                    <!-- Filtros de búsqueda estilo SUNAT - Estructura exacta -->
                    <div class="filtros-busqueda-sunat">
                        <div class="filtros-titulo">Buscar por</div>
                        <!-- Primera fila: Montos y Fecha del documento -->
                        <div class="filtros-row">
                            <div class="filtro-col">
                                <label>Montos</label>
                                <div class="filtro-doble">
                                    <input type="text" placeholder="Desde" class="input-filtro">
                                    <input type="text" placeholder="Hasta" class="input-filtro">
                                </div>
                            </div>
                            <div class="filtro-col fecha-col">
                                <label>Fecha del documento</label>
                                <div class="filtro-doble">
                                    <div class="input-fecha">
                                        <input type="text" placeholder="Desde" class="input-filtro">
                                        <i class="fas fa-calendar-alt"></i>
                                    </div>
                                    <div class="input-fecha">
                                        <input type="text" placeholder="Hasta" class="input-filtro">
                                        <i class="fas fa-calendar-alt"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Segunda fila: RUC, CAR SUNAT, Tipo documento, Inconsistencias -->
                        <div class="filtros-row">
                            <div class="filtro-col">
                                <label>RUC del adquiriente</label>
                                <input type="text" class="input-filtro">
                            </div>
                            <div class="filtro-col">
                                <label>CAR SUNAT (0/27)</label>
                                <input type="text" class="input-filtro">
                            </div>
                            <div class="filtro-col">
                                <label>Tipo de documento</label>
                                <select class="input-filtro">
                                    <option value="">Seleccionar</option>
                                    <option value="01">01 - Factura</option>
                                    <option value="03">03 - Boleta de Venta</option>
                                    <option value="07">07 - Nota de Crédito</option>
                                    <option value="08">08 - Nota de Débito</option>
                                </select>
                            </div>
                            <div class="filtro-col">
                                <label>Inconsistencias</label>
                                <select class="input-filtro">
                                    <option value="">Seleccionar</option>
                                    <option value="si">Con Inconsistencias</option>
                                    <option value="no">Sin Inconsistencias</option>
                                </select>
                            </div>
                        </div>
                        <div class="filtros-botones-center">
                            <button class="btn-buscar-sunat">
                                <i class="fas fa-search"></i> Buscar
                            </button>
                            <button class="btn-limpiar-sunat">
                                <i class="fas fa-sync-alt"></i> Limpiar
                            </button>
                        </div>
                    </div>

                    <!-- Controles de tabla -->
                    <div class="table-controls-sunat">
                        <div class="mostrar-control">
                            <span>Mostrar:</span>
                            <select id="registrosPorPaginaVentas">
                                <option>20</option>
                                <option>50</option>
                                <option>100</option>
                            </select>
                            <span>registros</span>
                        </div>
                        <div class="dropdown-exportar">
                            <button class="btn-exportar-sunat" onclick="toggleDropdownExportar('dropdownPropuesta')">
                                <i class="fas fa-download"></i> Exportar <i class="fas fa-caret-down"></i>
                            </button>
                            <div class="dropdown-exportar-menu" id="dropdownPropuesta">
                                <div class="dropdown-exportar-item" onclick="exportarPropuesta('txt')">
                                    <i class="fas fa-file-alt"></i> Exportar TXT
                                </div>
                                <div class="dropdown-exportar-item" onclick="exportarPropuesta('csv')">
                                    <i class="fas fa-file-csv"></i> Exportar CSV
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Tabla de datos del CP - COMPLETA con scroll horizontal -->
                    <div class="tabla-scroll-container">
                        <table class="data-table propuesta-table-full" id="tablaPropuestaRVIE">
                            <thead>
                                <tr class="header-grupos">
                                    <th class="grupo-header vacio" colspan="2"></th>
                                    <th colspan="8" class="grupo-header">Datos del CP</th>
                                    <th colspan="3" class="grupo-header">Datos del Adquiriente</th>
                                    <th colspan="14" class="grupo-header vacio"></th>
                                    <th colspan="4" class="grupo-header vacio"></th>
                                    <th colspan="4" class="grupo-header vacio"></th>
                                    <th colspan="8" class="grupo-header vacio"></th>
                                </tr>
                                <tr>
                                    <th class="col-check"><input type="checkbox" id="checkAllPropuesta" onclick="toggleAllCheckboxesPropuesta(this)"></th>
                                    <th class="col-inc">Inc.</th>
                                    <th class="col-desper">Des. Per.</th>
                                    <th>Fecha de emisión</th>
                                    <th>Fecha Vcto/Pago</th>
                                    <th>Tipo CP/Doc.</th>
                                    <th>Serie del CDP</th>
                                    <th>Nro CP o Doc. Nro Inicial (Rango)</th>
                                    <th>Nro Final (Rango)</th>
                                    <th>Tipo Doc Identidad</th>
                                    <th>Nro Doc Identidad</th>
                                    <th>Apellidos Nombres/ Razón Social</th>
                                    <th>Valor Facturado Exportación</th>
                                    <th>BI Gravada</th>
                                    <th>Dscto BI</th>
                                    <th>IGV / IPM</th>
                                    <th>Dscto IGV / IPM</th>
                                    <th>Mto Exonerado</th>
                                    <th>Mto Inafecto</th>
                                    <th>ISC</th>
                                    <th>BI Grav IVAP</th>
                                    <th>IVAP</th>
                                    <th>ICBPER</th>
                                    <th>Otros Tributos</th>
                                    <th>Total CP</th>
                                    <th>Moneda</th>
                                    <th>Tipo Cambio</th>
                                    <th>Comp.</th>
                                    <th>Fecha Emisión Doc Modificado</th>
                                    <th>Tipo CP Modificado</th>
                                    <th>Serie CP Modificado</th>
                                    <th>Nro CP Modificado</th>
                                    <th>ID Proyecto Operadores Atribución</th>
                                    <th>Tipo de Nota</th>
                                    <th>Est. Comp</th>
                                    <th>Desc. Comp</th>
                                    <th>Valor FOB Embarcado</th>
                                    <th>Valor OP Gratuitas</th>
                                    <th>Tipo Operación</th>
                                    <th>DAM / CP</th>
                                    <th>CLU</th>
                                    <th>CAR SUNAT</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyPropuestaVentas">
                                <!-- Se llena dinámicamente -->
                            </tbody>
                            <tfoot>
                                <tr class="fila-totales">
                                    <td colspan="12"><strong>TOTALES</strong></td>
                                    <td class="text-right" id="totalExportacion">0.00</td>
                                    <td class="text-right" id="totalBIGravada">0.00</td>
                                    <td class="text-right" id="totalDsctoBi">0.00</td>
                                    <td class="text-right" id="totalIGV">0.00</td>
                                    <td class="text-right" id="totalDsctoIGV">0.00</td>
                                    <td class="text-right" id="totalExonerado">0.00</td>
                                    <td class="text-right" id="totalInafecto">0.00</td>
                                    <td class="text-right" id="totalISC">0.00</td>
                                    <td class="text-right" id="totalBIIVAP">0.00</td>
                                    <td class="text-right" id="totalIVAP">0.00</td>
                                    <td class="text-right" id="totalICBPER">0.00</td>
                                    <td class="text-right" id="totalOtrosTrib">0.00</td>
                                    <td class="text-right" id="totalCP"><strong>0.00</strong></td>
                                    <td colspan="4"></td>
                                    <td colspan="4"></td>
                                    <td colspan="2"></td>
                                    <td class="text-right" id="totalFOB">0.00</td>
                                    <td class="text-right" id="totalOPGrat">0.00</td>
                                    <td colspan="4"></td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div class="pagination">
                        <span>Mostrando del 1 al 20 de un total de <span id="totalRegistrosVentas">0</span> registros</span>
                        <div class="pagination-controls">
                            <button class="page-btn" disabled><i class="fas fa-chevron-left"></i> Anterior</button>
                            <span class="page-number">1</span>
                            <button class="page-btn">Siguiente <i class="fas fa-chevron-right"></i></button>
                        </div>
                    </div>

                    <!-- Botones de acción - Una fila con colores exactos SUNAT -->
                    <div class="botones-accion-sunat">
                        <div class="botones-flex-row">
                        <button class="btn-sunat-accion azul" onclick="abrirModalAgregarCP()">
                            <i class="fas fa-plus"></i> Agregar
                        </button>
                        <button class="btn-sunat-accion azul deshabilitado" id="btnEditarCP">
                            <i class="fas fa-edit"></i> Editar
                        </button>
                        <button class="btn-sunat-accion azul deshabilitado" id="btnEliminarCP">
                            <i class="fas fa-trash"></i> Eliminar
                        </button>
                        </div>

                        <div class="botones-flex-row">
                        <button class="btn-sunat-accion azul deshabilitado">
                            <i class="fas fa-check-double"></i> Comparar<br>documentos
                        </button>
                        <button class="btn-sunat-accion azul" onclick="abrirModalImportarVentas()">
                            <i class="fas fa-upload"></i> Importación<br>de CP
                        </button>
                        <button class="btn-sunat-accion azul">
                            <i class="fas fa-cloud-upload-alt"></i> Carga masiva de<br>complemento
                        </button>
                        <button class="btn-sunat-accion azul">
                            <i class="fas fa-sync-alt"></i> Actualizar CP
                        </button>
                        <button class="btn-sunat-accion verde-claro" onclick="aceptarPropuestaVentas()">
                            <i class="fas fa-check"></i> Aceptar<br>Propuesta
                        </button>
                        <button class="btn-sunat-accion rojo-claro" onclick="abrirModalReemplazarPropuestaVentas()">
                            <i class="fas fa-times"></i> Reemplazar<br>Propuesta
                        </button>
                        </div>
                    </div>
                </div>

                <!-- ===== TAB: PRELIMINAR RVIE ===== -->
                <div class="tab-content" id="content-preliminar-ventas">
                    <div class="resumen-header">
                        <h2>Preliminar del RVIE</h2>
                    </div>

                    <!-- Mensaje informativo cuando no hay datos -->
                    <div id="mensajeSinDatosPreliminar" class="info-box-preliminar">
                        <i class="fas fa-info-circle"></i>
                        <span>No hay datos en el preliminar. Puede <strong>Aceptar la Propuesta</strong> o <strong>Reemplazar la Propuesta</strong> para cargar los comprobantes.</span>
                    </div>

                    <!-- Controles de tabla -->
                    <div class="table-controls-sunat" id="controlesPreliminarVentas" style="display:none;">
                        <div class="mostrar-control">
                            <span>Mostrar:</span>
                            <select id="registrosPorPaginaPreliminarVentas">
                                <option>20</option>
                                <option>50</option>
                                <option>100</option>
                            </select>
                            <span>registros</span>
                        </div>
                        <div class="dropdown-exportar">
                            <button class="btn-exportar-sunat" onclick="toggleDropdownExportar('dropdownPreliminarVentasTop')">
                                <i class="fas fa-download"></i> Exportar <i class="fas fa-caret-down"></i>
                            </button>
                            <div class="dropdown-exportar-menu" id="dropdownPreliminarVentasTop">
                                <div class="dropdown-exportar-item" onclick="exportarPreliminarVentas('txt')">
                                    <i class="fas fa-file-alt"></i> Exportar TXT
                                </div>
                                <div class="dropdown-exportar-item" onclick="exportarPreliminarVentas('csv')">
                                    <i class="fas fa-file-csv"></i> Exportar CSV
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Tabla de datos del Preliminar - COMPLETA con scroll horizontal (igual que Propuesta) -->
                    <div class="tabla-scroll-container" id="tablaPreliminarContainer" style="display:none;">
                        <table class="data-table propuesta-table-full" id="tablaPreliminarRVIE">
                            <thead>
                                <tr class="header-grupos">
                                    <th class="grupo-header vacio" colspan="2"></th>
                                    <th colspan="8" class="grupo-header">Datos del CP</th>
                                    <th colspan="3" class="grupo-header">Datos del Adquiriente</th>
                                    <th colspan="14" class="grupo-header vacio"></th>
                                    <th colspan="4" class="grupo-header vacio"></th>
                                    <th colspan="4" class="grupo-header vacio"></th>
                                    <th colspan="8" class="grupo-header vacio"></th>
                                </tr>
                                <tr>
                                    <th class="col-check"><input type="checkbox" id="checkAllPreliminarVentas" onclick="toggleAllCheckboxesPreliminar(this)"></th>
                                    <th class="col-inc">Inc.</th>
                                    <th class="col-desper">Des. Per.</th>
                                    <th>Fecha de emisión</th>
                                    <th>Fecha Vcto/Pago</th>
                                    <th>Tipo CP/Doc.</th>
                                    <th>Serie del CDP</th>
                                    <th>Nro CP o Doc. Nro Inicial (Rango)</th>
                                    <th>Nro Final (Rango)</th>
                                    <th>Tipo Doc Identidad</th>
                                    <th>Nro Doc Identidad</th>
                                    <th>Apellidos Nombres/ Razón Social</th>
                                    <th>Valor Facturado Exportación</th>
                                    <th>BI Gravada</th>
                                    <th>Dscto BI</th>
                                    <th>IGV / IPM</th>
                                    <th>Dscto IGV / IPM</th>
                                    <th>Mto Exonerado</th>
                                    <th>Mto Inafecto</th>
                                    <th>ISC</th>
                                    <th>BI Grav IVAP</th>
                                    <th>IVAP</th>
                                    <th>ICBPER</th>
                                    <th>Otros Tributos</th>
                                    <th>Total CP</th>
                                    <th>Moneda</th>
                                    <th>Tipo Cambio</th>
                                    <th>Comp.</th>
                                    <th>Fecha Emisión Doc Modificado</th>
                                    <th>Tipo CP Modificado</th>
                                    <th>Serie CP Modificado</th>
                                    <th>Nro CP Modificado</th>
                                    <th>ID Proyecto Operadores Atribución</th>
                                    <th>Tipo de Nota</th>
                                    <th>Est. Comp</th>
                                    <th>Desc. Comp</th>
                                    <th>Valor FOB Embarcado</th>
                                    <th>Valor OP Gratuitas</th>
                                    <th>Tipo Operación</th>
                                    <th>DAM / CP</th>
                                    <th>CLU</th>
                                    <th>CAR SUNAT</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyPreliminarVentas">
                                <!-- Se llena dinámicamente desde Aceptar o Reemplazar Propuesta -->
                            </tbody>
                            <tfoot>
                                <tr class="fila-totales">
                                    <td colspan="12"><strong>TOTALES</strong></td>
                                    <td class="text-right" id="totalPrelimExportacion">0.00</td>
                                    <td class="text-right" id="totalPrelimBIGravada">0.00</td>
                                    <td class="text-right" id="totalPrelimDsctoBi">0.00</td>
                                    <td class="text-right" id="totalPrelimIGV">0.00</td>
                                    <td class="text-right" id="totalPrelimDsctoIGV">0.00</td>
                                    <td class="text-right" id="totalPrelimExonerado">0.00</td>
                                    <td class="text-right" id="totalPrelimInafecto">0.00</td>
                                    <td class="text-right" id="totalPrelimISC">0.00</td>
                                    <td class="text-right" id="totalPrelimBIIVAP">0.00</td>
                                    <td class="text-right" id="totalPrelimIVAP">0.00</td>
                                    <td class="text-right" id="totalPrelimICBPER">0.00</td>
                                    <td class="text-right" id="totalPrelimOtrosTrib">0.00</td>
                                    <td class="text-right" id="totalPrelimCP"><strong>0.00</strong></td>
                                    <td colspan="4"></td>
                                    <td colspan="4"></td>
                                    <td colspan="2"></td>
                                    <td class="text-right" id="totalPrelimFOB">0.00</td>
                                    <td class="text-right" id="totalPrelimOPGrat">0.00</td>
                                    <td colspan="4"></td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div class="pagination" id="paginacionPreliminarVentas" style="display:none;">
                        <span>Mostrando del 1 al <span id="cantidadPreliminarVentas">0</span> de un total <span id="totalPreliminarVentas">0</span> registros</span>
                        <div class="pagination-controls">
                            <button class="page-btn" disabled><i class="fas fa-chevron-left"></i> Anterior</button>
                            <span class="page-number">1</span>
                            <button class="page-btn">Siguiente <i class="fas fa-chevron-right"></i></button>
                        </div>
                    </div>

                    <!-- Sección Complementar -->
                    <div class="seccion-complementar" id="seccionComplementarVentas" style="display:none;">
                        <h4>Complementar</h4>
                        <div class="botones-complementar">
                            <button class="btn-sunat azul" onclick="abrirModalAgregarPreliminar()">
                                <i class="fas fa-plus-circle"></i> Agregar
                            </button>
                            <button class="btn-sunat azul" id="btnEditarPreliminar" disabled>
                                <i class="fas fa-edit"></i> Editar
                            </button>
                            <button class="btn-sunat azul" id="btnEliminarPreliminar" onclick="eliminarSeleccionadosPreliminar()">
                                <i class="fas fa-trash-alt"></i> Eliminar
                            </button>
                            <button class="btn-sunat azul" onclick="abrirModalImportarVentas()">
                                <i class="fas fa-upload"></i> Importar
                            </button>
                        </div>
                        <div class="boton-exportar-derecha">
                            <div class="dropdown-exportar">
                                <button class="btn-sunat azul dropdown" onclick="toggleDropdownExportar('dropdownPreliminarVentas')">
                                    <i class="fas fa-download"></i> Exportar <i class="fas fa-caret-down"></i>
                                </button>
                                <div class="dropdown-exportar-menu" id="dropdownPreliminarVentas">
                                    <div class="dropdown-exportar-item" onclick="exportarPreliminarVentas('txt')">
                                        <i class="fas fa-file-alt"></i> Exportar TXT
                                    </div>
                                    <div class="dropdown-exportar-item" onclick="exportarPreliminarVentas('csv')">
                                        <i class="fas fa-file-csv"></i> Exportar CSV
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Sección Eliminar o Registrar Preliminar -->
                    <div class="seccion-registrar-preliminar" id="seccionRegistrarVentas" style="display:none;">
                        <h4>Eliminar o Registrar Preliminar</h4>
                        <div class="botones-registrar">
                            <button class="btn-sunat verde" onclick="registrarPreliminarVentas()">
                                <i class="fas fa-check"></i> Registrar
                            </button>
                            <button class="btn-sunat rojo" onclick="eliminarTodoPreliminarVentas()">
                                <i class="fas fa-times"></i> Eliminar Todo
                            </button>
                        </div>
                    </div>
                </div>

                <!-- ===== TAB: INCONSISTENCIAS ===== -->
                <div class="tab-content" id="content-inconsistencias-ventas">
                    <div class="resumen-header">
                        <h2>Inconsistencias</h2>
                    </div>
                    <div class="empty-state success">
                        <i class="fas fa-check-circle"></i>
                        <p>No se encontraron inconsistencias en los comprobantes</p>
                    </div>
                </div>

                <!-- ===== TAB: GENERACION RVIE ===== -->
                <div class="tab-content" id="content-generacion-rvie-ventas">
                    <div class="resumen-header">
                        <h2>Generación del RVIE</h2>
                    </div>
                    <div class="empty-state">
                        <i class="fas fa-file-alt"></i>
                        <p>Primero debe aceptar la propuesta para generar el RVIE</p>
                        <button class="btn-generacion rvie" onclick="cambiarSubtabVentas(document.querySelector('.subtab-btn'), 'propuesta')">
                            <i class="fas fa-arrow-left"></i> Ir a Propuesta
                        </button>
                    </div>
                </div>

                <!-- ===== TAB: AJUSTES ===== -->
                <div class="tab-content" id="content-ajustes-ventas">
                    <div class="resumen-header">
                        <h2>Gestión de Ajustes</h2>
                    </div>
                    <div class="empty-state">
                        <i class="fas fa-sliders-h"></i>
                        <p>No hay ajustes pendientes para este período</p>
                    </div>
                </div>
                </div> <!-- Cierre de contenidoVentas -->

                <!-- ========== CONTENIDO: INFORMACIÓN DE GESTIÓN VENTAS ========== -->
                <div id="contenidoInfoGestionVentas" class="contenido-info-gestion" style="display: none;">
                    <!-- Tabs secundarios de Información de Gestión -->
                    <div class="tabs-info-gestion">
                        <button class="tab-info-gestion active" onclick="cambiarTabInfoGestion(this, 'consultas', 'ventas')">Consultas y Descargas</button>
                        <button class="tab-info-gestion" onclick="cambiarTabInfoGestion(this, 'estadistica', 'ventas')">Información Estadística</button>
                        <button class="tab-info-gestion" onclick="cambiarTabInfoGestion(this, 'cumplimiento', 'ventas')">Reporte de Cumplimiento</button>
                        <button class="tab-info-gestion" onclick="cambiarTabInfoGestion(this, 'ddjj', 'ventas')">Ventas e Ingresos Para la DDJJ</button>
                    </div>

                    <!-- Contenido: Consultas y Descargas RVIE -->
                    <div class="content-info-gestion active" id="content-consultas-ventas">
                        <div class="header-consultas">
                            <h2>Consultas y Descargas - RVIE</h2>
                        </div>
                        
                        <div class="acordeon-consultas">
                            <!-- Constancias de Recepción -->
                            <div class="acordeon-item">
                                <div class="acordeon-header" onclick="toggleAcordeon(this)">
                                    <i class="fas fa-caret-right"></i>
                                    <span>Constancias de Recepción</span>
                                </div>
                                <div class="acordeon-content" id="acordeon-constancias-ventas">
                                    <div class="filtros-constancias">
                                        <div class="filtro-group">
                                            <label>Período Inicio:</label>
                                            <input type="month" id="filtroConstanciaInicioVentas" value="2025-01">
                                        </div>
                                        <div class="filtro-group">
                                            <label>Período Fin:</label>
                                            <input type="month" id="filtroConstanciaFinVentas" value="2025-12">
                                        </div>
                                        <button class="btn-sunat azul" onclick="buscarConstanciasVentas()">
                                            <i class="fas fa-search"></i> Buscar
                                        </button>
                                        <button class="btn-sunat gris" onclick="limpiarFiltrosConstanciasVentas()">
                                            <i class="fas fa-redo"></i> Limpiar
                                        </button>
                                    </div>
                                    
                                    <div class="tabla-constancias-container">
                                        <div class="controles-tabla">
                                            <span>mostrar: <select id="registrosPorPaginaConstVentas"><option>20</option></select> registros</span>
                                            <button class="btn-sunat azul" onclick="descargarConstanciasSeleccionadasVentas()">
                                                <i class="fas fa-download"></i> Descargar
                                            </button>
                                        </div>
                                        <table class="data-table tabla-constancias">
                                            <thead>
                                                <tr>
                                                    <th>Periodo</th>
                                                    <th>Correlativo</th>
                                                    <th>RUC</th>
                                                    <th>Nombre o Razón Social</th>
                                                    <th>Nombre de Registro</th>
                                                    <th>Constancia</th>
                                                    <th>Fecha de Generación</th>
                                                    <th>Selección</th>
                                                </tr>
                                            </thead>
                                            <tbody id="tbodyConstanciasVentas">
                                                <!-- Se llena dinámicamente -->
                                            </tbody>
                                        </table>
                                        <div class="pagination">
                                            <span id="paginacionInfoConstVentas">Mostrando del 0 al 0 de un total 0 registros</span>
                                        </div>
                                    </div>
                                    <div class="nota-constancia">
                                        <strong>Nota:</strong><br>
                                        -RVIE: Constancia de Recepción RVIE
                                    </div>
                                </div>
                            </div>

                            <!-- Estado de envío de Ticket -->
                            <div class="acordeon-item">
                                <div class="acordeon-header" onclick="toggleAcordeon(this)">
                                    <i class="fas fa-caret-right"></i>
                                    <span>Estado de envío de Ticket</span>
                                </div>
                                <div class="acordeon-content">
                                    <div class="empty-state">
                                        <i class="fas fa-ticket-alt"></i>
                                        <p>No hay tickets pendientes de verificación</p>
                                    </div>
                                </div>
                            </div>

                            <!-- Descarga de Registros -->
                            <div class="acordeon-item">
                                <div class="acordeon-header" onclick="toggleAcordeon(this)">
                                    <i class="fas fa-caret-right"></i>
                                    <span>Descarga de Registros</span>
                                </div>
                                <div class="acordeon-content" id="acordeon-descarga-ventas">
                                    <div class="filtros-constancias">
                                        <div class="filtro-group">
                                            <label>Período:</label>
                                            <input type="month" id="filtroDescargaVentas" value="2025-12">
                                        </div>
                                        <button class="btn-sunat azul" onclick="buscarRegistrosDescargaVentas()">
                                            <i class="fas fa-search"></i> Buscar
                                        </button>
                                    </div>
                                    <div class="opciones-descarga">
                                        <h4>Formato de Descarga:</h4>
                                        <button class="btn-sunat azul" onclick="descargarRegistroVentas('sunat')">
                                            <i class="fas fa-file-alt"></i> Formato SUNAT (TXT)
                                        </button>
                                        <button class="btn-sunat verde" onclick="descargarRegistroVentas('excel')">
                                            <i class="fas fa-file-excel"></i> Formato Excel (Macro Docente)
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Consulta de Reportes de Inconsistencias -->
                            <div class="acordeon-item">
                                <div class="acordeon-header" onclick="toggleAcordeon(this)">
                                    <i class="fas fa-caret-right"></i>
                                    <span>Consulta de Reportes de Inconsistencias</span>
                                </div>
                                <div class="acordeon-content">
                                    <div class="empty-state success">
                                        <i class="fas fa-check-circle"></i>
                                        <p>No se encontraron reportes de inconsistencias</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Contenido: Información Estadística -->
                    <div class="content-info-gestion" id="content-estadistica-ventas">
                        <div class="empty-state">
                            <i class="fas fa-chart-bar"></i>
                            <p>Información estadística no disponible para este período</p>
                        </div>
                    </div>

                    <!-- Contenido: Reporte de Cumplimiento -->
                    <div class="content-info-gestion" id="content-cumplimiento-ventas">
                        <div class="empty-state">
                            <i class="fas fa-clipboard-check"></i>
                            <p>Reporte de cumplimiento no disponible</p>
                        </div>
                    </div>

                    <!-- Contenido: Ventas e Ingresos Para la DDJJ -->
                    <div class="content-info-gestion" id="content-ddjj-ventas">
                        <div class="empty-state">
                            <i class="fas fa-file-invoice-dollar"></i>
                            <p>Información para DDJJ se muestra después de generar el registro</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="vista-content" id="vista-compras">
                <div class="section-header">
                    <h1>Registro de Compras Electrónico</h1>
                </div>

                <!-- Selector de Período estilo SUNAT -->
                <div class="periodo-selector-sunat">
                    <label>Período:</label>
                    <div class="periodo-input-group">
                        <select id="periodoAnioCompras" class="periodo-anio-select" onchange="actualizarMesesCompras()">
                            <option value="2025" selected>2025-Presentado</option>
                            <option value="2024">2024-Presentado</option>
                            <option value="2023">2023-Presentado</option>
                        </select>
                        <button class="btn-limpiar-periodo" onclick="limpiarPeriodoCompras()" title="Limpiar">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="periodo-mes-dropdown">
                        <select id="periodoMesCompras" class="periodo-mes-select">
                            <option value="">Seleccionar</option>
                            <option value="12" data-estado="no-presentado">DIC-No Presentado</option>
                            <option value="11" data-estado="no-presentado">NOV-No Presentado</option>
                            <option value="10" data-estado="presentado">OCT-Presentado</option>
                            <option value="09" data-estado="presentado">SEP-Presentado</option>
                            <option value="08" data-estado="presentado">AGO-Presentado</option>
                            <option value="07" data-estado="presentado">JUL-Presentado</option>
                            <option value="06" data-estado="presentado">JUN-Presentado</option>
                            <option value="05" data-estado="presentado">MAY-Presentado</option>
                            <option value="04" data-estado="presentado">ABR-Presentado</option>
                            <option value="03" data-estado="presentado">MAR-Presentado</option>
                            <option value="02" data-estado="presentado">FEB-Presentado</option>
                            <option value="01" data-estado="presentado">ENE-Presentado</option>
                        </select>
                    </div>
                    <button class="btn-aceptar" onclick="cargarPeriodoComprasConLoading()">Aceptar</button>
                    <div class="tipo-contabilidad-inline">
                        Tipo de Contabilidad: <strong>Moneda Nacional (SOL)</strong>
                    </div>
                </div>

                <!-- Tabs Principales (Generación / Información) -->
                <div class="tabs-principales">
                    <button class="tab-principal active" onclick="cambiarTabPrincipalCompras(this, 'generacion')">Generación de Registro</button>
                    <button class="tab-principal" onclick="cambiarTabPrincipalCompras(this, 'informacion')">Información de Gestión</button>
                </div>

                <!-- Loading Spinner -->
                <div class="loading-overlay" id="loadingOverlayCompras" style="display: none;">
                    <div class="loading-spinner">
                        <div class="spinner"></div>
                        <p>Cargando información...</p>
                    </div>
                </div>

                <!-- Contenedor Principal de Contenido (inicialmente oculto) -->
                <div id="contenidoCompras" class="contenido-periodo" style="display: none;">

                <!-- Tabs -->
                <div class="tabs-container">
                    <div class="subtabs-nav">
                        <button class="subtab-btn active" onclick="cambiarSubtabCompras(this, 'resumen')">Resumen de CP</button>
                        <button class="subtab-btn" onclick="cambiarSubtabCompras(this, 'propuesta')">Propuesta del RCE</button>
                        <button class="subtab-btn" onclick="cambiarSubtabCompras(this, 'preliminar')">Preliminar del RCE</button>
                        <button class="subtab-btn" onclick="cambiarSubtabCompras(this, 'inconsistencias')">Inconsistencias</button>
                        <button class="subtab-btn" onclick="cambiarSubtabCompras(this, 'generacion-rce')">Generación del RCE</button>
                        <button class="subtab-btn" onclick="cambiarSubtabCompras(this, 'ajustes-posteriores')">Ajustes Posteriores</button>
                    </div>
                </div>

                <!-- ===== TAB: RESUMEN CP COMPRAS ===== -->
                <div class="tab-content active" id="content-resumen-compras">
                    <div class="resumen-header">
                        <h2>Resumen de CP - Compras</h2>
                    </div>

                    <div class="resumen-subtabs">
                        <button class="resumen-tab active" onclick="cambiarResumenSubtabCompras(this, 'propuesta')">Resumen Propuesta RCE</button>
                        <button class="resumen-tab" onclick="cambiarResumenSubtabCompras(this, 'excluido')">Resumen CP Excluido</button>
                        <button class="resumen-tab" onclick="cambiarResumenSubtabCompras(this, 'preliminar')">Resumen Preliminar RCE</button>
                        <button class="resumen-tab" onclick="cambiarResumenSubtabCompras(this, 'generado')">Resumen RCE Generado</button>
                    </div>

                    <div class="table-controls">
                        <div class="mostrar-control">
                            <span>mostrar:</span>
                            <select id="registrosPorPaginaResumenCompras">
                                <option>20</option>
                                <option>50</option>
                                <option>100</option>
                            </select>
                            <span>registros</span>
                        </div>
                        <div class="dropdown-exportar">
                            <button class="btn-exportar-sunat" onclick="toggleDropdownExportar('dropdownResumenCompras')">
                                <i class="fas fa-download"></i> Exportar <i class="fas fa-caret-down"></i>
                            </button>
                            <div class="dropdown-exportar-menu" id="dropdownResumenCompras">
                                <div class="dropdown-exportar-item" onclick="exportarResumenCompras('csv')">
                                    <i class="fas fa-file-csv"></i> CSV
                                </div>
                                <div class="dropdown-exportar-item" onclick="exportarResumenCompras('txt')">
                                    <i class="fas fa-file-alt"></i> TXT
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Tabla de Resumen con TODOS los campos como SUNAT -->
                    <div class="table-scroll-container">
                        <table class="data-table resumen-table-completa">
                            <thead>
                                <tr>
                                    <th class="th-sticky">Tipo de Documento</th>
                                    <th>Total Documentos</th>
                                    <th>BI Gravado DG</th>
                                    <th>IGV/IPM DG</th>
                                    <th>BI Gravado DGNG</th>
                                    <th>IGV/IPM DGNG</th>
                                    <th>BI Gravado DNG</th>
                                    <th>IGV/IPM DNG</th>
                                    <th>Valor Adq. NG</th>
                                    <th>ISC</th>
                                    <th>ICBPER</th>
                                    <th>Otro Trib/Cargos</th>
                                    <th>Total CP</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyResumenCompras">
                                <!-- Se llena dinámicamente -->
                            </tbody>
                            <tfoot>
                                <tr class="fila-totales">
                                    <td><strong>Total</strong></td>
                                    <td class="text-right" id="totalDocsResumenCompras"><strong>0</strong></td>
                                    <td class="text-right" id="totalBIGravadoDGCompras"><strong>0.00</strong></td>
                                    <td class="text-right" id="totalIGVDGCompras"><strong>0.00</strong></td>
                                    <td class="text-right" id="totalBIGravadoDGNGCompras"><strong>0.00</strong></td>
                                    <td class="text-right" id="totalIGVDGNGCompras"><strong>0.00</strong></td>
                                    <td class="text-right" id="totalBIGravadoDNGCompras"><strong>0.00</strong></td>
                                    <td class="text-right" id="totalIGVDNGCompras"><strong>0.00</strong></td>
                                    <td class="text-right" id="totalValorAdqNGCompras"><strong>0.00</strong></td>
                                    <td class="text-right" id="totalISCResumenCompras"><strong>0.00</strong></td>
                                    <td class="text-right" id="totalICBPERResumenCompras"><strong>0.00</strong></td>
                                    <td class="text-right" id="totalOtroTribResumenCompras"><strong>0.00</strong></td>
                                    <td class="text-right" id="totalCPResumenCompras"><strong>0.00</strong></td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div class="pagination">
                        <span>Mostrando del 1 al <span id="cantidadMostradaCompras">2</span> de un total <span id="totalRegistrosCompras">2</span> registros</span>
                        <div class="pagination-controls">
                            <button class="page-btn" disabled><i class="fas fa-chevron-left"></i> Anterior</button>
                            <span class="page-number">1</span>
                            <button class="page-btn">Siguiente <i class="fas fa-chevron-right"></i></button>
                        </div>
                    </div>

                    <!-- Gráficos de Inconsistencias Compras -->
                    <div class="graficos-inconsistencias">
                        <div class="grafico-container">
                            <h3 class="grafico-titulo">CP con Inconsistencia (Cantidad de CP)</h3>
                            <div class="grafico-donut-wrapper">
                                <div class="donut-chart" id="donutCantidadCPCompras">
                                    <svg viewBox="0 0 100 100" class="donut-svg">
                                        <circle class="donut-ring" cx="50" cy="50" r="40"></circle>
                                    </svg>
                                    <div class="donut-center">
                                        <span class="donut-value" id="valorCantidadCPCompras">0</span>
                                    </div>
                                </div>
                            </div>
                            <div class="grafico-leyenda">
                                <div class="leyenda-item">
                                    <span class="leyenda-color verde"></span>
                                    <span>Sin Inconsistencias</span>
                                </div>
                            </div>
                        </div>

                        <div class="grafico-container">
                            <h3 class="grafico-titulo">CP con Inconsistencia (Monto de CP)</h3>
                            <div class="grafico-donut-wrapper">
                                <div class="donut-chart" id="donutMontoCPCompras">
                                    <svg viewBox="0 0 100 100" class="donut-svg">
                                        <circle class="donut-ring" cx="50" cy="50" r="40"></circle>
                                    </svg>
                                    <div class="donut-center">
                                        <span class="donut-value" id="valorMontoCPCompras">0.00</span>
                                    </div>
                                </div>
                            </div>
                            <div class="grafico-leyenda">
                                <div class="leyenda-item">
                                    <span class="leyenda-color verde"></span>
                                    <span>Sin Inconsistencias</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ===== TAB: PROPUESTA RCE (CON TABLA COMPLETA COMO SUNAT) ===== -->
                <div class="tab-content" id="content-propuesta-compras">
                    <!-- Botones superiores: Filtros, Datos FV621, Tipo Cambio -->
                    <div class="propuesta-toolbar">
                        <button class="btn-toolbar filtros" onclick="toggleFiltrosCompras()">
                            <i class="fas fa-filter"></i> Filtros
                        </button>
                        <div class="toolbar-right">
                            <button class="btn-toolbar datos-fv621">
                                <i class="fas fa-caret-down"></i> Datos FV621
                            </button>
                            <button class="btn-toolbar tipo-cambio">
                                Tipo Cambio
                            </button>
                        </div>
                    </div>

                    <!-- Panel de Filtros (oculto por defecto) -->
                    <div class="filtros-panel-compras" id="filtrosPanelCompras" style="display:none;">
                        <div class="filtros-row">
                            <div class="filtro-col">
                                <label>Serie del documento</label>
                                <input type="text" class="input-filtro" id="filtroSerieCompras">
                            </div>
                            <div class="filtro-col">
                                <label>Número del documento</label>
                                <input type="text" class="input-filtro" id="filtroNumeroCompras">
                            </div>
                            <div class="filtro-col fecha-col">
                                <label>Fecha del documento</label>
                                <div class="filtro-doble">
                                    <div class="input-fecha">
                                        <input type="text" placeholder="Desde" class="input-filtro" id="filtroFechaDesdeCompras">
                                        <i class="fas fa-calendar-alt"></i>
                                    </div>
                                    <div class="input-fecha">
                                        <input type="text" placeholder="Hasta" class="input-filtro" id="filtroFechaHastaCompras">
                                        <i class="fas fa-calendar-alt"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="filtros-row">
                            <div class="filtro-col">
                                <label>RUC del proveedor</label>
                                <input type="text" class="input-filtro" id="filtroRucProveedorCompras">
                            </div>
                            <div class="filtro-col">
                                <label>CAR SUNAT</label>
                                <input type="text" class="input-filtro" id="filtroCarSunatCompras">
                            </div>
                            <div class="filtro-col">
                                <label>Tipo de documento</label>
                                <select class="input-filtro" id="filtroTipoDocCompras">
                                    <option value="">Seleccionar</option>
                                    <option value="01">01 - Factura</option>
                                    <option value="07">07 - Nota de Crédito</option>
                                    <option value="08">08 - Nota de Débito</option>
                                </select>
                            </div>
                            <div class="filtro-col">
                                <label>Inconsistencias</label>
                                <select class="input-filtro" id="filtroInconsistenciasCompras">
                                    <option value="">Seleccionar</option>
                                    <option value="si">Con Inconsistencias</option>
                                    <option value="no">Sin Inconsistencias</option>
                                </select>
                            </div>
                        </div>
                        <div class="filtros-botones-center">
                            <button class="btn-buscar-sunat" onclick="buscarCompras()">
                                <i class="fas fa-search"></i> Buscar
                            </button>
                            <button class="btn-limpiar-sunat" onclick="limpiarFiltrosCompras()">
                                <i class="fas fa-sync-alt"></i> Limpiar
                            </button>
                        </div>
                    </div>

                    <!-- Mensaje informativo amarillo -->
                    <div class="info-box-amarillo">
                        <i class="fas fa-exclamation-triangle"></i>
                        <span>Estimado contribuyente, por defecto todas sus adquisiciones gravadas serán consideradas con destino a operaciones gravadas y/o de exportación; de corresponder, podrá modificar el tipo de destino de su adquisición.</span>
                    </div>

                    <!-- Controles de tabla -->
                    <div class="table-controls-sunat">
                        <div class="mostrar-control">
                            <span>Mostrar</span>
                            <select id="registrosPorPaginaPropuestaCompras">
                                <option>20</option>
                                <option>50</option>
                                <option>100</option>
                            </select>
                            <span>registros</span>
                        </div>
                    </div>

                    <!-- Tabla de datos del CP COMPRAS - COMPLETA con scroll horizontal -->
                    <div class="tabla-scroll-container">
                        <table class="data-table propuesta-table-full" id="tablaPropuestaRCE">
                            <thead>
                                <tr class="header-grupos">
                                    <th class="grupo-header vacio" colspan="2"></th>
                                    <th colspan="9" class="grupo-header">Datos del CP</th>
                                    <th colspan="2" class="grupo-header">Datos del Proveedor</th>
                                    <th colspan="12" class="grupo-header vacio"></th>
                                    <th colspan="8" class="grupo-header vacio"></th>
                                    <th colspan="10" class="grupo-header vacio"></th>
                                </tr>
                                <tr>
                                    <th class="col-check"><input type="checkbox" id="checkAllPropuestaCompras" onclick="toggleAllCheckboxesPropuestaCompras(this)"></th>
                                    <th class="col-inc">Inc.</th>
                                    <th>Fecha de emisión</th>
                                    <th>Fecha Vcto/Pago</th>
                                    <th>Tipo CP/Doc</th>
                                    <th>Serie del CDP</th>
                                    <th>Año</th>
                                    <th>Nro CP o Doc. Nro Inicial (Rango)</th>
                                    <th>Nro Final (Rango)</th>
                                    <th>Tipo Doc Identidad</th>
                                    <th>Nro Doc Identidad</th>
                                    <th>Apellidos Nombres/ Razón Social</th>
                                    <th>BI Gravado DG</th>
                                    <th>IGV/IPM DG</th>
                                    <th>BI Gravado DGNG</th>
                                    <th>IGV/IPM DGNG</th>
                                    <th>BI Gravado DNG</th>
                                    <th>IGV/IPM DNG</th>
                                    <th>Valor Adq. NG</th>
                                    <th>ISC</th>
                                    <th>ICBPER</th>
                                    <th>Otros Trib/Cargos</th>
                                    <th>Total CP</th>
                                    <th>Moneda</th>
                                    <th>Tipo de Cambio</th>
                                    <th>Fecha Emisión Doc Modificado</th>
                                    <th>Tipo CP Modificado</th>
                                    <th>Serie CP Modificado</th>
                                    <th>COD. DAM O DSI</th>
                                    <th>Nro CP Modificado</th>
                                    <th>Clasif de Bss y Sss</th>
                                    <th>ID Proyecto Operadores/ Partícipes</th>
                                    <th>PorcPart</th>
                                    <th>IMB</th>
                                    <th>CAR Orig/ Ind E o I</th>
                                    <th>Detracción</th>
                                    <th>Tipo de Nota</th>
                                    <th>Est. Comp.</th>
                                    <th>CAR SUNAT</th>
                                    <th>CLU1</th>
                                    <th>CLU2</th>
                                    <th>CLU3</th>
                                    <th>CLU4</th>
                                    <th>CLU5</th>
                                    <th>CLU6</th>
                                    <th>CLU7</th>
                                    <th>CLU8</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyPropuestaCompras">
                                <!-- Se llena dinámicamente -->
                            </tbody>
                            <tfoot>
                                <tr class="fila-totales">
                                    <td colspan="12"><strong>Total</strong></td>
                                    <td class="text-right" id="totalBIGravadoDG">0.00</td>
                                    <td class="text-right" id="totalIGVDG">0.00</td>
                                    <td class="text-right" id="totalBIGravadoDGNG">0.00</td>
                                    <td class="text-right" id="totalIGVDGNG">0.00</td>
                                    <td class="text-right" id="totalBIGravadoDNG">0.00</td>
                                    <td class="text-right" id="totalIGVDNG">0.00</td>
                                    <td class="text-right" id="totalValorAdqNG">0.00</td>
                                    <td class="text-right" id="totalISCCompras">0.00</td>
                                    <td class="text-right" id="totalICBPERCompras">0.00</td>
                                    <td class="text-right" id="totalOtroTribCompras">0.00</td>
                                    <td class="text-right" id="totalCPCompras"><strong>0.00</strong></td>
                                    <td colspan="24"></td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div class="pagination">
                        <span>Mostrando del 1 al 20 de un total de <span id="totalRegistrosComprasProp">0</span> registros</span>
                        <div class="pagination-controls">
                            <button class="page-btn" disabled><i class="fas fa-chevron-left"></i> Anterior</button>
                            <span class="page-number">1</span>
                            <button class="page-btn">Siguiente <i class="fas fa-chevron-right"></i></button>
                        </div>
                    </div>

                    <!-- Botones de acción COMPRAS RCE - Como SUNAT real -->
                    <div class="botones-accion-compras">
                        <button class="btn-sunat-accion azul" onclick="actualizarPropuestaCompras()">
                            <i class="fas fa-sync-alt"></i> Actualizar
                        </button>
                        <div class="dropdown-btn-container">
                            <button class="btn-sunat-accion blanco" onclick="toggleMenuComplementarCompras()">
                                Complementar Propuesta <i class="fas fa-caret-down"></i>
                            </button>
                            <div class="dropdown-menu-complementar" id="menuComplementarCompras">
                                <div class="dropdown-item" onclick="abrirModalAgregarCPCompra()"><i class="fas fa-plus"></i> Agregar</div>
                                <div class="dropdown-item disabled" id="btnEditarCompra" onclick="editarCompraSeleccionada()"><i class="fas fa-edit"></i> Editar</div>
                                <div class="dropdown-item disabled" id="btnEliminarCompra" onclick="eliminarCompraSeleccionada()"><i class="fas fa-trash"></i> Eliminar</div>
                                <div class="dropdown-item" onclick="excluirCompraSeleccionada()"><i class="fas fa-ban"></i> Excluir</div>
                                <div class="dropdown-item separator"></div>
                                <div class="dropdown-item dropdown-submenu-trigger" onmouseenter="mostrarSubmenuImportar()" onmouseleave="ocultarSubmenuImportar()">
                                    <i class="fas fa-upload"></i> Importar <i class="fas fa-caret-right"></i>
                                    <div class="dropdown-submenu" id="submenuImportarCompras">
                                        <div class="dropdown-item" onclick="abrirModalImportarNuevosCP()">
                                            <i class="fas fa-file-import"></i> Importar nuevos comprobantes de pago
                                        </div>
                                        <div class="dropdown-item" onclick="abrirModalImportarDatosComplementarios()">
                                            <i class="fas fa-database"></i> Importar datos complementarios de los CP de la propuesta
                                        </div>
                                        <div class="dropdown-item" onclick="abrirModalIncluirExcluirCP()">
                                            <i class="fas fa-exchange-alt"></i> Incluir/Excluir comprobantes de pago
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button class="btn-sunat-accion turquesa">
                            <i class="fas fa-check"></i> Excluidos
                        </button>
                        <div class="dropdown-btn-container">
                            <button class="btn-sunat-accion blanco" onclick="toggleMenuCompararReemplazarCompras()">
                                Comparar Reemplazar Exportar <i class="fas fa-caret-down"></i>
                            </button>
                            <div class="dropdown-menu-complementar" id="menuCompararReemplazarCompras">
                                <div class="dropdown-item" onclick="compararPropuestaCompras()"><i class="fas fa-exchange-alt"></i> Comparar</div>
                                <div class="dropdown-item" onclick="abrirModalReemplazarPropuestaCompras()"><i class="fas fa-redo"></i> Reemplazar</div>
                                <div class="dropdown-item separator"></div>
                                <div class="dropdown-item sub-header">Descarga la información de la propuesta</div>
                                <div class="dropdown-item" onclick="exportarPropuestaCompras('csv')"><i class="fas fa-file-csv"></i> Exportar ▸ CSV</div>
                                <div class="dropdown-item" onclick="exportarPropuestaCompras('txt')"><i class="fas fa-file-alt"></i> TXT</div>
                            </div>
                        </div>
                        <button class="btn-sunat-accion verde" id="btnAceptarPropuestaCompras" onclick="aceptarPropuestaCompras()">
                            <i class="fas fa-check"></i> Aceptar
                        </button>
                    </div>
                </div>

                <!-- ===== TAB: PRELIMINAR RCE ===== -->
                <div class="tab-content" id="content-preliminar-compras">
                    <div class="resumen-header">
                        <h2>Preliminar del RCE</h2>
                    </div>

                    <!-- Sub-tabs: RCE | Operaciones con No Domiciliados | AP SIRE | AP PER. ANT. SIRE -->
                    <div class="subtabs-preliminar">
                        <button class="subtab-prelim-btn active" onclick="cambiarSubtabPreliminarCompras(this, 'rce')">RCE</button>
                        <button class="subtab-prelim-btn" onclick="cambiarSubtabPreliminarCompras(this, 'noDomiciliados')">Operaciones con no Domiciliados</button>
                    </div>

                    <!-- ========== CONTENIDO TAB RCE ========== -->
                    <div id="subtab-rce-compras" class="subtab-prelim-content active">
                        <!-- Filtros colapsables -->
                        <div class="filtros-colapsable">
                            <button class="btn-filtros" onclick="toggleFiltrosPreliminarCompras()">
                                <i class="fas fa-caret-down"></i> Filtros
                            </button>
                        </div>

                        <!-- Mensaje informativo cuando no hay datos -->
                        <div id="mensajeSinDatosPreliminarCompras" class="info-box-preliminar">
                            <i class="fas fa-info-circle"></i>
                            <span>No hay datos en el preliminar. Puede <strong>Aceptar la Propuesta</strong> o <strong>Reemplazar la Propuesta</strong> para cargar los comprobantes.</span>
                        </div>

                        <!-- Mensaje informativo amarillo -->
                        <div class="info-box-amarillo" id="infoBoxPreliminarCompras" style="display:none;">
                            <i class="fas fa-exclamation-triangle"></i>
                            <span>Estimado contribuyente, si usted ha obtenido ingresos mayores a 1500 UIT en el ejercicio anterior debe informar la clasificación de los bienes y servicios adquiridos.</span>
                        </div>

                        <!-- Controles de tabla -->
                        <div class="table-controls-sunat" id="controlesPreliminarCompras" style="display:none;">
                            <div class="mostrar-control">
                                <span>Mostrar</span>
                                <select id="registrosPorPaginaPreliminarCompras">
                                    <option>20</option>
                                    <option>50</option>
                                    <option>100</option>
                                </select>
                                <span>registros</span>
                            </div>
                        </div>

                        <!-- Tabla de datos del Preliminar COMPRAS - COMPLETA con scroll horizontal -->
                        <div class="tabla-scroll-container" id="tablaPreliminarComprasContainer" style="display:none;">
                            <table class="data-table propuesta-table-full" id="tablaPreliminarRCE">
                                <thead>
                                    <tr class="header-grupos">
                                        <th class="grupo-header vacio" colspan="2"></th>
                                        <th colspan="9" class="grupo-header">Datos del CP</th>
                                        <th colspan="2" class="grupo-header">Datos del Proveedor</th>
                                        <th colspan="12" class="grupo-header vacio"></th>
                                        <th colspan="8" class="grupo-header vacio"></th>
                                        <th colspan="10" class="grupo-header vacio"></th>
                                    </tr>
                                    <tr>
                                        <th class="col-check"><input type="checkbox" id="checkAllPreliminarCompras" onclick="toggleAllCheckboxesPreliminarCompras(this)"></th>
                                        <th class="col-inc">Inc.</th>
                                        <th>Fecha de emisión</th>
                                        <th>Fecha Vcto/Pago</th>
                                        <th>Tipo CP/Doc</th>
                                        <th>Serie del CDP</th>
                                        <th>Año</th>
                                        <th>Nro CP o Doc. Nro Inicial (Rango)</th>
                                        <th>Nro Final (Rango)</th>
                                        <th>Tipo Doc Identidad</th>
                                        <th>Nro Doc Identidad</th>
                                        <th>Apellidos Nombres/ Razón Social</th>
                                        <th>BI Gravado DG</th>
                                        <th>IGV/IPM DG</th>
                                        <th>BI Gravado DGNG</th>
                                        <th>IGV/IPM DGNG</th>
                                        <th>BI Gravado DNG</th>
                                        <th>IGV/IPM DNG</th>
                                        <th>Valor Adq. NG</th>
                                        <th>ISC</th>
                                        <th>ICBPER</th>
                                        <th>Otros Trib/Cargos</th>
                                        <th>Total CP</th>
                                        <th>Moneda</th>
                                        <th>Tipo de Cambio</th>
                                        <th>Fecha Emisión Doc Modificado</th>
                                        <th>Tipo CP Modificado</th>
                                        <th>Serie CP Modificado</th>
                                    <th>COD. DAM O DSI</th>
                                    <th>Nro CP Modificado</th>
                                    <th>Clasif de Bss y Sss</th>
                                    <th>ID Proyecto Operadores/ Partícipes</th>
                                    <th>PorcPart</th>
                                    <th>IMB</th>
                                    <th>CAR Orig/ Ind E o I</th>
                                    <th>Detracción</th>
                                    <th>Tipo de Nota</th>
                                    <th>Est. Comp.</th>
                                    <th>CAR SUNAT</th>
                                    <th>CLU1</th>
                                    <th>CLU2</th>
                                    <th>CLU3</th>
                                    <th>CLU4</th>
                                    <th>CLU5</th>
                                    <th>CLU6</th>
                                    <th>CLU7</th>
                                    <th>CLU8</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyPreliminarCompras">
                                <!-- Se llena dinámicamente desde Aceptar o Reemplazar Propuesta -->
                            </tbody>
                            <tfoot>
                                <tr class="fila-totales">
                                    <td colspan="12"><strong>Total</strong></td>
                                    <td class="text-right" id="totalPrelimBIGravadoDGCompras">0.00</td>
                                    <td class="text-right" id="totalPrelimIGVDGCompras">0.00</td>
                                    <td class="text-right" id="totalPrelimBIGravadoDGNGCompras">0.00</td>
                                    <td class="text-right" id="totalPrelimIGVDGNGCompras">0.00</td>
                                    <td class="text-right" id="totalPrelimBIGravadoDNGCompras">0.00</td>
                                    <td class="text-right" id="totalPrelimIGVDNGCompras">0.00</td>
                                    <td class="text-right" id="totalPrelimValorAdqNGCompras">0.00</td>
                                    <td class="text-right" id="totalPrelimISCCompras">0.00</td>
                                    <td class="text-right" id="totalPrelimICBPERCompras">0.00</td>
                                    <td class="text-right" id="totalPrelimOtroTribCompras">0.00</td>
                                    <td class="text-right" id="totalPrelimCPCompras"><strong>0.00</strong></td>
                                    <td colspan="24"></td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div class="pagination" id="paginacionPreliminarCompras" style="display:none;">
                        <span>Mostrando del 1 al <span id="cantidadPreliminarCompras">0</span> de un total <span id="totalPreliminarCompras">0</span> registros</span>
                        <div class="pagination-controls">
                            <button class="page-btn" disabled><i class="fas fa-chevron-left"></i> Anterior</button>
                            <span class="page-number">1</span>
                            <button class="page-btn">Siguiente <i class="fas fa-chevron-right"></i></button>
                        </div>
                    </div>

                    <!-- Sección Complementar -->
                    <div class="seccion-complementar" id="seccionComplementarCompras" style="display:none;">
                        <h4>Complementar</h4>
                        <div class="botones-complementar">
                            <button class="btn-sunat azul" onclick="abrirModalAgregarCompraPreliminar()">
                                <i class="fas fa-plus-circle"></i> Agregar
                            </button>
                            <button class="btn-sunat azul" id="btnEditarPreliminarCompras" disabled>
                                <i class="fas fa-edit"></i> Editar
                            </button>
                            <button class="btn-sunat azul" onclick="eliminarSeleccionadosPreliminarCompras()">
                                <i class="fas fa-trash-alt"></i> Eliminar
                            </button>
                            <button class="btn-sunat azul" onclick="abrirModalImportarComprasPreliminar()">
                                <i class="fas fa-upload"></i> Importar
                            </button>
                        </div>
                        <div class="boton-exportar-derecha">
                            <div class="dropdown-exportar">
                                <button class="btn-sunat azul dropdown" onclick="toggleDropdownExportar('dropdownPreliminarCompras')">
                                    <i class="fas fa-download"></i> Exportar <i class="fas fa-caret-down"></i>
                                </button>
                                <div class="dropdown-exportar-menu" id="dropdownPreliminarCompras">
                                    <div class="dropdown-exportar-item" onclick="exportarPreliminarCompras('txt')">
                                        <i class="fas fa-file-alt"></i> Exportar TXT
                                    </div>
                                    <div class="dropdown-exportar-item" onclick="exportarPreliminarCompras('csv')">
                                        <i class="fas fa-file-csv"></i> Exportar CSV
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Sección Eliminar o Registrar Preliminar -->
                    <div class="seccion-registrar-preliminar" id="seccionRegistrarCompras" style="display:none;">
                        <h4>Eliminar o Registrar Preliminar</h4>
                        <div class="botones-registrar">
                            <button class="btn-sunat verde" id="btnRegistrarPreliminarCompras" onclick="registrarPreliminarCompras()">
                                <i class="fas fa-check"></i> Registrar
                            </button>
                            <button class="btn-sunat rojo" onclick="eliminarTodoPreliminarCompras()">
                                <i class="fas fa-times"></i> Eliminar Todo
                            </button>
                        </div>
                    </div>
                    </div><!-- Cierre subtab-rce-compras -->

                    <!-- ========== CONTENIDO TAB NO DOMICILIADOS ========== -->
                    <div id="subtab-noDomiciliados-compras" class="subtab-prelim-content">
                        <!-- Filtros colapsables -->
                        <div class="filtros-colapsable">
                            <button class="btn-filtros" onclick="toggleFiltrosNoDomiciliados()">
                                <i class="fas fa-caret-down"></i> Filtros
                            </button>
                        </div>

                        <!-- Controles de tabla -->
                        <div class="table-controls-sunat">
                            <div class="mostrar-control">
                                <span>mostrar:</span>
                                <select id="registrosPorPaginaNoDomiciliados">
                                    <option>20</option>
                                    <option>50</option>
                                    <option>100</option>
                                </select>
                                <span>registros</span>
                            </div>
                        </div>

                        <!-- Tabla de No Domiciliados - Estructura completa Anexo 9 -->
                        <div class="tabla-scroll-container">
                            <table class="data-table propuesta-table-full" id="tablaNoDomiciliados">
                                <thead>
                                    <tr class="header-grupos">
                                        <th class="grupo-header vacio" colspan="2"></th>
                                        <th colspan="7" class="grupo-header">Datos del CP</th>
                                        <th colspan="5" class="grupo-header">Crédito Fiscal</th>
                                        <th colspan="2" class="grupo-header">Moneda</th>
                                        <th colspan="4" class="grupo-header">Sujeto No Domiciliado</th>
                                        <th colspan="4" class="grupo-header">Beneficiario Efectivo</th>
                                        <th colspan="5" class="grupo-header">Renta e Impuesto</th>
                                        <th colspan="6" class="grupo-header">Datos Adicionales</th>
                                        <th colspan="10" class="grupo-header">CLU</th>
                                    </tr>
                                    <tr>
                                        <th class="col-check"><input type="checkbox" id="checkAllNoDomiciliados" onclick="toggleAllCheckboxesNoDomiciliados(this)"></th>
                                        <th class="col-inc">Inc.</th>
                                        <!-- Datos del CP (3-9) -->
                                        <th>Fecha de emisión</th>
                                        <th>Tipo CP/Doc.</th>
                                        <th>Serie del CDP</th>
                                        <th>Nro CP o Doc.</th>
                                        <th>Val Adquisiciones</th>
                                        <th>Otros</th>
                                        <th>Total CP</th>
                                        <!-- Crédito Fiscal (10-14) -->
                                        <th>Tipo CP CF</th>
                                        <th>Serie CP CF</th>
                                        <th>Año DAM/DSI</th>
                                        <th>Nro CP o Doc. CF</th>
                                        <th>Monto Ret. IGV</th>
                                        <!-- Moneda (15-16) -->
                                        <th>Moneda</th>
                                        <th>Tipo Cambio</th>
                                        <!-- Sujeto No Domiciliado (17-20) -->
                                        <th>País</th>
                                        <th>Razón Social</th>
                                        <th>Domicilio</th>
                                        <th>ID Sujeto</th>
                                        <!-- Beneficiario Efectivo (21-24) -->
                                        <th>ID Beneficiario</th>
                                        <th>Razón Social Benef.</th>
                                        <th>País Benef.</th>
                                        <th>Vínculo</th>
                                        <!-- Renta e Impuesto (25-29) -->
                                        <th>Rta Bruta</th>
                                        <th>Deduc/Costo</th>
                                        <th>Rta Neta</th>
                                        <th>Tasa</th>
                                        <th>Impto Ret.</th>
                                        <!-- Datos Adicionales (30-35) -->
                                        <th>Convenio</th>
                                        <th>Exon.</th>
                                        <th>Tipo Rta</th>
                                        <th>Mod Serv</th>
                                        <th>Art. 76</th>
                                        <th>CAR Orig</th>
                                        <!-- CLU (36-45) -->
                                        <th>CLU1</th>
                                        <th>CLU2</th>
                                        <th>CLU3</th>
                                        <th>CLU4</th>
                                        <th>CLU5</th>
                                        <th>CLU6</th>
                                        <th>CLU7</th>
                                        <th>CLU8</th>
                                        <th>CLU9</th>
                                        <th>CLU10</th>
                                    </tr>
                                </thead>
                                <tbody id="tbodyNoDomiciliados">
                                    <tr>
                                        <td colspan="45" class="text-center">Ningún registro encontrado</td>
                                    </tr>
                                </tbody>
                                <tfoot id="tfootNoDomiciliados" style="display:none;">
                                    <tr class="fila-totales">
                                        <td colspan="6"><strong>TOTALES:</strong></td>
                                        <td class="text-right" id="totalValAdqND">0.00</td>
                                        <td class="text-right" id="totalOtrosND">0.00</td>
                                        <td class="text-right" id="totalCPND">0.00</td>
                                        <td colspan="15"></td>
                                        <td class="text-right" id="totalRtaBrutaND">0.00</td>
                                        <td class="text-right" id="totalDeducND">0.00</td>
                                        <td class="text-right" id="totalRtaNetaND">0.00</td>
                                        <td></td>
                                        <td class="text-right" id="totalImptoRetND">0.00</td>
                                        <td colspan="16"></td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>

                        <!-- Paginación -->
                        <div class="pagination-info">
                            <span id="paginacionInfoNoDomiciliados">Mostrando del 0 al 0 de un total de 0 registros</span>
                            <div class="pagination-buttons">
                                <button class="btn-pagination" disabled>
                                    <i class="fas fa-chevron-left"></i> Anterior
                                </button>
                                <span class="page-number active">1</span>
                                <button class="btn-pagination">
                                    Siguiente <i class="fas fa-chevron-right"></i>
                                </button>
                            </div>
                        </div>

                        <!-- Sección Complementar operaciones con no domiciliados -->
                        <div class="seccion-complementar-nd">
                            <h4>Complementar de operaciones con no domiciliados</h4>
                            <div class="botones-complementar">
                                <button class="btn-sunat azul" onclick="abrirModalImportarNoDomiciliados()">
                                    <i class="fas fa-upload"></i> Importar
                                </button>
                                <button class="btn-sunat rojo" onclick="eliminarSeleccionadosNoDomiciliados()">
                                    <i class="fas fa-trash-alt"></i> Eliminar
                                </button>
                            </div>
                        </div>

                        <!-- Sección Eliminar o Registrar Preliminar ND -->
                        <div class="seccion-registrar-preliminar" id="seccionRegistrarNoDomiciliados" style="display:none;">
                            <h4>Eliminar o Registrar Preliminar</h4>
                            <div class="botones-registrar">
                                <button class="btn-sunat verde" onclick="registrarPreliminarNoDomiciliados()">
                                    <i class="fas fa-check"></i> Registrar
                                </button>
                                <button class="btn-sunat rojo" onclick="eliminarTodoNoDomiciliados()">
                                    <i class="fas fa-times"></i> Eliminar
                                </button>
                            </div>
                        </div>
                    </div><!-- Cierre subtab-noDomiciliados-compras -->

                </div>

                <!-- ===== TAB: INCONSISTENCIAS ===== -->
                <div class="tab-content" id="content-inconsistencias-compras">
                    <div class="resumen-header">
                        <h2>Inconsistencias</h2>
                    </div>
                    <div class="empty-state success">
                        <i class="fas fa-check-circle"></i>
                        <p>No se encontraron inconsistencias en los comprobantes</p>
                    </div>
                </div>

                <!-- ===== TAB: GENERACION RCE ===== -->
                <div class="tab-content" id="content-generacion-rce-compras">
                    <div class="resumen-header">
                        <h2>Generación del RCE</h2>
                    </div>
                    <div class="empty-state">
                        <i class="fas fa-file-alt"></i>
                        <p>Primero debe aceptar la propuesta para generar el RCE</p>
                        <button class="btn-generacion rce" onclick="cambiarSubtabCompras(document.querySelector('#vista-compras .subtab-btn'), 'propuesta')">
                            <i class="fas fa-arrow-left"></i> Ir a Propuesta
                        </button>
                    </div>
                </div>

                <!-- ===== TAB: AJUSTES POSTERIORES ===== -->
                <div class="tab-content" id="content-ajustes-posteriores-compras">
                    <div class="resumen-header">
                        <h2>Ajustes Posteriores</h2>
                    </div>

                    <!-- Subtabs: AP SIRE | AP PER. ANT. SIRE -->
                    <div class="subtabs-ajustes">
                        <button class="subtab-ajuste-btn active" onclick="cambiarSubtabAjustes(this, 'apSire')">AP SIRE</button>
                        <button class="subtab-ajuste-btn" onclick="cambiarSubtabAjustes(this, 'apPerAntSire')">AP PER. ANT. SIRE</button>
                    </div>

                    <!-- ========== CONTENIDO AP SIRE ========== -->
                    <div id="subtab-apSire" class="subtab-ajuste-content active">
                        <!-- Radio buttons RC / RC No Domiciliados -->
                        <div class="radio-group-ap">
                            <label class="radio-ap">
                                <input type="radio" name="tipoAjusteApSire" value="rc" checked onchange="cambiarTipoAjusteApSire()">
                                <span>RC</span>
                            </label>
                            <label class="radio-ap">
                                <input type="radio" name="tipoAjusteApSire" value="rcNoDom" onchange="cambiarTipoAjusteApSire()">
                                <span>RC No Domiciliados</span>
                            </label>
                        </div>

                        <!-- Mensaje informativo -->
                        <div class="info-box-amarillo">
                            <i class="fas fa-info-circle"></i>
                            <span>Estimado contribuyente, debe cargar su archivo plano con el formato SIMPLIFICADO y/o GENERAL, conforme al del Registro de Compras generado en el SLE-PLE o SLE-PORTAL.</span>
                        </div>

                        <!-- Controles de tabla -->
                        <div class="table-controls-sunat">
                            <div class="mostrar-control">
                                <span>mostrar:</span>
                                <select id="registrosPorPaginaApSire">
                                    <option>20</option>
                                    <option>50</option>
                                    <option>100</option>
                                </select>
                                <span>registros</span>
                            </div>
                        </div>

                        <!-- Tabla de Ajustes Posteriores SIRE -->
                        <div class="tabla-scroll-container">
                            <table class="data-table propuesta-table-full" id="tablaApSire">
                                <thead>
                                    <tr>
                                        <th><input type="checkbox" id="checkAllApSire" onclick="toggleAllCheckboxesApSire(this)"></th>
                                        <th>Periodo</th>
                                        <th>Fecha de emisión</th>
                                        <th>Fecha Vcto/Pago</th>
                                        <th>Tipo CP/Doc.</th>
                                        <th>Serie del CDP</th>
                                        <th>Año</th>
                                        <th>Nro CP o Doc. Nro Inicial (Rango)</th>
                                        <th>Nro Final(Rango)</th>
                                        <th>Tipo Doc Identidad</th>
                                        <th>Nro Doc Identidad</th>
                                        <th>Apellidos Nombres/ Razón Social</th>
                                        <th>BI Gravado DG</th>
                                        <th>IGV/IPM DG</th>
                                        <th>BI Gravado DGNG</th>
                                        <th>IGV/IPM DGNG</th>
                                        <th>BI Gravado DNG</th>
                                        <th>IGV/IPM DNG</th>
                                        <th>Valor Adq. NG</th>
                                        <th>ISC</th>
                                        <th>ICBPER</th>
                                        <th>Otros Trib/Cargos</th>
                                        <th>Total CP</th>
                                        <th>Moneda</th>
                                        <th>Tipo de Cambio</th>
                                        <th>Estado</th>
                                    </tr>
                                </thead>
                                <tbody id="tbodyApSire">
                                    <tr>
                                        <td colspan="26" class="text-center">No existe información de Comprobantes de Pago para el período</td>
                                    </tr>
                                </tbody>
                                <tfoot id="tfootApSire" style="display:none;">
                                    <tr class="fila-totales">
                                        <td colspan="12"><strong>TOTALES</strong></td>
                                        <td class="text-right" id="totalBIApSire">0.00</td>
                                        <td class="text-right" id="totalIGVApSire">0.00</td>
                                        <td colspan="8"></td>
                                        <td class="text-right" id="totalCPApSire">0.00</td>
                                        <td colspan="3"></td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>

                        <!-- Paginación -->
                        <div class="pagination-info">
                            <span id="paginacionInfoApSire">Mostrando del 0 al 0 de un total de 0 registros</span>
                        </div>

                        <!-- Botones de acción -->
                        <div class="botones-ajustes-posteriores">
                            <button class="btn-sunat rojo" onclick="eliminarSeleccionadosApSire()">
                                <i class="fas fa-trash"></i> Eliminar
                            </button>
                            <button class="btn-sunat azul" onclick="abrirModalCargaAjustesSire()">
                                <i class="fas fa-upload"></i> Carga de Ajustes Posteriores
                            </button>
                            <button class="btn-sunat verde" onclick="enviarAjustesPosterioresSire()">
                                <i class="fas fa-check"></i> Envío ajustes posteriores
                            </button>
                            <div class="dropdown-exportar">
                                <button class="btn-sunat azul" onclick="toggleDropdownExportar('dropdownExportApSire')">
                                    <i class="fas fa-download"></i> Exportar <i class="fas fa-caret-down"></i>
                                </button>
                                <div class="dropdown-exportar-menu" id="dropdownExportApSire">
                                    <div class="dropdown-exportar-item" onclick="exportarApSire('txt')">
                                        <i class="fas fa-file-alt"></i> Exportar TXT
                                    </div>
                                    <div class="dropdown-exportar-item" onclick="exportarApSire('xlsx')">
                                        <i class="fas fa-file-excel"></i> Exportar Excel
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div><!-- Cierre subtab-apSire -->

                    <!-- ========== CONTENIDO AP PER. ANT. SIRE ========== -->
                    <div id="subtab-apPerAntSire" class="subtab-ajuste-content">
                        <!-- Radio buttons RC / RC No Domiciliados -->
                        <div class="radio-group-ap">
                            <label class="radio-ap">
                                <input type="radio" name="tipoAjusteApPerAnt" value="rc" checked onchange="cambiarTipoAjusteApPerAnt()">
                                <span>RC</span>
                            </label>
                            <label class="radio-ap">
                                <input type="radio" name="tipoAjusteApPerAnt" value="rcNoDom" onchange="cambiarTipoAjusteApPerAnt()">
                                <span>RC No Domiciliados</span>
                            </label>
                        </div>

                        <!-- Mensaje informativo -->
                        <div class="info-box-amarillo">
                            <i class="fas fa-info-circle"></i>
                            <span>Estimado contribuyente, debe cargar su archivo plano con el formato SIMPLIFICADO y/o GENERAL, conforme al del Registro de Compras generado en el SLE-PLE o SLE-PORTAL.</span>
                        </div>

                        <!-- Controles de tabla -->
                        <div class="table-controls-sunat">
                            <div class="mostrar-control">
                                <span>mostrar:</span>
                                <select id="registrosPorPaginaApPerAnt">
                                    <option>20</option>
                                    <option>50</option>
                                    <option>100</option>
                                </select>
                                <span>registros</span>
                            </div>
                        </div>

                        <!-- Tabla de Ajustes Períodos Anteriores -->
                        <div class="tabla-scroll-container">
                            <table class="data-table propuesta-table-full" id="tablaApPerAnt">
                                <thead>
                                    <tr>
                                        <th><input type="checkbox" id="checkAllApPerAnt" onclick="toggleAllCheckboxesApPerAnt(this)"></th>
                                        <th>Periodo</th>
                                        <th>Fecha de emisión</th>
                                        <th>Fecha Vcto/Pago</th>
                                        <th>Tipo CP/Doc.</th>
                                        <th>Serie del CDP</th>
                                        <th>Año</th>
                                        <th>Nro CP o Doc. Nro Inicial (Rango)</th>
                                        <th>Nro Final(Rango)</th>
                                        <th>Tipo Doc Identidad</th>
                                        <th>Nro Doc Identidad</th>
                                        <th>Apellidos Nombres/ Razón Social</th>
                                        <th>BI Gravado DG</th>
                                        <th>IGV/IPM DG</th>
                                        <th>BI Gravado DGNG</th>
                                        <th>IGV/IPM DGNG</th>
                                        <th>BI Gravado DNG</th>
                                        <th>IGV/IPM DNG</th>
                                        <th>Valor Adq. NG</th>
                                        <th>ISC</th>
                                        <th>ICBPER</th>
                                        <th>Otros Trib/Cargos</th>
                                        <th>Total CP</th>
                                        <th>Moneda</th>
                                        <th>Tipo de Cambio</th>
                                        <th>Estado</th>
                                    </tr>
                                </thead>
                                <tbody id="tbodyApPerAnt">
                                    <tr>
                                        <td colspan="26" class="text-center">No existe información de Comprobantes de Pago para el período</td>
                                    </tr>
                                </tbody>
                                <tfoot id="tfootApPerAnt" style="display:none;">
                                    <tr class="fila-totales">
                                        <td colspan="12"><strong>TOTALES</strong></td>
                                        <td class="text-right" id="totalBIApPerAnt">0.00</td>
                                        <td class="text-right" id="totalIGVApPerAnt">0.00</td>
                                        <td colspan="8"></td>
                                        <td class="text-right" id="totalCPApPerAnt">0.00</td>
                                        <td colspan="3"></td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>

                        <!-- Paginación -->
                        <div class="pagination-info">
                            <span id="paginacionInfoApPerAnt">Mostrando del 0 al 0 de un total de 0 registros</span>
                        </div>

                        <!-- Botones de acción -->
                        <div class="botones-ajustes-posteriores">
                            <button class="btn-sunat rojo" onclick="eliminarSeleccionadosApPerAnt()">
                                <i class="fas fa-trash"></i> Eliminar
                            </button>
                            <button class="btn-sunat azul" onclick="abrirModalCargaAjustesPerAnt()">
                                <i class="fas fa-upload"></i> Carga de Ajustes Posteriores
                            </button>
                            <button class="btn-sunat verde" onclick="enviarAjustesPosterioresPerAnt()">
                                <i class="fas fa-check"></i> Envío ajustes posteriores
                            </button>
                            <div class="dropdown-exportar">
                                <button class="btn-sunat azul" onclick="toggleDropdownExportar('dropdownExportApPerAnt')">
                                    <i class="fas fa-download"></i> Exportar <i class="fas fa-caret-down"></i>
                                </button>
                                <div class="dropdown-exportar-menu" id="dropdownExportApPerAnt">
                                    <div class="dropdown-exportar-item" onclick="exportarApPerAnt('txt')">
                                        <i class="fas fa-file-alt"></i> Exportar TXT
                                    </div>
                                    <div class="dropdown-exportar-item" onclick="exportarApPerAnt('xlsx')">
                                        <i class="fas fa-file-excel"></i> Exportar Excel
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div><!-- Cierre subtab-apPerAntSire -->

                </div><!-- Cierre content-ajustes-posteriores-compras -->

                </div> <!-- Cierre de contenidoCompras -->

                <!-- ========== CONTENIDO: INFORMACIÓN DE GESTIÓN COMPRAS ========== -->
                <div id="contenidoInfoGestionCompras" class="contenido-info-gestion" style="display: none;">
                    <!-- Tabs secundarios de Información de Gestión -->
                    <div class="tabs-info-gestion">
                        <button class="tab-info-gestion active" onclick="cambiarTabInfoGestion(this, 'consultas', 'compras')">Consultas y Descargas</button>
                        <button class="tab-info-gestion" onclick="cambiarTabInfoGestion(this, 'estadistica', 'compras')">Información Estadística</button>
                        <button class="tab-info-gestion" onclick="cambiarTabInfoGestion(this, 'cumplimiento', 'compras')">Reporte de Cumplimiento</button>
                        <button class="tab-info-gestion" onclick="cambiarTabInfoGestion(this, 'ddjj', 'compras')">Compras e Ingresos Para la DDJJ</button>
                    </div>

                    <!-- Contenido: Consultas y Descargas RCE -->
                    <div class="content-info-gestion active" id="content-consultas-compras">
                        <div class="header-consultas">
                            <h2>Consultas y Descargas - RCE</h2>
                        </div>
                        
                        <div class="acordeon-consultas">
                            <!-- Constancias de Recepción -->
                            <div class="acordeon-item">
                                <div class="acordeon-header" onclick="toggleAcordeon(this)">
                                    <i class="fas fa-caret-right"></i>
                                    <span>Constancias de Recepción</span>
                                </div>
                                <div class="acordeon-content" id="acordeon-constancias-compras">
                                    <div class="filtros-constancias">
                                        <div class="filtro-group">
                                            <label>Período Inicio:</label>
                                            <input type="month" id="filtroConstanciaInicioCompras" value="2025-01">
                                        </div>
                                        <div class="filtro-group">
                                            <label>Período Fin:</label>
                                            <input type="month" id="filtroConstanciaFinCompras" value="2025-12">
                                        </div>
                                        <button class="btn-sunat azul" onclick="buscarConstanciasCompras()">
                                            <i class="fas fa-search"></i> Buscar
                                        </button>
                                        <button class="btn-sunat gris" onclick="limpiarFiltrosConstanciasCompras()">
                                            <i class="fas fa-redo"></i> Limpiar
                                        </button>
                                    </div>
                                    
                                    <div class="tabla-constancias-container">
                                        <div class="controles-tabla">
                                            <span>mostrar: <select id="registrosPorPaginaConstCompras"><option>20</option></select> registros</span>
                                            <button class="btn-sunat azul" onclick="descargarConstanciasSeleccionadasCompras()">
                                                <i class="fas fa-download"></i> Descargar
                                            </button>
                                        </div>
                                        <table class="data-table tabla-constancias">
                                            <thead>
                                                <tr>
                                                    <th>Periodo</th>
                                                    <th>Correlativo</th>
                                                    <th>RUC</th>
                                                    <th>Nombre o Razón Social</th>
                                                    <th>Nombre de Registro</th>
                                                    <th>Constancia</th>
                                                    <th>Fecha de Generación</th>
                                                    <th>Selección</th>
                                                </tr>
                                            </thead>
                                            <tbody id="tbodyConstanciasCompras">
                                                <!-- Se llena dinámicamente -->
                                            </tbody>
                                        </table>
                                        <div class="pagination">
                                            <span id="paginacionInfoConstCompras">Mostrando del 0 al 0 de un total 0 registros</span>
                                        </div>
                                    </div>
                                    <div class="nota-constancia">
                                        <strong>Nota:</strong><br>
                                        -RCE: Constancia de Recepción RCE
                                    </div>
                                </div>
                            </div>

                            <!-- Estado de envío de Ticket -->
                            <div class="acordeon-item">
                                <div class="acordeon-header" onclick="toggleAcordeon(this)">
                                    <i class="fas fa-caret-right"></i>
                                    <span>Estado de envío de Ticket</span>
                                </div>
                                <div class="acordeon-content">
                                    <div class="empty-state">
                                        <i class="fas fa-ticket-alt"></i>
                                        <p>No hay tickets pendientes de verificación</p>
                                    </div>
                                </div>
                            </div>

                            <!-- Descarga de Registros -->
                            <div class="acordeon-item">
                                <div class="acordeon-header" onclick="toggleAcordeon(this)">
                                    <i class="fas fa-caret-right"></i>
                                    <span>Descarga de Registros</span>
                                </div>
                                <div class="acordeon-content" id="acordeon-descarga-compras">
                                    <div class="filtros-constancias">
                                        <div class="filtro-group">
                                            <label>Período:</label>
                                            <input type="month" id="filtroDescargaCompras" value="2025-12">
                                        </div>
                                        <button class="btn-sunat azul" onclick="buscarRegistrosDescargaCompras()">
                                            <i class="fas fa-search"></i> Buscar
                                        </button>
                                    </div>
                                    <div class="opciones-descarga">
                                        <h4>Formato de Descarga:</h4>
                                        <button class="btn-sunat azul" onclick="descargarRegistroCompras('sunat')">
                                            <i class="fas fa-file-alt"></i> Formato SUNAT (TXT)
                                        </button>
                                        <button class="btn-sunat verde" onclick="descargarRegistroCompras('excel')">
                                            <i class="fas fa-file-excel"></i> Formato Excel (Macro Docente)
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Consulta de Reportes de Inconsistencias -->
                            <div class="acordeon-item">
                                <div class="acordeon-header" onclick="toggleAcordeon(this)">
                                    <i class="fas fa-caret-right"></i>
                                    <span>Consulta de Reportes de Inconsistencias</span>
                                </div>
                                <div class="acordeon-content">
                                    <div class="empty-state success">
                                        <i class="fas fa-check-circle"></i>
                                        <p>No se encontraron reportes de inconsistencias</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Contenido: Información Estadística -->
                    <div class="content-info-gestion" id="content-estadistica-compras">
                        <div class="empty-state">
                            <i class="fas fa-chart-bar"></i>
                            <p>Información estadística no disponible para este período</p>
                        </div>
                    </div>

                    <!-- Contenido: Reporte de Cumplimiento -->
                    <div class="content-info-gestion" id="content-cumplimiento-compras">
                        <div class="empty-state">
                            <i class="fas fa-clipboard-check"></i>
                            <p>Reporte de cumplimiento no disponible</p>
                        </div>
                    </div>

                    <!-- Contenido: Compras e Ingresos Para la DDJJ -->
                    <div class="content-info-gestion" id="content-ddjj-compras">
                        <div class="empty-state">
                            <i class="fas fa-file-invoice-dollar"></i>
                            <p>Información para DDJJ se muestra después de generar el registro</p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <!-- Footer -->
       <footer style="background: #0e2b6d; color: #fff; padding: 15px 30px; text-align: center; font-size: 12px;">
        <p style="margin-bottom: 8px; font-weight: 600;">Simulador SUNAT - Uso Académico Exclusivo. El alumno es responsable por el uso de la plataforma.</p>
        <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
          <a href="terminos.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Términos y Condiciones</a>
          <a href="privacidad.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Política de Privacidad</a>
        </div>
      </footer>

    <!-- ========== MODALES ========== -->

    <!-- Modal Constancia de Recepción -->
    <div class="modal-overlay" id="modalConstanciaRecepcion">
        <div class="modal-content modal-constancia">
            <div class="modal-header-constancia">
                <div class="logo-constancia">
                    <img src="img/sunat.png" alt="SUNAT" onerror="this.outerHTML='<span class=\'logo-text-constancia\'><i class=\'fas fa-landmark\'></i> SUNAT</span>'">
                </div>
                <h2 id="tituloConstancia">Constancia de Recepción del Registro de Ventas e Ingresos</h2>
            </div>
            <div class="modal-body-constancia">
                <div class="seccion-constancia">
                    <h3>Transacción</h3>
                    <div class="dato-constancia">
                        <span class="label">Nombre:</span>
                        <span class="valor" id="constNombre">Generación del RVIE</span>
                    </div>
                    <div class="dato-constancia">
                        <span class="label">Nro. de Operación:</span>
                        <span class="valor" id="constNroOperacion">2025121800001234</span>
                    </div>
                    <div class="dato-constancia">
                        <span class="label">Fecha y hora:</span>
                        <span class="valor" id="constFechaHora">20/12/2025 15:30:45</span>
                    </div>
                </div>

                <div class="seccion-constancia">
                    <h3>Datos del Contribuyente</h3>
                    <div class="dato-constancia">
                        <span class="label">Número de RUC:</span>
                        <span class="valor" id="constRuc">20537211092</span>
                    </div>
                    <div class="dato-constancia">
                        <span class="label">Nombre o Razón Social:</span>
                        <span class="valor" id="constRazonSocial">EMPRESA DE TRANSPORTES JN & L E.I.R.L.</span>
                    </div>
                </div>

                <div class="seccion-constancia">
                    <h3>Datos del Registro</h3>
                    <div class="dato-constancia">
                        <span class="label">Registro:</span>
                        <span class="valor" id="constTipoRegistro">RVIE</span>
                    </div>
                    <div class="dato-constancia">
                        <span class="label">Período:</span>
                        <span class="valor" id="constPeriodo">2025/12</span>
                    </div>
                    <div class="dato-constancia">
                        <span class="label">Anotación:</span>
                        <span class="valor" id="constAnotacion">Propuesta Aceptada</span>
                    </div>
                    <div class="dato-constancia">
                        <span class="label">Cantidad de registros:</span>
                        <span class="valor" id="constCantidadRegistros">63</span>
                    </div>
                </div>

                <div class="seccion-constancia">
                    <h3>Datos Totales</h3>
                    <table class="tabla-totales-constancia">
                        <thead>
                            <tr>
                                <th>Descripción</th>
                                <th>Monto</th>
                            </tr>
                        </thead>
                        <tbody id="tbodyTotalesConstancia">
                            <tr><td>Monto Total facturado de la exportación</td><td id="constExportacion">0.00</td></tr>
                            <tr><td>Monto Total de la base imponible de la operación gravada</td><td id="constBaseImponible">381,998.70</td></tr>
                            <tr><td>Sumatoria de descuentos de base imponible</td><td id="constDescBI">0.00</td></tr>
                            <tr><td>Monto Total del IGV y/o IPM</td><td id="constIGV">68,759.72</td></tr>
                            <tr><td>Sumatoria de descuentos de IGV</td><td id="constDescIGV">0.00</td></tr>
                            <tr><td>Monto Total de la operación exonerada</td><td id="constExonerada">0.00</td></tr>
                            <tr><td>Monto Total de la operación inafecta</td><td id="constInafecta">0.00</td></tr>
                            <tr><td>Monto Total del ISC</td><td id="constISC">0.00</td></tr>
                            <tr><td>Monto Total de la base imponible del IVAP</td><td id="constBIVAP">0.00</td></tr>
                            <tr><td>Monto Total del IVAP</td><td id="constIVAP">0.00</td></tr>
                            <tr><td>Sumatoria de Impuesto al Consumo Bolsas de Plástico</td><td id="constICBPER">0.00</td></tr>
                            <tr><td>Monto Total de otros tributos y cargos que no forman parte de la base imponible</td><td id="constOtros">0.00</td></tr>
                            <tr><td>Monto Total del comprobante de pago</td><td id="constTotal">450,758.42</td></tr>
                        </tbody>
                    </table>
                </div>

                <div class="mensaje-final-constancia">
                    <p>Gracias por cumplir con sus obligaciones tributarias.</p>
                </div>
            </div>
            <div class="modal-footer-constancia">
                <button class="btn-sunat azul" onclick="imprimirConstancia()">
                    <i class="fas fa-print"></i> Imprimir
                </button>
                <button class="btn-sunat verde" onclick="descargarConstanciaPDF()">
                    <i class="fas fa-file-pdf"></i> Descargar PDF
                </button>
                <button class="btn-sunat gris" onclick="cerrarModal('modalConstanciaRecepcion')">
                    Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Propuesta de Casillas según Preliminar Registrado -->
    <div class="modal-overlay" id="modalCasillas">
        <div class="modal-content modal-propuesta-casillas">
            <div class="modal-header modal-header-azul">
                <h3>PROPUESTA DE CASILLAS según Preliminar Registrado</h3>
                <button class="modal-close" onclick="cerrarModal('modalCasillas')">&times;</button>
            </div>
            <div class="modal-body modal-body-casillas">
                <!-- Período -->
                <div class="periodo-casillas">
                    <span>Periodo: <strong id="casillaPeriodo">2025-12</strong></span>
                </div>
                
                <!-- Sección VENTAS -->
                <div class="seccion-casillas">
                    <table class="tabla-casillas">
                        <thead>
                            <tr>
                                <th class="col-concepto">Ventas</th>
                                <th class="col-casilla">Casilla</th>
                                <th class="col-valor">Preliminar RVIE contribuyente</th>
                                <th class="col-valor">Inconsistencias en registros</th>
                                <th class="col-valor">Propuesta SUNAT</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Ventas netas gravadas(Base Imponible)</td>
                                <td class="text-center">100</td>
                                <td class="text-right text-link" id="casilla100Prelim">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right" id="casilla100">0</td>
                            </tr>
                            <tr>
                                <td>Ventas netas gravadas(Tributo)</td>
                                <td class="text-center">101</td>
                                <td class="text-right text-link" id="casilla101Prelim">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right" id="casilla101">0</td>
                            </tr>
                            <tr>
                                <td>Ventas Netas Gravadas Ley N°31556(Base Imponible)</td>
                                <td class="text-center">154</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr>
                                <td>Ventas Netas Ley N°31556(Tributo)</td>
                                <td class="text-center">155</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr>
                                <td>Descuentos concedidos y devolución de ventas(Base Imponible)</td>
                                <td class="text-center">102</td>
                                <td class="text-right"></td>
                                <td class="text-right">0</td>
                                <td class="text-right"></td>
                            </tr>
                            <tr class="sub-fila">
                                <td class="indent">Descuentos con tasa del 18%(Base Imponible)</td>
                                <td class="text-center"></td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr class="sub-fila">
                                <td class="indent">Descuentos con tasa del 10%(Base Imponible)</td>
                                <td class="text-center"></td>
                                <td class="text-right">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr>
                                <td>Descuentos concedidos y devolución de ventas(Tributo)</td>
                                <td class="text-center">103</td>
                                <td class="text-right"></td>
                                <td class="text-right"></td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr>
                                <td>Exportaciones facturadas en el periodo</td>
                                <td class="text-center">106</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr>
                                <td>Ventas no gravadas(sin efecto en ratio)</td>
                                <td class="text-center">105</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr>
                                <td>Otras ventas(sin efecto en ratio)</td>
                                <td class="text-center">109</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <!-- Sección COMPRAS -->
                <div class="seccion-casillas">
                    <table class="tabla-casillas">
                        <thead>
                            <tr>
                                <th class="col-concepto">Compras</th>
                                <th class="col-casilla">Casilla</th>
                                <th class="col-valor">Preliminar RCE contribuyente</th>
                                <th class="col-valor">Inconsistencias en registros</th>
                                <th class="col-valor">Propuesta SUNAT</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Compras netas destinadas a ventas gravadas (Base Imponible)</td>
                                <td class="text-center">107</td>
                                <td class="text-right text-link" id="casilla107Prelim">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right" id="casilla107">0</td>
                            </tr>
                            <tr>
                                <td>Compras netas gravadas (Tributo)</td>
                                <td class="text-center">108</td>
                                <td class="text-right text-link" id="casilla108Prelim">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right" id="casilla108">0</td>
                            </tr>
                            <tr>
                                <td>Compras Netas destinadas a Ventas Gravadas Ley N° 31556 (Base Imponible)</td>
                                <td class="text-center">156</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr>
                                <td>Compras Netas destinadas a Ventas Gravadas Ley N° 31556 (Tributo)</td>
                                <td class="text-center">157</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr>
                                <td>Compras netas destinadas a ventas gravadas y no gravadas (Base Imponible)</td>
                                <td class="text-center">110</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr>
                                <td>Compras netas destinadas a ventas gravadas y no gravadas (Tributo)</td>
                                <td class="text-center">111</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr>
                                <td>Compras netas destinadas a ventas no gravadas (Base Imponible)</td>
                                <td class="text-center">113</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr>
                                <td>Compras netas destinadas a ventas no gravadas (Tributo)</td>
                                <td class="text-center">114</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                            <tr>
                                <td>Compras netas no gravadas</td>
                                <td class="text-center">119</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right text-link">0</td>
                                <td class="text-right">0</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="cerrarModal('modalCasillas')">Cerrar</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Aceptar Propuesta -->
    <div class="modal-overlay" id="modalConfirmarPropuesta">
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-question-circle"></i> Mensaje de Confirmación</h3>
                <button class="modal-close" onclick="cerrarModal('modalConfirmarPropuesta')">&times;</button>
            </div>
            <div class="modal-body">
                <p id="mensajeConfirmacion">¿Está seguro que desea aceptar la propuesta de RVIE del periodo 202412?</p>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="cerrarModal('modalConfirmarPropuesta')">No</button>
                <button class="btn-modal guardar" onclick="confirmarAceptarPropuesta()">Sí, Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Modal Mensaje Éxito -->
    <div class="modal-overlay" id="modalExito">
        <div class="modal-content">
            <div class="modal-header exito">
                <h3><i class="fas fa-check-circle"></i> Operación Exitosa</h3>
                <button class="modal-close" onclick="cerrarModalExito()">&times;</button>
            </div>
            <div class="modal-body">
                <p id="mensajeExito">Se ha enviado correctamente el archivo.</p>
                <p style="margin-top:10px;">El número de ticket generado es: <strong id="numeroTicket">20240300000063</strong></p>
            </div>
            <div class="modal-footer">
                <button class="btn-modal guardar" onclick="cerrarModalExito()">Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Modal Alerta Generación -->
    <div class="modal-overlay" id="modalAlertaGeneracion">
        <div class="modal-content">
            <div class="modal-header warning">
                <h3><i class="fas fa-exclamation-triangle"></i> Alerta - Generación de Registro</h3>
                <button class="modal-close" onclick="cerrarModal('modalAlertaGeneracion')">&times;</button>
            </div>
            <div class="modal-body">
                <p><strong>Estimado Contribuyente:</strong></p>
                <p style="margin-top:15px;">Se procederá a generar los registros electrónicos del periodo <strong id="periodoAlerta">2024-12</strong></p>
                <p style="margin-top:15px; color:#666;">Asegúrese de que no haya comprobantes duplicados que estén anotados en otros registros generados.</p>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="cerrarModal('modalAlertaGeneracion')">Cancelar</button>
                <button class="btn-modal guardar" onclick="confirmarGenerarRegistro()">Generar</button>
            </div>
        </div>
    </div>

    <!-- Modal Generación Exitosa -->
    <div class="modal-overlay" id="modalGeneracionExitosa">
        <div class="modal-content">
            <div class="modal-header exito">
                <h3><i class="fas fa-check-circle"></i> Registro Generado Exitosamente</h3>
                <button class="modal-close" onclick="cerrarModalGeneracion()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Los registros electrónicos han sido generados correctamente.</p>
                <p style="margin-top:10px;">Número de ticket: <strong id="ticketGeneracion">20240300000000</strong></p>
                <p style="margin-top:15px; color:#4caf50;"><i class="fas fa-info-circle"></i> Los datos ya están disponibles para ser trasladados al Formulario 621.</p>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="cerrarModalGeneracion()">Cerrar</button>
                <button class="btn-modal trasladar" onclick="irAPDT621()">
                    <i class="fas fa-file-export"></i> Ir al PDT 621
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Agregar Comprobante de Pago - COMPLETO SUNAT -->
    <div class="modal-overlay" id="modalAgregarCP">
        <div class="modal-content modal-full-cp">
            <div class="modal-header modal-header-sunat">
                <h3>Agregar comprobante de pago</h3>
                <button class="modal-close" onclick="cerrarModal('modalAgregarCP')">&times;</button>
            </div>
            <div class="modal-body modal-body-scroll">
                <form id="formAgregarCP">
                    <!-- Datos Generales -->
                    <fieldset class="fieldset-sunat">
                        <legend>Datos generales</legend>
                        <div class="form-grid-4">
                            <div class="form-group">
                                <label>RUC</label>
                                <input type="text" id="cpRuc" value="10257153296" readonly class="input-gris">
                            </div>
                            <div class="form-group">
                                <label>Razón social</label>
                                <input type="text" id="cpRazonSocial" value="MARTICORENA VARGAS MONICA BEATRIZ D" readonly class="input-gris">
                            </div>
                            <div class="form-group">
                                <label>Periodo</label>
                                <input type="text" id="cpPeriodo" readonly class="input-gris">
                            </div>
                            <div class="form-group">
                                <label>CAR SUNAT</label>
                                <input type="text" id="cpCarSunat">
                            </div>
                        </div>
                    </fieldset>

                    <!-- Datos del CP -->
                    <fieldset class="fieldset-sunat">
                        <legend>Datos del CP</legend>
                        <div class="form-grid-4">
                            <div class="form-group">
                                <label>Fecha de emisión</label>
                                <input type="date" id="cpFechaEmision">
                            </div>
                            <div class="form-group">
                                <label>Fecha Vcto / Pago</label>
                                <input type="date" id="cpFechaVcto">
                            </div>
                            <div class="form-group">
                                <label>Tipo CP / DOC</label>
                                <select id="cpTipoCP">
                                    <option value="">Seleccionar</option>
                                    <option value="01">01 - Factura</option>
                                    <option value="03">03 - Boleta de Venta</option>
                                    <option value="07">07 - Nota de Crédito</option>
                                    <option value="08">08 - Nota de Débito</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Serie del CDP</label>
                                <input type="text" id="cpSerie" maxlength="4">
                            </div>
                        </div>
                        <div class="form-grid-2">
                            <div class="form-group">
                                <label>Nro CP o Doc Nro inicial (Rango)</label>
                                <input type="text" id="cpNroInicial">
                            </div>
                            <div class="form-group">
                                <label>Nro Final (Rango)</label>
                                <input type="text" id="cpNroFinal">
                            </div>
                        </div>
                    </fieldset>

                    <!-- Datos del Adquiriente -->
                    <fieldset class="fieldset-sunat">
                        <legend>Datos del adquiriente</legend>
                        <div class="form-grid-3">
                            <div class="form-group">
                                <label>Tipo Doc Identidad</label>
                                <select id="cpTipoDocId">
                                    <option value="">Seleccionar</option>
                                    <option value="1">1 - DNI</option>
                                    <option value="4">4 - Carnet de Extranjería</option>
                                    <option value="6">6 - RUC</option>
                                    <option value="7">7 - Pasaporte</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Nro Doc Identidad</label>
                                <input type="text" id="cpNroDocId">
                            </div>
                            <div class="form-group span-2">
                                <label>Apellidos Nombres / Razón Social</label>
                                <input type="text" id="cpNombreAdq">
                            </div>
                        </div>
                    </fieldset>

                    <!-- Otros datos del CP -->
                    <fieldset class="fieldset-sunat">
                        <legend>Otros datos del CP</legend>
                        <div class="form-grid-4">
                            <div class="form-group">
                                <label>Valor Facturado exportación</label>
                                <input type="number" id="cpValorExport" step="0.01" value="0.00">
                            </div>
                            <div class="form-group">
                                <label>BI Gravada</label>
                                <input type="number" id="cpBIGravada" step="0.01" oninput="calcularTotalCP()">
                            </div>
                            <div class="form-group">
                                <label>Dscto BI</label>
                                <input type="number" id="cpDsctoBi" step="0.01" value="0.00">
                            </div>
                            <div class="form-group">
                                <label>IGV / IPM</label>
                                <input type="number" id="cpIGV" step="0.01" oninput="calcularTotalCP()">
                            </div>
                        </div>
                        <div class="form-grid-4">
                            <div class="form-group">
                                <label>Dscto IGV / IPM</label>
                                <input type="number" id="cpDsctoIGV" step="0.01" value="0.00">
                            </div>
                            <div class="form-group">
                                <label>Mto Exonerado</label>
                                <input type="number" id="cpMtoExonerado" step="0.01" value="0.00">
                            </div>
                            <div class="form-group">
                                <label>Mto Inafecto</label>
                                <input type="number" id="cpMtoInafecto" step="0.01" value="0.00">
                            </div>
                            <div class="form-group">
                                <label>ISC</label>
                                <input type="number" id="cpISC" step="0.01" value="0.00">
                            </div>
                        </div>
                        <div class="form-grid-4">
                            <div class="form-group">
                                <label>BI Grav IVAP</label>
                                <input type="number" id="cpBIGravIVAP" step="0.01" value="0.00">
                            </div>
                            <div class="form-group">
                                <label>IVAP</label>
                                <input type="number" id="cpIVAP" step="0.01" value="0.00">
                            </div>
                            <div class="form-group">
                                <label>ICBPER</label>
                                <input type="number" id="cpICBPER" step="0.01" value="0.00">
                            </div>
                            <div class="form-group">
                                <label>Otros tributos</label>
                                <input type="number" id="cpOtrosTrib" step="0.01" value="0.00">
                            </div>
                        </div>
                        <div class="form-grid-4">
                            <div class="form-group">
                                <label>Total CP</label>
                                <input type="number" id="cpTotalCP" step="0.01" readonly class="input-total">
                            </div>
                            <div class="form-group">
                                <label>Moneda</label>
                                <select id="cpMoneda">
                                    <option value="PEN">PEN - Soles</option>
                                    <option value="USD">USD - Dólares</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Tipo cambio</label>
                                <input type="number" id="cpTipoCambio" step="0.001" value="1.000">
                            </div>
                            <div class="form-group">
                                <label>Fecha Emisión Doc Modificado</label>
                                <input type="date" id="cpFechaDocMod">
                            </div>
                        </div>
                        <div class="form-grid-4">
                            <div class="form-group">
                                <label>Tipo CP Modificado</label>
                                <select id="cpTipoCPMod">
                                    <option value="">Seleccionar</option>
                                    <option value="01">01 - Factura</option>
                                    <option value="03">03 - Boleta</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Serie CP Modificado</label>
                                <input type="text" id="cpSerieCPMod">
                            </div>
                            <div class="form-group">
                                <label>Nro CP Modificado</label>
                                <input type="text" id="cpNroCPMod">
                            </div>
                            <div class="form-group">
                                <label>ID Proyecto Operadores Atribución</label>
                                <input type="text" id="cpIdProyecto">
                            </div>
                        </div>
                        <div class="form-grid-4">
                            <div class="form-group">
                                <label>Tipo de Nota</label>
                                <select id="cpTipoNota">
                                    <option value="">Seleccionar</option>
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Est. Comp</label>
                                <input type="text" id="cpEstComp">
                            </div>
                            <div class="form-group">
                                <label>Valor FOB Embarcado</label>
                                <input type="number" id="cpValorFOB" step="0.01" value="0.00">
                            </div>
                            <div class="form-group">
                                <label>Valor OP Gratuitas</label>
                                <input type="number" id="cpValorOPGrat" step="0.01" value="0.00">
                            </div>
                        </div>
                        <div class="form-grid-3">
                            <div class="form-group">
                                <label>Tipo Operación</label>
                                <select id="cpTipoOper">
                                    <option value="">× Seleccionar</option>
                                    <option value="01">01 - Venta interna</option>
                                    <option value="02">02 - Exportación</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>DAM / CP</label>
                                <input type="text" id="cpDAM">
                            </div>
                            <div class="form-group">
                                <label>CLU</label>
                                <input type="text" id="cpCLU">
                            </div>
                        </div>
                    </fieldset>
                </form>
            </div>
            <div class="modal-footer modal-footer-sunat">
                <button class="btn-guardar-sunat" onclick="guardarCP()">
                    <i class="fas fa-check"></i> Guardar
                </button>
                <button class="btn-cancelar-sunat" onclick="cerrarModal('modalAgregarCP')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Agregar Comprobante de Pago - COMPRAS - IGUAL A SUNAT REAL -->
    <div class="modal-overlay" id="modalAgregarCPCompras">
        <div class="modal-content modal-agregar-cp-sunat">
            <div class="modal-header modal-header-agregar-cp">
                <h3>Agregar Comprobante de Pago</h3>
                <button class="modal-close" onclick="cerrarModal('modalAgregarCPCompras')">&times;</button>
            </div>
            <div class="modal-body-agregar-cp">
                <!-- Tabs -->
                <div class="tabs-agregar-cp">
                    <button class="tab-agregar-cp active" onclick="cambiarTabAgregarCP(this, 'comprobante')">Comprobante de Pago</button>
                    <button class="tab-agregar-cp" onclick="cambiarTabAgregarCP(this, 'camposLibres')">Campos Libres</button>
                </div>

                <!-- Tab Comprobante de Pago -->
                <div id="tabComprobante" class="tab-content-agregar-cp active">
                    <!-- Datos Generales -->
                    <div class="seccion-agregar-cp">
                        <div class="seccion-titulo">Datos Generales</div>
                        <div class="seccion-contenido">
                            <div class="row-campos cinco-columnas">
                                <div class="campo-grupo">
                                    <label>RUC</label>
                                    <input type="text" id="cpCompraRuc" value="20537211092" readonly class="campo-input campo-readonly">
                                </div>
                                <div class="campo-grupo" style="grid-column: span 2;">
                                    <label>Apellidos y Nombres o Razón Social</label>
                                    <input type="text" id="cpCompraRazonSocialGen" value="EMPRESA DEMO MYPE S.A.C." readonly class="campo-input campo-readonly">
                                </div>
                                <div class="campo-grupo">
                                    <label>Periodo</label>
                                    <input type="text" id="cpCompraPeriodo" readonly class="campo-input campo-readonly">
                                </div>
                                <div class="campo-grupo">
                                    <label>CAR SUNAT</label>
                                    <input type="text" id="cpCompraCarSunat" class="campo-input">
                                </div>
                            </div>
                            <div class="row-campos seis-columnas">
                                <div class="campo-grupo">
                                    <label>Fecha de Emisión</label>
                                    <input type="date" id="cpCompraFechaEmision" class="campo-input">
                                </div>
                                <div class="campo-grupo">
                                    <label>Fecha Vcto/Pago</label>
                                    <input type="date" id="cpCompraFechaVcto" class="campo-input">
                                </div>
                                <div class="campo-grupo">
                                    <label>Tipo de CP</label>
                                    <select id="cpCompraTipoCP" class="campo-select">
                                        <option value="">Seleccionar</option>
                                        <option value="01">01 - Factura</option>
                                        <option value="03">03 - Boleta de Venta</option>
                                        <option value="07">07 - Nota de Crédito</option>
                                        <option value="08">08 - Nota de Débito</option>
                                        <option value="14">14 - Recibo Servicios Públicos</option>
                                        <option value="46">46 - Constancia de Depósito</option>
                                        <option value="50">50 - DAM</option>
                                        <option value="91">91 - CP emitido por No Domiciliado</option>
                                    </select>
                                </div>
                                <div class="campo-grupo">
                                    <label>Serie CP</label>
                                    <input type="text" id="cpCompraSerie" class="campo-input" maxlength="4" placeholder="Serie CP">
                                </div>
                                <div class="campo-grupo">
                                    <label>Año</label>
                                    <input type="text" id="cpCompraAnio" class="campo-input" maxlength="4" placeholder="Año">
                                </div>
                                <div class="campo-grupo">
                                    <label>Nro CP o Doc Nro Inicial (Rango) o DAM/DSI</label>
                                    <input type="text" id="cpCompraNroInicial" class="campo-input" placeholder="Nro CP o Doc Nro Inicial">
                                </div>
                            </div>
                            <div class="row-campos seis-columnas">
                                <div class="campo-grupo">
                                    <label>Nro Final (Rango)</label>
                                    <input type="text" id="cpCompraNroFinal" class="campo-input campo-readonly" placeholder="Nro Final" readonly>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Datos del Proveedor -->
                    <div class="seccion-agregar-cp">
                        <div class="seccion-titulo">Datos del Proveedor</div>
                        <div class="seccion-contenido">
                            <div class="row-campos tres-columnas">
                                <div class="campo-grupo">
                                    <label>Tipo Doc Identidad</label>
                                    <select id="cpCompraTipoDocId" class="campo-select">
                                        <option value="">Seleccionar</option>
                                        <option value="1">1 - DNI</option>
                                        <option value="4">4 - Carnet de Extranjería</option>
                                        <option value="6" selected>6 - RUC</option>
                                        <option value="7">7 - Pasaporte</option>
                                        <option value="A">A - Cédula Diplomática</option>
                                    </select>
                                </div>
                                <div class="campo-grupo">
                                    <label>Nro Doc Identidad</label>
                                    <input type="text" id="cpCompraNroDocId" class="campo-input" placeholder="Nro Doc Identidad">
                                </div>
                                <div class="campo-grupo">
                                    <label>Apellidos Nombres / Razón Social</label>
                                    <input type="text" id="cpCompraRazonSocialProv" class="campo-input" placeholder="Apellidos Nombres / Razón Social">
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Detalle del CP -->
                    <div class="seccion-agregar-cp">
                        <div class="seccion-titulo">Detalle del CP</div>
                        <div class="seccion-contenido">
                            <div class="row-campos cinco-columnas">
                                <div class="campo-grupo">
                                    <label>Base Imp Dest Grav</label>
                                    <input type="number" id="cpCompraBIDestGrav" class="campo-input" step="0.01" value="0.00" oninput="calcularTotalCPCompra()">
                                </div>
                                <div class="campo-grupo">
                                    <label>Valor Adq No Grav</label>
                                    <input type="number" id="cpCompraValorAdqNoGrav" class="campo-input" step="0.01" value="0.00" oninput="calcularTotalCPCompra()">
                                </div>
                                <div class="campo-grupo">
                                    <label>Tipo de Cambio</label>
                                    <input type="number" id="cpCompraTipoCambio" class="campo-input" step="0.001" value="0.000">
                                </div>
                                <div class="campo-grupo">
                                    <label>Clasif de Bss Sss</label>
                                    <select id="cpCompraClasifBssSss" class="campo-select">
                                        <option value="">Seleccionar</option>
                                        <option value="1">1 - Gravado</option>
                                        <option value="2">2 - No Gravado</option>
                                        <option value="3">3 - Mixto</option>
                                    </select>
                                </div>
                                <div class="campo-grupo">
                                    <label>Marca de Ope Sujeta a Detracción</label>
                                    <input type="text" id="cpCompraMarcaDetraccion" class="campo-input" placeholder="Marca de Ope Sujeta a Detra">
                                </div>
                            </div>
                            <div class="row-campos cinco-columnas">
                                <div class="campo-grupo">
                                    <label>IGV / IPM Dest Grav</label>
                                    <input type="number" id="cpCompraIGVDestGrav" class="campo-input" step="0.01" value="0.00" oninput="calcularTotalCPCompra()">
                                </div>
                                <div class="campo-grupo">
                                    <label>ISC que se puede deducir</label>
                                    <input type="number" id="cpCompraISC" class="campo-input" step="0.01" value="0.00" oninput="calcularTotalCPCompra()">
                                </div>
                                <div class="campo-grupo">
                                    <label>Fecha Emisión Doc Modificado</label>
                                    <input type="date" id="cpCompraFechaDocMod" class="campo-input">
                                </div>
                                <div class="campo-grupo">
                                    <label>ID Proyecto Operadores/Partícipes</label>
                                    <input type="text" id="cpCompraIdProyecto" class="campo-input" placeholder="ID Proyecto Operadores/Part">
                                </div>
                                <div class="campo-grupo">
                                    <label>Tipo de Nota de Crédito o Débito</label>
                                    <input type="text" id="cpCompraTipoNota" class="campo-input" placeholder="Tipo de Nota de Crédito o Dé">
                                </div>
                            </div>
                            <div class="row-campos cinco-columnas">
                                <div class="campo-grupo">
                                    <label>Base Imp Dest Grav No Grav</label>
                                    <input type="number" id="cpCompraBIDestGravNoGrav" class="campo-input" step="0.01" value="0.00">
                                </div>
                                <div class="campo-grupo">
                                    <label>ICBPER</label>
                                    <input type="number" id="cpCompraICBPER" class="campo-input" step="0.01" value="0.00" oninput="calcularTotalCPCompra()">
                                </div>
                                <div class="campo-grupo">
                                    <label>Tipo CP Modificado</label>
                                    <select id="cpCompraTipoCPMod" class="campo-select">
                                        <option value="">Seleccionar</option>
                                        <option value="01">01 - Factura</option>
                                        <option value="03">03 - Boleta</option>
                                    </select>
                                </div>
                                <div class="campo-grupo">
                                    <label>Porc Participación</label>
                                    <input type="number" id="cpCompraPorcParticipacion" class="campo-input" step="0.01" value="00.0">
                                </div>
                                <div class="campo-grupo">
                                    <label>Estado del Comprobante de Pago</label>
                                    <input type="text" id="cpCompraEstadoCP" class="campo-input" placeholder="Estado del Comprobante de l">
                                </div>
                            </div>
                            <div class="row-campos cinco-columnas">
                                <div class="campo-grupo">
                                    <label>IGV / IMP Dest Grav No Grav</label>
                                    <input type="number" id="cpCompraIGVDestGravNoGrav" class="campo-input" step="0.01" value="0.00">
                                </div>
                                <div class="campo-grupo">
                                    <label>Otros Trib Cargos y Descuentos</label>
                                    <input type="number" id="cpCompraOtrosTrib" class="campo-input" step="0.01" value="0.00" oninput="calcularTotalCPCompra()">
                                </div>
                                <div class="campo-grupo">
                                    <label>Serie CP Modificado</label>
                                    <input type="text" id="cpCompraSerieCPMod" class="campo-input" placeholder="Serie CP Modificado">
                                </div>
                                <div class="campo-grupo">
                                    <label>Imp Materia de Beneficio Ley 31053</label>
                                    <input type="number" id="cpCompraImpMateriaBenef" class="campo-input" step="0.01" value="00.0">
                                </div>
                                <div class="campo-grupo">
                                    <label>Inconsistencia</label>
                                    <input type="text" id="cpCompraInconsistencia" class="campo-input" placeholder="Inconsistencia">
                                </div>
                            </div>
                            <div class="row-campos cinco-columnas">
                                <div class="campo-grupo">
                                    <label>Base Imp Dest No Grav</label>
                                    <input type="number" id="cpCompraBIDestNoGrav" class="campo-input" step="0.01" value="0.00">
                                </div>
                                <div class="campo-grupo">
                                    <label>Total CP</label>
                                    <input type="number" id="cpCompraTotalCP" class="campo-input campo-total" step="0.01" value="0.00" readonly>
                                </div>
                                <div class="campo-grupo">
                                    <label>Cod DAM o DSI</label>
                                    <select id="cpCompraCodDAM" class="campo-select">
                                        <option value="">Seleccionar</option>
                                        <option value="1">1 - DAM</option>
                                        <option value="2">2 - DSI</option>
                                    </select>
                                </div>
                                <div class="campo-grupo">
                                    <label>CAR Orig/Indicador Exc o Inc</label>
                                    <input type="text" id="cpCompraCarOrig" class="campo-input" placeholder="CAR Orig/Indicador Exc o Inc">
                                </div>
                            </div>
                            <div class="row-campos cinco-columnas">
                                <div class="campo-grupo">
                                    <label>IGV / IMP Dest No Grav</label>
                                    <input type="number" id="cpCompraIGVDestNoGrav" class="campo-input" step="0.01" value="0.00">
                                </div>
                                <div class="campo-grupo">
                                    <label>Moneda</label>
                                    <select id="cpCompraMoneda" class="campo-select">
                                        <option value="">Seleccionar</option>
                                        <option value="PEN" selected>PEN - Soles</option>
                                        <option value="USD">USD - Dólares</option>
                                        <option value="EUR">EUR - Euros</option>
                                    </select>
                                </div>
                                <div class="campo-grupo">
                                    <label>Nro CP Modificado</label>
                                    <input type="text" id="cpCompraNroCPMod" class="campo-input" placeholder="Nro CP Modificado">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Tab Campos Libres -->
                <div id="tabCamposLibres" class="tab-content-agregar-cp">
                    <div class="seccion-agregar-cp">
                        <div class="seccion-titulo">Campos de Libre Utilización (CLU)</div>
                        <div class="seccion-contenido">
                            <div class="row-campos cinco-columnas">
                                <div class="campo-grupo">
                                    <label>CLU 1</label>
                                    <input type="text" id="cpCompraCLU1" class="campo-input">
                                </div>
                                <div class="campo-grupo">
                                    <label>CLU 2</label>
                                    <input type="text" id="cpCompraCLU2" class="campo-input">
                                </div>
                                <div class="campo-grupo">
                                    <label>CLU 3</label>
                                    <input type="text" id="cpCompraCLU3" class="campo-input">
                                </div>
                                <div class="campo-grupo">
                                    <label>CLU 4</label>
                                    <input type="text" id="cpCompraCLU4" class="campo-input">
                                </div>
                            </div>
                            <div class="row-campos">
                                <div class="campo-grupo">
                                    <label>CLU 5</label>
                                    <input type="text" id="cpCompraCLU5" class="campo-input">
                                </div>
                                <div class="campo-grupo">
                                    <label>CLU 6</label>
                                    <input type="text" id="cpCompraCLU6" class="campo-input">
                                </div>
                                <div class="campo-grupo">
                                    <label>CLU 7</label>
                                    <input type="text" id="cpCompraCLU7" class="campo-input">
                                </div>
                                <div class="campo-grupo">
                                    <label>CLU 8</label>
                                    <input type="text" id="cpCompraCLU8" class="campo-input">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer-agregar-cp">
                <button class="btn-guardar-cp" onclick="guardarCPCompra()">
                    <i class="fas fa-save"></i> Guardar
                </button>
                <button class="btn-cancelar-cp" onclick="cerrarModal('modalAgregarCPCompras')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Agregar Comprobante Simple (mantener para compatibilidad) -->
    <div class="modal-overlay" id="modalAgregar">
        <div class="modal-content modal-large">
            <div class="modal-header">
                <h3><i class="fas fa-plus-circle"></i> Agregar Comprobante de Venta</h3>
                <button class="modal-close" onclick="cerrarModal('modalAgregar')">&times;</button>
            </div>
            <div class="modal-body">
                <form id="formAgregar">
                    <div class="form-row">
                        <div class="form-group">
                            <label>Fecha de Emisión *</label>
                            <input type="date" id="fechaEmision" required>
                        </div>
                        <div class="form-group">
                            <label>Tipo de Comprobante *</label>
                            <select id="tipoComprobante" required>
                                <option value="">Seleccionar</option>
                                <option value="01">01 - Factura</option>
                                <option value="03">03 - Boleta de Venta</option>
                                <option value="07">07 - Nota de Crédito</option>
                                <option value="08">08 - Nota de Débito</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Serie *</label>
                            <input type="text" id="serie" placeholder="F001" maxlength="4" required>
                        </div>
                        <div class="form-group">
                            <label>Número *</label>
                            <input type="text" id="numero" placeholder="00000001" maxlength="8" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>RUC/DNI Cliente</label>
                            <input type="text" id="rucCliente" maxlength="11">
                        </div>
                        <div class="form-group">
                            <label>Razón Social / Nombre</label>
                            <input type="text" id="nombreCliente">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Base Imponible *</label>
                            <input type="number" id="baseImponible" step="0.01" oninput="calcularIGV()" required>
                        </div>
                        <div class="form-group">
                            <label>IGV (18%)</label>
                            <input type="text" id="igv" readonly>
                        </div>
                        <div class="form-group">
                            <label>Total</label>
                            <input type="text" id="total" readonly>
                        </div>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="cerrarModal('modalAgregar')">Cancelar</button>
                <button class="btn-modal guardar" onclick="guardarComprobante()">
                    <i class="fas fa-save"></i> Guardar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Importar Archivo Ventas -->
    <div class="modal-overlay" id="modalImportarVentas">
        <div class="modal-content modal-importar">
            <div class="modal-header modal-header-importar">
                <h3>Importación de CP</h3>
                <button class="modal-close" onclick="cerrarModal('modalImportarVentas')">&times;</button>
            </div>
            <div class="modal-body">
                <p class="importar-saludo">Señor contribuyente:</p>
                <p class="importar-texto">El archivo TXT que usted usara para importar la información de los comprobantes, debe estar zipeado (comprimido).</p>
                
                <div class="form-importar-sunat">
                    <label>Archivo a importar:</label>
                    <div class="input-file-group-sunat">
                        <input type="text" id="nombreArchivoVentas" placeholder="Ningún archivo seleccionado" readonly class="input-archivo">
                        <input type="file" id="archivoVentas" accept=".zip" style="display:none" onchange="archivoVentasSeleccionado()">
                        <button class="btn-examinar" onclick="document.getElementById('archivoVentas').click()">
                            Examinar
                        </button>
                    </div>
                </div>
            </div>
            <div class="modal-footer modal-footer-importar">
                <button class="btn-cargar-archivo" onclick="cargarArchivoVentas()">
                    <i class="fas fa-check"></i> Cargar archivo
                </button>
                <button class="btn-cancelar-archivo" onclick="cerrarModal('modalImportarVentas')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Mensaje de resultado importación -->
    <div class="modal-overlay" id="modalMensajeImportar">
        <div class="modal-content modal-mensaje">
            <div class="modal-header modal-header-mensaje">
                <h3>Mensaje</h3>
                <button class="modal-close" onclick="cerrarModal('modalMensajeImportar')">&times;</button>
            </div>
            <div class="modal-body">
                <p id="textoMensajeImportar"></p>
                <p id="textoMensajeImportarSecundario" class="texto-naranja"></p>
            </div>
            <div class="modal-footer modal-footer-mensaje">
                <button class="btn-aceptar-mensaje" onclick="cerrarModal('modalMensajeImportar')">
                    Aceptar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Reemplazar Propuesta - Registro de Ventas -->
    <div class="modal-overlay" id="modalReemplazarPropuestaVentas">
        <div class="modal-content modal-large">
            <div class="modal-header">
                <h3><i class="fas fa-redo"></i> Reemplazo de la Propuesta del RVIE</h3>
                <button class="modal-close" onclick="cerrarModal('modalReemplazarPropuestaVentas')">&times;</button>
            </div>
            <div class="modal-body">
                <div class="info-importar">
                    <p><strong>Señor contribuyente:</strong></p>
                    <p style="margin-top:15px;">Usted va a reemplazar la propuesta de información elaborada por la Administración Tributaria - SUNAT para la generación del Registro de Ventas Electrónico.</p>
                    <p style="margin-top:15px;">Mediante la siguiente opción de carga de datos, podrá importar el archivo plano conteniendo la estructura del Registro de Ventas Electrónico que haya elaborado de acuerdo a las intrucciones sobre el contenido, señalado en ... <a href="#" style="color: #0066cc;">(link Guía de carga)</a></p>
                    <p style="margin-top:15px;">El contenido numérico de cada línea de información referida a importes debe expresarse en Moneda Nacional (Soles) a excepción de los contribuyentes que deben su contabilidad en moneda extranjera.</p>
                    <p style="margin-top:15px;">Se efectuará validaciones a la información importada verificando su consistencia, y la existencia de los comprobantes de pago consignados en ella. Seguidamente le mostrará examinar archivo y la sub opción importar. Cuando importe el archivo el sistema mostrará la información de su txt en la Opción "Preliminar del RVIE".</p>
                    <p style="margin-top:15px; background: #e8f4fc; padding: 10px; border-radius: 4px;">
                        <i class="fas fa-download" style="color: #0066cc;"></i> 
                        <strong>¿Necesita una plantilla?</strong> 
                        <a href="javascript:void(0)" onclick="descargarPlantillaVentas()" style="color: #0066cc; text-decoration: underline;">
                            Descargar archivo de ejemplo (TXT formato PLE 14.1)
                        </a>
                    </p>
                </div>
                <div class="form-importar">
                    <label>Archivo a importar</label>
                    <div class="input-file-group">
                        <input type="text" id="nombreArchivoReemplazarVentas" placeholder="Ningún archivo seleccionado" readonly>
                        <input type="file" id="archivoReemplazarVentas" accept=".zip,.txt" style="display:none" onchange="archivoReemplazarVentasSeleccionado()">
                        <button class="btn-sunat azul-oscuro" onclick="document.getElementById('archivoReemplazarVentas').click()">
                            <i class="fas fa-search"></i> Examinar
                        </button>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-modal guardar" onclick="cargarArchivoReemplazarVentas()">
                    <i class="fas fa-check"></i> Cargar archivo
                </button>
                <button class="btn-modal cancelar-rojo" onclick="cerrarModal('modalReemplazarPropuestaVentas')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Reemplazar Propuesta - Registro de Compras -->
    <div class="modal-overlay" id="modalReemplazarPropuestaCompras">
        <div class="modal-content modal-large">
            <div class="modal-header">
                <h3><i class="fas fa-redo"></i> Reemplazo de la Propuesta del RCE</h3>
                <button class="modal-close" onclick="cerrarModal('modalReemplazarPropuestaCompras')">&times;</button>
            </div>
            <div class="modal-body">
                <div class="info-importar">
                    <p><strong>Señor contribuyente:</strong></p>
                    <p style="margin-top:15px;">Usted va a reemplazar la propuesta de información elaborada por la Administración Tributaria - SUNAT para la generación del Registro de Compras Electrónico.</p>
                    <p style="margin-top:15px;">Mediante la siguiente opción de carga de datos, podrá importar el archivo plano conteniendo la estructura del Registro de Compras Electrónico que haya elaborado de acuerdo a las instrucciones sobre el contenido, señalado en ... <a href="#" style="color: #0066cc;">(link Guía de carga)</a></p>
                    <p style="margin-top:15px;">El contenido numérico de cada línea de información referida a importes debe expresarse en Moneda Nacional (Soles) a excepción de los contribuyentes que deben su contabilidad en moneda extranjera.</p>
                    <p style="margin-top:15px;">Se efectuará validaciones a la información importada verificando su consistencia, y la existencia de los comprobantes de pago consignados en ella. Seguidamente le mostrará examinar archivo y la sub opción importar. Cuando importe el archivo el sistema mostrará la información de su txt en la Opción "Preliminar del RCE".</p>
                    <p style="margin-top:15px; background: #e8f4fc; padding: 10px; border-radius: 4px;">
                        <i class="fas fa-download" style="color: #0066cc;"></i> 
                        <strong>¿Necesita una plantilla?</strong> 
                        <a href="javascript:void(0)" onclick="descargarPlantillaCompras()" style="color: #0066cc; text-decoration: underline;">
                            Descargar archivo de ejemplo (TXT formato PLE 8.1)
                        </a>
                        <br><small style="color: #666;"><em>Nota: Los recibos de servicios (tipo 14) no requieren serie.</em></small>
                    </p>
                </div>
                <div class="form-importar">
                    <label>Archivo a importar</label>
                    <div class="input-file-group">
                        <input type="text" id="nombreArchivoReemplazarCompras" placeholder="Ningún archivo seleccionado" readonly>
                        <input type="file" id="archivoReemplazarCompras" accept=".zip,.txt" style="display:none" onchange="archivoReemplazarComprasSeleccionado()">
                        <button class="btn-sunat azul-oscuro" onclick="document.getElementById('archivoReemplazarCompras').click()">
                            <i class="fas fa-search"></i> Examinar
                        </button>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-modal guardar" onclick="cargarArchivoReemplazarCompras()">
                    <i class="fas fa-check"></i> Cargar archivo
                </button>
                <button class="btn-modal cancelar-rojo" onclick="cerrarModal('modalReemplazarPropuestaCompras')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Importar Archivo Compras (legacy - mantener por compatibilidad) -->
    <div class="modal-overlay" id="modalImportarCompras">
        <div class="modal-content modal-large">
            <div class="modal-header">
                <h3><i class="fas fa-redo"></i> Reemplazar Propuesta - Registro de Compras</h3>
                <button class="modal-close" onclick="cerrarModal('modalImportarCompras')">&times;</button>
            </div>
            <div class="modal-body">
                <div class="info-importar">
                    <p>Mediante la siguiente opción de carga de datos, podrá reemplazar la propuesta del Registro de Compras Electrónico con su propia información.</p>
                    <p style="margin-top:15px;">El contenido numérico de cada línea de información referida a importes debe expresarse en Moneda Nacional (Soles).</p>
                    <p style="margin-top:15px;">Al cargar el archivo, el sistema <strong>actualizará la Propuesta</strong> y mostrará la información en la opción <strong>"Preliminar del RCE"</strong>.</p>
                    <p style="margin-top:15px; font-weight:600;">El archivo de texto (txt) a importar debe estar comprimido en formato zip.</p>
                </div>
                <div class="form-importar">
                    <label>Archivo a importar</label>
                    <div class="input-file-group">
                        <input type="text" id="nombreArchivoCompras" placeholder="Ningún archivo seleccionado" readonly>
                        <input type="file" id="archivoCompras" accept=".zip,.txt" style="display:none" onchange="archivoComprasSeleccionado()">
                        <button class="btn-sunat azul-oscuro" onclick="document.getElementById('archivoCompras').click()">
                            <i class="fas fa-search"></i> Examinar
                        </button>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-modal guardar" onclick="cargarArchivoComprasReemplazo()">
                    <i class="fas fa-check"></i> Cargar archivo
                </button>
                <button class="btn-modal cancelar-rojo" onclick="cerrarModal('modalImportarCompras')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmación No Domiciliados -->
    <div class="modal-overlay" id="modalNoDomiciliados">
        <div class="modal-content">
            <div class="modal-header">
                <h3>Mensaje de confirmación</h3>
                <button class="modal-close" onclick="cerrarModal('modalNoDomiciliados')">&times;</button>
            </div>
            <div class="modal-body">
                <p>Estimado contribuyente ¿tiene operaciones con sujetos No Domiciliados?</p>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="responderNoDomiciliados(false)">No</button>
                <button class="btn-modal guardar" onclick="responderNoDomiciliados(true)">Sí</button>
            </div>
        </div>
    </div>

    <!-- Modal Agregar Compra -->
    <div class="modal-overlay" id="modalAgregarCompra">
        <div class="modal-content modal-large">
            <div class="modal-header">
                <h3><i class="fas fa-plus-circle"></i> Agregar Comprobante de Compra</h3>
                <button class="modal-close" onclick="cerrarModal('modalAgregarCompra')">&times;</button>
            </div>
            <div class="modal-body">
                <form id="formAgregarCompra">
                    <div class="form-row">
                        <div class="form-group">
                            <label>Fecha de Emisión *</label>
                            <input type="date" id="fechaEmisionCompra" required>
                        </div>
                        <div class="form-group">
                            <label>Fecha de Vencimiento/Pago</label>
                            <input type="date" id="fechaVtoCompra">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Tipo de Comprobante *</label>
                            <select id="tipoComprobanteCompra" required>
                                <option value="">Seleccionar</option>
                                <option value="01">01 - Factura</option>
                                <option value="07">07 - Nota de Crédito</option>
                                <option value="08">08 - Nota de Débito</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Serie *</label>
                            <input type="text" id="serieCompra" placeholder="F001" maxlength="4" required>
                        </div>
                        <div class="form-group">
                            <label>Número *</label>
                            <input type="text" id="numeroCompra" placeholder="00000001" maxlength="8" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>RUC Proveedor *</label>
                            <input type="text" id="rucProveedor" maxlength="11" required>
                        </div>
                        <div class="form-group">
                            <label>Razón Social Proveedor</label>
                            <input type="text" id="nombreProveedor">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Base Imponible *</label>
                            <input type="number" id="baseImponibleCompra" step="0.01" oninput="calcularIGVCompra()" required>
                        </div>
                        <div class="form-group">
                            <label>IGV (18%)</label>
                            <input type="text" id="igvCompra" readonly>
                        </div>
                        <div class="form-group">
                            <label>Total</label>
                            <input type="text" id="totalCompra" readonly>
                        </div>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="cerrarModal('modalAgregarCompra')">Cancelar</button>
                <button class="btn-modal guardar" onclick="guardarComprobanteCompra()">
                    <i class="fas fa-save"></i> Guardar
                </button>
            </div>
        </div>
    </div>

    <!-- ========== MODALES ANEXO 8 - IMPORTAR COMPROBANTES RCE ========== -->
    
    <!-- Modal Importar Nuevos Comprobantes de Pago (Anexo 8) -->
    <div class="modal-overlay" id="modalImportarNuevosCP">
        <div class="modal-content modal-importar-sunat">
            <div class="modal-header modal-header-azul">
                <h3>Importar Nuevos Comprobantes de Pago</h3>
                <button class="modal-close" onclick="cerrarModal('modalImportarNuevosCP')">&times;</button>
            </div>
            <div class="modal-body">
                <p class="texto-info-importar">
                    El archivo de texto (txt) a importar debe estar comprimido en formato zip.
                </p>
                <div class="form-group-archivo-sunat">
                    <label>Archivo a importar</label>
                    <div class="input-archivo-container-sunat">
                        <input type="text" id="nombreArchivoNuevosCP" class="input-archivo-nombre-sunat" readonly placeholder="Ningún archivo seleccionado">
                        <button class="btn-examinar-sunat" onclick="document.getElementById('inputArchivoNuevosCP').click()">
                            <i class="fas fa-search"></i> Examinar
                        </button>
                    </div>
                    <input type="file" id="inputArchivoNuevosCP" accept=".zip" style="display:none" onchange="seleccionarArchivoNuevosCP(this)">
                </div>
            </div>
            <div class="modal-footer modal-footer-importar">
                <button class="btn-cargar-archivo" onclick="cargarArchivoNuevosCP()">
                    <i class="fas fa-check"></i> Cargar archivo
                </button>
                <button class="btn-cancelar-archivo" onclick="cerrarModal('modalImportarNuevosCP')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Importar Datos Complementarios de los CP de la Propuesta (Anexo 8) -->
    <div class="modal-overlay" id="modalImportarDatosComplementarios">
        <div class="modal-content modal-importar-sunat">
            <div class="modal-header modal-header-azul">
                <h3>Importar Datos Complementarios de los CP de la Propuesta</h3>
                <button class="modal-close" onclick="cerrarModal('modalImportarDatosComplementarios')">&times;</button>
            </div>
            <div class="modal-body">
                <p class="texto-info-importar">
                    El archivo de texto (txt) a importar debe estar comprimido en formato zip.
                </p>
                <div class="form-group-archivo-sunat">
                    <label>Archivo a importar</label>
                    <div class="input-archivo-container-sunat">
                        <input type="text" id="nombreArchivoDatosComp" class="input-archivo-nombre-sunat" readonly placeholder="Ningún archivo seleccionado">
                        <button class="btn-examinar-sunat" onclick="document.getElementById('inputArchivoDatosComp').click()">
                            <i class="fas fa-search"></i> Examinar
                        </button>
                    </div>
                    <input type="file" id="inputArchivoDatosComp" accept=".zip" style="display:none" onchange="seleccionarArchivoDatosComp(this)">
                </div>
            </div>
            <div class="modal-footer modal-footer-importar">
                <button class="btn-cargar-archivo" onclick="cargarArchivoDatosComp()">
                    <i class="fas fa-check"></i> Cargar archivo
                </button>
                <button class="btn-cancelar-archivo" onclick="cerrarModal('modalImportarDatosComplementarios')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Incluir/Excluir Comprobantes de Pago (Anexo 8) -->
    <div class="modal-overlay" id="modalIncluirExcluirCP">
        <div class="modal-content modal-importar-sunat">
            <div class="modal-header modal-header-azul">
                <h3>Incluir/Excluir Comprobantes de Pago</h3>
                <button class="modal-close" onclick="cerrarModal('modalIncluirExcluirCP')">&times;</button>
            </div>
            <div class="modal-body">
                <p class="texto-info-importar">
                    El archivo de texto (txt) a importar debe estar comprimido en formato zip.
                </p>
                <div class="form-group-archivo-sunat">
                    <label>Archivo a importar</label>
                    <div class="input-archivo-container-sunat">
                        <input type="text" id="nombreArchivoInclExcl" class="input-archivo-nombre-sunat" readonly placeholder="Ningún archivo seleccionado">
                        <button class="btn-examinar-sunat" onclick="document.getElementById('inputArchivoInclExcl').click()">
                            <i class="fas fa-search"></i> Examinar
                        </button>
                    </div>
                    <input type="file" id="inputArchivoInclExcl" accept=".zip" style="display:none" onchange="seleccionarArchivoInclExcl(this)">
                </div>
            </div>
            <div class="modal-footer modal-footer-importar">
                <button class="btn-cargar-archivo" onclick="cargarArchivoInclExcl()">
                    <i class="fas fa-check"></i> Cargar archivo
                </button>
                <button class="btn-cancelar-archivo" onclick="cerrarModal('modalIncluirExcluirCP')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Importar No Domiciliados -->
    <div class="modal-overlay" id="modalImportarNoDomiciliados">
        <div class="modal-content modal-medium">
            <div class="modal-header modal-header-azul">
                <h3>Carga Registro de Compra No Domiciliados</h3>
                <button class="modal-close" onclick="cerrarModal('modalImportarNoDomiciliados')">&times;</button>
            </div>
            <div class="modal-body">
                <p class="info-archivo">El archivo de texto (txt) a importar debe estar comprimido en formato zip.</p>
                <div class="form-group-archivo">
                    <label>Archivo a importar</label>
                    <div class="input-archivo-container">
                        <input type="text" id="nombreArchivoND" class="input-archivo-nombre" readonly placeholder="Ningún archivo seleccionado">
                        <button class="btn-examinar" onclick="document.getElementById('inputArchivoND').click()">
                            <i class="fas fa-search"></i> Examinar
                        </button>
                    </div>
                    <input type="file" id="inputArchivoND" accept=".zip,.txt" style="display:none" onchange="seleccionarArchivoNoDomiciliados(this)">
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-modal guardar" onclick="cargarArchivoNoDomiciliados()">
                    <i class="fas fa-check"></i> Cargar archivo
                </button>
                <button class="btn-modal cancelar-rojo" onclick="cerrarModal('modalImportarNoDomiciliados')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Ticket Generado -->
    <div class="modal-overlay" id="modalTicketGenerado">
        <div class="modal-content modal-medium">
            <div class="modal-header modal-header-azul">
                <h3>Ticket Generado</h3>
                <button class="modal-close" onclick="cerrarModal('modalTicketGenerado')">&times;</button>
            </div>
            <div class="modal-body">
                <p>Estimado Contribuyente, nos encontramos procesando su archivo. El número de ticket generado es 
                <strong id="numeroTicketGenerado">20250100000005</strong>, para verificar el estado del ticket puede consultarlo a través de la sub opción 
                <strong>Estado de Envío de Ticket RCE</strong> de la opción "Consultas y Descargas" de la pestaña "Información de Gestión".</p>
            </div>
            <div class="modal-footer">
                <button class="btn-modal guardar" onclick="aceptarTicketGenerado()">Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmación Registrar Preliminar ND -->
    <div class="modal-overlay" id="modalConfirmacionRegistrarND">
        <div class="modal-content modal-medium">
            <div class="modal-header modal-header-azul">
                <h3>Mensaje de confirmación</h3>
                <button class="modal-close" onclick="cerrarModal('modalConfirmacionRegistrarND')">&times;</button>
            </div>
            <div class="modal-body">
                <p>Estimado Contribuyente, ¿está seguro que desea generar el Preliminar Registrado del RCE con movimiento y RC Información de Operaciones con Sujetos No Domiciliados con movimiento?</p>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="cerrarModal('modalConfirmacionRegistrarND')">No</button>
                <button class="btn-modal guardar" onclick="confirmarRegistrarPreliminarND()">Sí</button>
            </div>
        </div>
    </div>

    <!-- Modal Detalle Preliminar RCE -->
    <div class="modal-overlay" id="modalDetallePreliminarRCE">
        <div class="modal-content modal-xlarge">
            <div class="modal-header modal-header-azul">
                <h3>Detalle del Preliminar Registrado - RCE</h3>
                <button class="modal-close" onclick="cerrarModal('modalDetallePreliminarRCE')">&times;</button>
            </div>
            <div class="modal-body">
                <div class="info-detalle-preliminar">
                    <div class="dato-detalle">
                        <span class="label">Período:</span>
                        <span class="valor" id="detallePeriodoRCE">2025-12</span>
                    </div>
                    <div class="dato-detalle">
                        <span class="label">Estado:</span>
                        <span class="valor estado-registrado">Registrado</span>
                    </div>
                </div>
                <div class="tabla-scroll-container">
                    <table class="data-table" id="tablaDetallePreliminarRCE">
                        <thead>
                            <tr>
                                <th>N°</th>
                                <th>Fecha Emisión</th>
                                <th>Tipo CP</th>
                                <th>Serie</th>
                                <th>Número</th>
                                <th>RUC Proveedor</th>
                                <th>Razón Social</th>
                                <th>Base Imponible</th>
                                <th>IGV</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody id="tbodyDetallePreliminarRCE">
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="cerrarModal('modalDetallePreliminarRCE')">Cerrar</button>
            </div>
        </div>
    </div>

    <!-- Modal Detalle Preliminar RVIE -->
    <div class="modal-overlay" id="modalDetallePreliminarRVIE">
        <div class="modal-content modal-xlarge">
            <div class="modal-header modal-header-azul">
                <h3>Detalle del Preliminar Registrado - RVIE</h3>
                <button class="modal-close" onclick="cerrarModal('modalDetallePreliminarRVIE')">&times;</button>
            </div>
            <div class="modal-body">
                <div class="info-detalle-preliminar">
                    <div class="dato-detalle">
                        <span class="label">Período:</span>
                        <span class="valor" id="detallePeriodoRVIE">2025-12</span>
                    </div>
                    <div class="dato-detalle">
                        <span class="label">Estado:</span>
                        <span class="valor estado-registrado">Registrado</span>
                    </div>
                </div>
                <div class="tabla-scroll-container">
                    <table class="data-table" id="tablaDetallePreliminarRVIE">
                        <thead>
                            <tr>
                                <th>N°</th>
                                <th>Fecha Emisión</th>
                                <th>Tipo CP</th>
                                <th>Serie</th>
                                <th>Número</th>
                                <th>RUC/DNI Cliente</th>
                                <th>Razón Social</th>
                                <th>Base Imponible</th>
                                <th>IGV</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody id="tbodyDetallePreliminarRVIE">
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="cerrarModal('modalDetallePreliminarRVIE')">Cerrar</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmación Importar Ajustes Posteriores SIRE -->
    <div class="modal-overlay" id="modalConfirmImportarApSire">
        <div class="modal-content modal-medium">
            <div class="modal-header modal-header-azul">
                <h3>Mensaje de confirmación</h3>
                <button class="modal-close" onclick="cerrarModal('modalConfirmImportarApSire')">&times;</button>
            </div>
            <div class="modal-body">
                <p>¿Está seguro de importar ajustes posteriores?</p>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="cerrarModal('modalConfirmImportarApSire')">No</button>
                <button class="btn-modal aceptar" onclick="confirmarImportarAjustesSire()">Sí</button>
            </div>
        </div>
    </div>

    <!-- Modal Carga de Ajustes Posteriores SIRE -->
    <div class="modal-overlay" id="modalCargaAjustesSire">
        <div class="modal-content modal-medium">
            <div class="modal-header modal-header-azul">
                <h3>Carga Ajustes Posteriores SIRE</h3>
                <button class="modal-close" onclick="cerrarModal('modalCargaAjustesSire')">&times;</button>
            </div>
            <div class="modal-body">
                <p>El archivo de texto (txt) a importar debe estar comprimido en formato zip.</p>
                <div class="form-group-modal">
                    <label>Archivo a importar</label>
                    <div class="file-input-wrapper">
                        <input type="file" id="inputArchivoApSire" accept=".zip,.txt" style="display:none;">
                        <input type="text" id="nombreArchivoApSire" readonly placeholder="Ningún archivo seleccionado">
                        <button class="btn-examinar" onclick="document.getElementById('inputArchivoApSire').click()">
                            <i class="fas fa-search"></i> Examinar
                        </button>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-modal aceptar" onclick="cargarArchivoAjustesSire()">
                    <i class="fas fa-check"></i> Cargar archivo
                </button>
                <button class="btn-modal cancelar-rojo" onclick="cerrarModal('modalCargaAjustesSire')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmación Importar Ajustes Períodos Anteriores -->
    <div class="modal-overlay" id="modalConfirmImportarApPerAnt">
        <div class="modal-content modal-medium">
            <div class="modal-header modal-header-azul">
                <h3>Mensaje de confirmación</h3>
                <button class="modal-close" onclick="cerrarModal('modalConfirmImportarApPerAnt')">&times;</button>
            </div>
            <div class="modal-body">
                <p>¿Está seguro de importar ajustes posteriores?</p>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="cerrarModal('modalConfirmImportarApPerAnt')">No</button>
                <button class="btn-modal aceptar" onclick="confirmarImportarAjustesPerAnt()">Sí</button>
            </div>
        </div>
    </div>

    <!-- Modal Carga de Ajustes Períodos Anteriores SIRE -->
    <div class="modal-overlay" id="modalCargaAjustesPerAnt">
        <div class="modal-content modal-medium">
            <div class="modal-header modal-header-azul">
                <h3>Carga Ajustes de Períodos Anteriores SIRE</h3>
                <button class="modal-close" onclick="cerrarModal('modalCargaAjustesPerAnt')">&times;</button>
            </div>
            <div class="modal-body">
                <p>El archivo de texto (txt) a importar debe estar comprimido en formato zip.</p>
                <div class="form-group-modal">
                    <label>Archivo a importar</label>
                    <div class="file-input-wrapper">
                        <input type="file" id="inputArchivoApPerAnt" accept=".zip,.txt" style="display:none;">
                        <input type="text" id="nombreArchivoApPerAnt" readonly placeholder="Ningún archivo seleccionado">
                        <button class="btn-examinar" onclick="document.getElementById('inputArchivoApPerAnt').click()">
                            <i class="fas fa-search"></i> Examinar
                        </button>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-modal aceptar" onclick="cargarArchivoAjustesPerAnt()">
                    <i class="fas fa-check"></i> Cargar archivo
                </button>
                <button class="btn-modal cancelar-rojo" onclick="cerrarModal('modalCargaAjustesPerAnt')">
                    <i class="fas fa-times"></i> Cancelar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Ticket Ajustes Generado -->
    <div class="modal-overlay" id="modalTicketAjustes">
        <div class="modal-content modal-medium">
            <div class="modal-header modal-header-azul">
                <h3>Ticket Generado</h3>
                <button class="modal-close" onclick="cerrarModal('modalTicketAjustes')">&times;</button>
            </div>
            <div class="modal-body">
                <p><strong>Estimado Contribuyente</strong>, nos encontramos procesando su archivo. El número de ticket generado es <strong id="numTicketAjustes">20240100000023</strong>, para verificar el estado del ticket puede consultarlo a través de la sub opción <strong>Estado de Envío de Ticket RCE</strong> de la opción "Consultas y Descargas" de la pestaña "Información de Gestión".</p>
            </div>
            <div class="modal-footer">
                <button class="btn-modal aceptar" onclick="aceptarTicketAjustes()">Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmación Envío Ajustes -->
    <div class="modal-overlay" id="modalConfirmEnvioAjustes">
        <div class="modal-content modal-medium">
            <div class="modal-header modal-header-azul">
                <h3>Mensaje de confirmación</h3>
                <button class="modal-close" onclick="cerrarModal('modalConfirmEnvioAjustes')">&times;</button>
            </div>
            <div class="modal-body">
                <p>¿Desea enviar ajustes posteriores?</p>
            </div>
            <div class="modal-footer">
                <button class="btn-modal cancelar" onclick="cerrarModal('modalConfirmEnvioAjustes')">No</button>
                <button class="btn-modal aceptar" onclick="confirmarEnvioAjustes()">Sí</button>
            </div>
        </div>
    </div>

    <script src="js/sire.js"></script>
</body>
</html>