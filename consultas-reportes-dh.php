<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Consultas y Reportes de Derechohabientes - T-Registro</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/t-registro.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/consultas-reportes-dh.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>

<body>
    <!-- Header SUNAT -->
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
                        <div class="empresa-nombre" id="dropdownEmpresaNombre">EMPRESA DEMO MYPE S.A.C.</div>
                        <div class="empresa-ruc">RUC: <span id="dropdownEmpresaRuc">20608400941</span></div>
                        <div class="empresa-usuario">Usuario: <span id="dropdownUsuario">COMPIPRO</span></div>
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
        <aside class="sidebar" id="sidebarDerechohabientes">
            <div class="sidebar-header" onclick="volverMenuSOL()">
                <i class="fas fa-home"></i>
                <span>Ir al inicio</span>
                <i class="fas fa-chevron-left" style="margin-left:auto;"></i>
            </div>

            <div class="menu-title">MI RUC Y OTROS REGISTROS</div>
            
            <!--ABCDEFGHIJKLMNOPQRSTUVWXYZ -->

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuCR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Mis Datos del RUC</span>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuCR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Actualizo información de mi RUC</span>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuCR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Reporte Tributario y Aduanero</span>
            </div>

            <div class="menu-subtitle" onclick="toggleSubmenuCR(this)">
                <i class="fas fa-caret-down"></i>
                <span>T-Registro</span>
            </div>
            <div class="submenu-items" style="display:block;">
                <div class="menu-subtitle-inner" onclick="toggleSubmenuCR(this)">
                    <i class="fas fa-caret-down"></i>
                    <span>Registro de Derechohabientes</span>
                </div>
                <div class="submenu-items-inner" style="display:block;">
                    <a href="derechohabientes.php" class="menu-item">
                        Registro
                        <i class="fas fa-chevron-right"></i>
                    </a>
                    <a href="carga-masiva-dh.php" class="menu-item">Carga Masiva</a>
                    <a href="consultas-reportes-dh.php" class="menu-item active">Consultas y reportes</a>
                </div>
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuCR(this)">
                    <i class="fas fa-caret-right"></i>
                    <span>Registro del Empleador</span>
                </div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="registro-empleador.php" class="menu-item">
                        Registro
                        <i class="fas fa-chevron-right"></i>
                    </a>
                </div>
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuCR(this)">
                    <i class="fas fa-caret-right"></i>
                    <span>Registro de Trabaj., Pension., Pers. en forma</span>
                </div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="t-registro.php" class="menu-item">
                        Registro individual
                        <i class="fas fa-chevron-right"></i>
                    </a>
                    <a href="carga-masiva.php" class="menu-item">Carga masiva</a>
                    <a href="consultas-reportes-tr.php" class="menu-item">Consultas y reportes</a>
                </div>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuCR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Registro del Trab. del Hogar y sus derechohabientes</span>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuCR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Exportadores de Servicios</span>
            </div>
        </aside>

        <!-- Contenido Principal -->
        <main class="main-content">
            <!-- ===== VISTA CONSULTA DE REGISTROS ===== -->
            <div class="consulta-container-sunat" id="consultaContainer">
                <!-- Título Principal -->
                <div class="titulo-principal-sunat">
                    Consulta de Registros
                </div>

                <!-- Sección: Datos de Titular -->
                <div class="seccion-sunat">
                    <div class="seccion-header-sunat">Datos de Titular</div>
                    <div class="seccion-body-sunat">
                        <div class="form-row-sunat">
                            <label>Tipo de documento de identidad</label>
                            <select id="tipoDocTitularCR" class="select-sunat">
                                <option value="01">01 : LIBRETA ELECTORAL O DNI</option>
                                <option value="04">04 : CARNÉ EXT.</option>
                                <option value="07">07 : PASAPORTE</option>
                            </select>
                            <button class="btn-buscar-sunat" onclick="buscarPorTitular()">Buscar</button>
                        </div>
                        <div class="form-row-sunat">
                            <label>No. Doc. identidad</label>
                            <input type="text" id="numDocTitularCR" class="input-sunat" maxlength="11">
                        </div>
                    </div>
                </div>

                <!-- Sección: Datos del Derechohabiente -->
                <div class="seccion-sunat">
                    <div class="seccion-header-sunat">Datos del Derechohabiente</div>
                    <div class="seccion-body-sunat">
                        <div class="form-row-sunat">
                            <label>Tipo de documento de identidad</label>
                            <select id="tipoDocDHCR" class="select-sunat">
                                <option value="01">01 : LIBRETA ELECTORAL O DNI</option>
                                <option value="04">04 : CARNÉ EXT.</option>
                                <option value="07">07 : PASAPORTE</option>
                            </select>
                            <button class="btn-buscar-sunat" onclick="buscarPorDerechohabiente()">Buscar</button>
                        </div>
                        <div class="form-row-sunat">
                            <label>No. Doc. identidad</label>
                            <input type="text" id="numDocDHCR" class="input-sunat" maxlength="15">
                        </div>
                        <div class="form-row-sunat">
                            <label>País emisor del documento</label>
                            <select id="paisEmisorDHCR" class="select-sunat">
                                <option value="PERU">PERÚ</option>
                                <option value="ARGENTINA">ARGENTINA</option>
                                <option value="BRASIL">BRASIL</option>
                                <option value="CHILE">CHILE</option>
                                <option value="COLOMBIA">COLOMBIA</option>
                                <option value="ECUADOR">ECUADOR</option>
                                <option value="VENEZUELA">VENEZUELA</option>
                            </select>
                        </div>
                    </div>
                </div>

                <!-- Sección: Rango de Fechas -->
                <div class="seccion-sunat">
                    <div class="seccion-header-sunat">Registro de Derechohabientes por Rango de Fechas</div>
                    <div class="seccion-body-sunat">
                        <div class="form-row-sunat">
                            <label>Fecha desde</label>
                            <input type="text" id="fechaDesdeCR" class="input-sunat fecha-input"
                                placeholder="dd/mm/aaaa" maxlength="10" oninput="formatearFechaInput(this)">
                            <button class="btn-buscar-sunat" onclick="buscarPorFechas()">Buscar</button>
                        </div>
                        <div class="form-row-sunat">
                            <label>Fecha hasta</label>
                            <input type="text" id="fechaHastaCR" class="input-sunat fecha-input"
                                placeholder="dd/mm/aaaa" maxlength="10" oninput="formatearFechaInput(this)">
                        </div>
                    </div>
                </div>

                <!-- Sección: Descargas -->
                <div class="seccion-sunat">
                    <div class="seccion-header-sunat">Descargas</div>
                    <div class="seccion-body-sunat descargas-body">
                        <div class="descargas-opciones-sunat">
                            <label class="opcion-radio-sunat">
                                <input type="radio" name="tipoDescarga" value="activos" checked>
                                <span>1. Derechohabientes Activos</span>
                            </label>
                            <label class="opcion-radio-sunat">
                                <input type="radio" name="tipoDescarga" value="baja">
                                <span>2. Derechohabientes de Baja (por Registro o de Oficio)</span>
                            </label>
                            <label class="opcion-radio-sunat">
                                <input type="radio" name="tipoDescarga" value="observados">
                                <span>3. Derechohabientes con registros observados</span>
                            </label>
                        </div>
                        <div class="descargas-acciones">
                            <button class="btn-registrar-pedido-sunat" onclick="registrarPedidoDescarga()">Registrar
                                pedido</button>
                        </div>
                    </div>
                </div>

                <!-- Tabla de Tickets de Descarga -->
                <div class="tabla-tickets-container">
                    <div class="filas-pagina-sunat">
                        <label>Filas por página:</label>
                        <select id="filasPorPaginaDescarga" class="select-mini-sunat"
                            onchange="cambiarFilasPaginaDescargas()">
                            <option value="10">10</option>
                            <option value="20">20</option>
                            <option value="50">50</option>
                        </select>
                    </div>
                    <table class="tabla-sunat">
                        <thead>
                            <tr>
                                <th style="width:100px;"></th>
                                <th>Tipo de Descarga</th>
                                <th>Estado</th>
                                <th>Archivo</th>
                                
                            </tr>
                        </thead>
                        <tbody id="tbodyDescargas">
                            <tr class="fila-vacia">
                                <td colspan="4">No hay descargas registradas</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Botón Limpiar -->
                <div class="acciones-inferior-sunat">
                    <button class="btn-limpiar-sunat" onclick="limpiarDescargas()">Limpiar</button>
                    <button class="btn-accion-sunat" onclick="actualizarListaDescargas()">Actualizar</button>
                </div>
            </div>

            <!-- ===== VISTA: DERECHOHABIENTES DEL TITULAR ===== -->
            <div class="vista-dh-titular" id="vistaDhTitular" style="display:none;">
                <div class="titulo-principal-sunat">
                    Derechohabientes del Titular
                </div>

                <div class="seccion-sunat">
                    <div class="seccion-header-sunat">Identificación del Titular</div>
                    <div class="seccion-body-sunat identificacion-titular">
                        <div class="info-titular-row">
                            <span class="info-label">Tipo y Número de Documento de Identidad:</span>
                            <span class="info-value" id="titularTipoNumDoc"></span>
                        </div>
                        <div class="info-titular-row">
                            <span class="info-label">Apellidos y Nombres:</span>
                            <span class="info-value" id="titularNombreCompleto"></span>
                        </div>
                    </div>
                </div>

                <div class="seccion-sunat">
                    <div class="seccion-header-sunat">Derechohabientes registrados</div>
                    <div class="seccion-body-sunat">
                        <div class="checkbox-ver-baja">
                            <input type="checkbox" id="verDadosBajaCR" onchange="cargarTablaDhTitular()">
                            <label for="verDadosBajaCR">Ver también derechohabientes dados de baja</label>
                        </div>
                        <div class="filas-pagina-sunat">
                            <label>Filas por página:</label>
                            <select id="filasPorPaginaDHT" class="select-mini-sunat">
                                <option value="10">10</option>
                                <option value="20">20</option>
                            </select>
                        </div>
                        <table class="tabla-sunat tabla-dh-titular">
                            <thead>
                                <tr>
                                    <th></th>
                                    <th>Doc. del Derechohabiente</th>
                                    <th>Apellido Paterno</th>
                                    <th>Apellido Materno</th>
                                    <th>Nombres</th>
                                    <th>Fec. Nacimiento</th>
                                    <th>Tipo de Vínculo</th>
                                    <th>Situación</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyDhTitular">
                                <tr class="fila-vacia">
                                    <td colspan="8">No hay derechohabientes registrados</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="acciones-inferior-sunat">
                    <button class="btn-accion-sunat" onclick="consultarDHSeleccionado()">Consultar</button>
                    <button class="btn-retornar-sunat" onclick="volverConsulta()">Retornar</button>
                </div>
            </div>

            <!-- ===== VISTA: LISTADO POR RANGO DE FECHA ===== -->
            <div class="vista-listado-fecha" id="vistaListadoFecha" style="display:none;">
                <div class="titulo-principal-sunat">
                    Listado de Derechohabientes
                </div>

                <div class="seccion-sunat">
                    <div class="seccion-header-sunat">Registro de Derechohabientes por Rango de Fecha</div>
                    <div class="seccion-body-sunat">
                        <div class="filas-pagina-sunat">
                            <label>Filas por página:</label>
                            <select id="filasPorPaginaListado" class="select-mini-sunat">
                                <option value="10">10</option>
                                <option value="20">20</option>
                            </select>
                        </div>
                        <table class="tabla-sunat tabla-listado">
                            <thead>
                                <tr>
                                    <th></th>
                                    <th>Tipo y Nro de Dcto. del Titular</th>
                                    <th>Apellidos y Nombres del titular</th>
                                    <th>Tipo y Nro de dcto. del derechohabiente</th>
                                    <th>Apellidos y nombre del derechohabiente</th>
                                    <th>Fecha de Registro</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyListadoFecha">
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="acciones-inferior-sunat">
                    <button class="btn-accion-sunat" onclick="consultarDHListado()">Consultar</button>
                    <button class="btn-retornar-sunat" onclick="volverConsulta()">Retornar</button>
                </div>
            </div>

            <!-- ===== VISTA: CONSULTA DERECHOHABIENTE (DETALLE) ===== -->
            <div class="vista-consulta-dh" id="vistaConsultaDH" style="display:none;">
                <div class="titulo-principal-sunat">
                    Consulta Derechohabiente
                </div>

                <!-- Datos de Identificación -->
                <div class="seccion-sunat">
                    <div class="seccion-header-sunat">Datos de Identificación</div>
                    <div class="seccion-body-sunat">
                        <p class="instruccion-texto">Ingrese a la opción <a href="#">Búsqueda de persona</a> e ingrese
                            los datos de identificación del derechohabiente a registrar.</p>
                        <div class="detalle-grid-sunat">
                            <div class="detalle-row">
                                <span class="det-label">Tipo de Documento:</span>
                                <span class="det-value" id="detTipoDoc">L.E / DNI</span>
                            </div>
                            <div class="detalle-row">
                                <span class="det-label">País Emisor del Documento:</span>
                                <span class="det-value" id="detPaisDoc">PERÚ</span>
                            </div>
                            <div class="detalle-row">
                                <span class="det-label">Número de Documento:</span>
                                <span class="det-value" id="detNumDoc"></span>
                            </div>
                            <div class="detalle-row">
                                <span class="det-label">Fec. Nacimiento:</span>
                                <span class="det-value" id="detFechaNac"></span>
                            </div>
                            <div class="detalle-row">
                                <span class="det-label">Apellido Paterno:</span>
                                <span class="det-value" id="detApPaterno"></span>
                            </div>
                            <div class="detalle-row">
                                <span class="det-label">Sexo:</span>
                                <span class="det-value" id="detSexo"></span>
                            </div>
                            <div class="detalle-row">
                                <span class="det-label">Apellido Materno:</span>
                                <span class="det-value" id="detApMaterno"></span>
                            </div>
                            <div class="detalle-row">
                                <span class="det-label">Estado Civil:</span>
                                <span class="det-value" id="detEstadoCivil">SOLTERO</span>
                            </div>
                            <div class="detalle-row">
                                <span class="det-label">Nombres:</span>
                                <span class="det-value" id="detNombres"></span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Vínculo Familiar -->
                <div class="seccion-sunat">
                    <div class="seccion-header-sunat">Vínculo Familiar</div>
                    <div class="seccion-body-sunat">
                        <div class="detalle-grid-sunat">
                            <div class="detalle-row">
                                <span class="det-label">Vínculo Familiar:</span>
                                <span class="det-value" id="detVinculo"></span>
                            </div>
                            <div class="detalle-row">
                                <span class="det-label">Situación de Vínculo:</span>
                                <span class="det-value" id="detSituacion">Activo</span>
                            </div>
                            <div class="detalle-row">
                                <span class="det-label">Documento que sustenta vínculo:</span>
                                <span class="det-value" id="detDocVinculo"></span>
                            </div>
                            <div class="detalle-row">
                                <span class="det-label">Nro. de doc:</span>
                                <span class="det-value" id="detNumDocVinculo"></span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Dirección del DerechoHabiente -->
                <div class="seccion-sunat">
                    <div class="seccion-header-sunat">Dirección del DerechoHabiente</div>
                    <div class="seccion-body-sunat">
                        <div class="detalle-direccion">
                            <div class="direccion-row">
                                <span class="det-label">Primera Dirección:</span>
                                <span class="det-value" id="detDireccion1"></span>
                            </div>
                            <div class="direccion-row">
                                <span class="det-label">Segunda Dirección:</span>
                                <span class="det-value" id="detDireccion2"></span>
                                <a href="#" class="link-detalle">Detalle</a>
                            </div>
                            <div class="direccion-contacto">
                                <div class="contacto-item">
                                    <span class="det-label">Cod.Ciudad</span>
                                    <span class="det-value" id="detCodCiudad"></span>
                                    <span class="det-label">Número</span>
                                    <span class="det-value" id="detTelefono"></span>
                                </div>
                                <div class="contacto-item">
                                    <span class="det-label">Teléfono:</span>
                                    <span class="det-value" id="detTelefonoCompleto"></span>
                                </div>
                                <div class="contacto-item">
                                    <span class="det-label">Correo Electrónico:</span>
                                    <span class="det-value" id="detCorreo"></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="acciones-inferior-sunat">
                    <button class="btn-imprimir-sunat" onclick="imprimirDetalle()">Imprimir</button>
                    <button class="btn-retornar-sunat" onclick="volverDesdeDetal()">Retornar</button>
                </div>
            </div>
        </main>
    </div>

    <!-- Footer -->
  <footer style="background: #0e2b6d; color: #fff; padding: 15px 30px; text-align: center; font-size: 12px;">
      <p style="margin-bottom: 8px; font-weight: 600;">Simulador SUNAT - Uso Académico Exclusivo. El alumno es
        responsable por el uso de la plataforma.</p>
      <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
        <a href="terminos.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Términos y Condiciones</a>
        <a href="privacidad.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Política de Privacidad</a>
      </div>
    </footer>

    <script src="js/consultas-reportes-dh.js?v=<?php echo time(); ?>"></script>
</body>

</html>