<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Consultas y Reportes - T-Registro</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/t-registro.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/consultas-reportes-tr.css?v=<?php echo time(); ?>">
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
        <aside class="sidebar" id="sidebarTR">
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
                    <a href="carga-masiva.php" class="menu-item">Carga masiva</a>
                    <a href="consultas-reportes-tr.php" class="menu-item active">Consultas y reportes</a>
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
            <div class="consultas-tr-container">
                <!-- Tabs -->
                <div class="tabs-container-tr">
                    <button class="tab-btn-tr active" id="tabConsulta" onclick="cambiarTabTR('consulta')">
                        Consulta de Información del Prestador de Servicios
                    </button>
                    <button class="tab-btn-tr" id="tabDescarga" onclick="cambiarTabTR('descarga')">
                        Descarga de Información del Prestador de Servicios
                    </button>
                </div>

                <!-- ===== TAB: CONSULTA DE INFORMACIÓN ===== -->
                <div class="tab-content-tr" id="tabContentConsulta">
                    <div class="form-container-tr">
                        <p class="instruccion-tr">Ingrese los criterios de búsqueda del prestador:</p>

                        <div class="form-row-tr">
                            <label>Categoría:</label>
                            <select id="categoriaConsulta" class="select-tr">
                                <option value="trabajador">Trabajador</option>
                                <option value="pensionista">Pensionista</option>
                                <option value="formacion">Personal en formación - Loss Modalities</option>
                                <option value="terceros">Personal de terceros</option>
                            </select>
                        </div>

                        <div class="form-row-tr">
                            <label>Tipo de Documento:</label>
                            <select id="tipoDocConsulta" class="select-tr">
                                <option value="01">L.E / DNI</option>
                                <option value="04">CARNÉ EXT.</option>
                                <option value="07">PASAPORTE</option>
                            </select>
                        </div>

                        <div class="form-row-tr">
                            <label>Número de Documento:</label>
                            <input type="text" id="numDocConsulta" class="input-tr" maxlength="15">
                        </div>

                        <div class="form-row-tr">
                            <label>Fecha de Nacimiento:</label>
                            <input type="text" id="fechaNacConsulta" class="input-tr fecha-input"
                                placeholder="dd/mm/aaaa" maxlength="10" oninput="formatearFechaInputTR(this)">
                        </div>

                        <div class="form-row-tr">
                            <label>País emisor del Documento:</label>
                            <select id="paisConsulta" class="select-tr">
                                <option value="PERU">PERÚ</option>
                                <option value="ARGENTINA">ARGENTINA</option>
                                <option value="BRASIL">BRASIL</option>
                                <option value="CHILE">CHILE</option>
                                <option value="COLOMBIA">COLOMBIA</option>
                                <option value="ECUADOR">ECUADOR</option>
                                <option value="VENEZUELA">VENEZUELA</option>
                            </select>
                        </div>

                        <div class="seccion-checkboxes-tr">
                            <p class="label-checkboxes">Seleccione la Información a Consultar:</p>
                            <div class="checkboxes-grid">
                                <label class="checkbox-item-tr">
                                    <input type="checkbox" name="infoConsulta" value="identificacion">
                                    <span>Datos de Identificación</span>
                                </label>
                                <label class="checkbox-item-tr">
                                    <input type="checkbox" name="infoConsulta" value="laborales">
                                    <span>Datos Laborales</span>
                                </label>
                                <label class="checkbox-item-tr">
                                    <input type="checkbox" name="infoConsulta" value="seguridad">
                                    <span>Datos de Seguridad Social</span>
                                </label>
                                <label class="checkbox-item-tr">
                                    <input type="checkbox" name="infoConsulta" value="adicionales">
                                    <span>Datos adicionales referidos al ingreso</span>
                                </label>
                            </div>
                        </div>

                        <div class="botones-inferior-tr">
                            <button class="btn-limpiar-tr" onclick="limpiarConsultaTR()">Limpiar</button>
                            <button class="btn-consultar-tr" onclick="consultarPrestador()">Consultar</button>
                        </div>
                    </div>
                </div>

                <!-- ===== TAB: DESCARGA DE INFORMACIÓN ===== -->
                <div class="tab-content-tr" id="tabContentDescarga" style="display:none;">
                    <div class="form-container-tr">
                        <div class="form-row-tr descarga-row">
                            <label>Seleccione el criterio de descarga:</label>
                            <select id="criterioDescarga" class="select-tr select-descarga">
                                <option value="">-- Seleccione --</option>
                                <option value="TR3">TR3: Datos de identificación (IDE)</option>
                                <option value="TR4">TR4: Dirección (DIR)</option>
                                <option value="TR5">TR5: Datos laborales del trabajador (TRA)</option>
                                <option value="TR6">TR6: Datos de seguridad social y adicionales (SSA)</option>
                                <option value="TR7">TR7: Pensionistas (PEN)</option>
                                <option value="TR8">TR8: Personal en formación (PFL)</option>
                                <option value="TR9">TR9: Personal de terceros (TER)</option>
                                <option value="TR10">TR10: Datos de la situación educativa - Pendientes (SEP)</option>
                                <option value="TR11">TR11: Datos de la situación educativa - Todos (SET)</option>
                                <option value="TR12">TR12: Datos de trabajadores con inconsistencias en el Régimen
                                    Pensionario (RPI)</option>
                                <option value="INCONS">Registros inconsistentes y/o incompletos</option>
                            </select>
                            <button class="btn-registrar-tr" onclick="registrarPedidoDescarga()">Registrar
                                pedido</button>
                        </div>

                        <p class="nota-descarga">
                            <strong>Nota.-</strong> La descripción de los errores la encontrará en el Manual de Uso del
                            PVS T-Registro
                            (<a href="#">descárguelo aquí</a>).<br>
                            De no detectarse registros inconsistentes se generará un archivo en blanco.
                        </p>

                        <div class="seccion-pedidos-tr">
                            <h4>Pedidos Solicitados:</h4>
                            <p class="nota-pedidos">
                                <strong>Importante:</strong><br>
                                - Sólo se muestran los 8 últimos pedidos.<br>
                                - Las descargas estarán disponibles durante los 7 días siguientes a su atención.
                            </p>

                            <table class="tabla-pedidos-tr">
                                <thead>
                                    <tr>
                                        <th>Ticket</th>
                                        <th>Tipo de descarga</th>
                                        <th>Estado</th>
                                        <th>Archivo</th>
                                    </tr>
                                </thead>
                                <tbody id="tbodyPedidosTR">
                                    <tr class="fila-vacia">
                                        <td colspan="4">No hay pedidos registrados</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div class="botones-inferior-tr">
                            <button class="btn-limpiar-tr" onclick="limpiarDescargaTR()">Limpiar</button>
                            <button class="btn-actualizar-tr" onclick="actualizarPedidosTR()">Actualizar</button>
                        </div>
                    </div>
                </div>

                <!-- ===== VISTA: RESULTADO CONSULTA ===== -->
                <div class="vista-resultado-tr" id="vistaResultadoConsulta" style="display:none;">
                    <div class="resultado-header-tr">
                        <h3>Información del Prestador de Servicios</h3>
                    </div>

                    <!-- Datos de Identificación -->
                    <div class="seccion-resultado-tr" id="seccionIdentificacion">
                        <div class="seccion-header-resultado">Datos de Identificación</div>
                        <div class="seccion-body-resultado">
                            <div class="resultado-grid">
                                <div class="resultado-item">
                                    <span class="res-label">Tipo y Nro. de Documento:</span>
                                    <span class="res-value" id="resDocumento"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">País Emisor:</span>
                                    <span class="res-value" id="resPais"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Apellidos y Nombres:</span>
                                    <span class="res-value" id="resNombre"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Fecha de Nacimiento:</span>
                                    <span class="res-value" id="resFechaNac"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Sexo:</span>
                                    <span class="res-value" id="resSexo"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Estado Civil:</span>
                                    <span class="res-value" id="resEstadoCivil"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Nacionalidad:</span>
                                    <span class="res-value" id="resNacionalidad"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Situación:</span>
                                    <span class="res-value" id="resSituacion"></span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Datos Laborales -->
                    <div class="seccion-resultado-tr" id="seccionLaborales" style="display:none;">
                        <div class="seccion-header-resultado">Datos Laborales</div>
                        <div class="seccion-body-resultado">
                            <div class="resultado-grid">
                                <div class="resultado-item">
                                    <span class="res-label">Régimen Laboral:</span>
                                    <span class="res-value" id="resRegimenLaboral"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Categoría Ocupacional:</span>
                                    <span class="res-value" id="resCategoriaOcup"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Ocupación:</span>
                                    <span class="res-value" id="resOcupacion"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Tipo de Contrato:</span>
                                    <span class="res-value" id="resTipoContrato"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Fecha de Inicio:</span>
                                    <span class="res-value" id="resFechaInicio"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Periodicidad de Ingreso:</span>
                                    <span class="res-value" id="resPeriodicidad"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Jornada Laboral:</span>
                                    <span class="res-value" id="resJornada"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">Situación Especial:</span>
                                    <span class="res-value" id="resSituacionEsp"></span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Datos de Seguridad Social -->
                    <div class="seccion-resultado-tr" id="seccionSeguridad" style="display:none;">
                        <div class="seccion-header-resultado">Datos de Seguridad Social</div>
                        <div class="seccion-body-resultado">
                            <div class="resultado-grid">
                                <div class="resultado-item">
                                    <span class="res-label">Régimen Pensionario:</span>
                                    <span class="res-value" id="resRegimenPens"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">CUSPP:</span>
                                    <span class="res-value" id="resCUSPP"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">EPS/Seguro:</span>
                                    <span class="res-value" id="resEPS"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">SCTR Salud:</span>
                                    <span class="res-value" id="resSCTRSalud"></span>
                                </div>
                                <div class="resultado-item">
                                    <span class="res-label">SCTR Pensión:</span>
                                    <span class="res-value" id="resSCTRPension"></span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="botones-inferior-tr">
                        <button class="btn-imprimir-tr" onclick="imprimirResultado()">Imprimir</button>
                        <button class="btn-retornar-tr" onclick="volverConsultaTR()">Retornar</button>
                    </div>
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

    <!-- Modal de Confirmación -->
    <div id="modalConfirmacionTR" class="modal-confirmacion-tr" style="display:none;">
        <div class="modal-contenido-tr">
            <div class="modal-header-tr">
                <span class="modal-cerrar-tr" onclick="cerrarModalConfirmacion()">&times;</span>
            </div>
            <div class="modal-body-tr">
                <p id="modalMensajeTR"></p>
            </div>
            <div class="modal-footer-tr">
                <button class="btn-aceptar-modal-tr" onclick="aceptarModalConfirmacion()">Aceptar</button>
            </div>
        </div>
    </div>

    <script src="js/consultas-reportes-tr.js?v=<?php echo time(); ?>"></script>
</body>

</html>