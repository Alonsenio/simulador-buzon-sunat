<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>T-Registro - Registro del Empleador</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/t-registro.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/registro-empleador.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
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



    <div class="main-container">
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
                <div class="menu-subtitle-inner" onclick="toggleSubmenuTR(this)">
                    <i class="fas fa-caret-down"></i>
                    <span>Registro del Empleador</span>
                </div>
                <div class="submenu-items-inner" style="display:block;">
                    <a href="registro-empleador.php" class="menu-item active">
                        Registro
                        <i class="fas fa-chevron-right"></i>
                    </a>
                </div>
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuTR(this)">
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

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuTR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Registro del Trab. del Hogar y sus derechohabientes</span>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuTR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Exportadores de Servicios</span>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuTR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Envio Reporte Tributario</span>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuTR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Establecimientos Afiliados</span>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuTR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Establecimientos Autorizados</span>
            </div>

            <div class="menu-subtitle collapsed" onclick="toggleSubmenuTR(this)">
                <i class="fas fa-caret-right"></i>
                <span>Registro Productores Mineros y Fab. Nac. Joyas D. Leg. 1552</span>
            </div>
        </aside>

        <main class="main-content">
            <!-- VISTA 1: INFO GENERAL -->
            <div id="vistaInfoGeneral" class="vista-contenido">
                <div class="modulo-titulo-emp">
                    <h1>Registro del Empleador</h1>
                </div>
                <div class="seccion-info-emp">
                    <div class="seccion-header-emp">Información General del Contribuyente (Sistema RUC)</div>
                    <div class="seccion-contenido-emp">
                        <table class="tabla-info-emp">
                            <tr>
                                <td class="label-info">Nombre/Razón Social:</td>
                                <td class="valor-info" id="infoRazonSocial">EMPRESA DEMO S.A.C.</td>
                            </tr>
                            <tr>
                                <td class="label-info">Tipo de Contribuyente:</td>
                                <td class="valor-info" id="infoTipoContrib">SOCIEDAD ANONIMA CERRADA</td>
                            </tr>
                            <tr>
                                <td class="label-info">Fecha de inicio de actividades:</td>
                                <td class="valor-info" id="infoFechaInicio">15/03/2024</td>
                            </tr>
                            <tr>
                                <td class="label-info">Estado del contribuyente:</td>
                                <td class="valor-info">ACTIVO</td>
                            </tr>
                            <tr>
                                <td class="label-info">Dependencia SUNAT:</td>
                                <td class="valor-info" id="infoDependencia">ITI.LA LIBERTAD-MEPECO</td>
                            </tr>
                            <tr>
                                <td class="label-info">Condición del domicilio fiscal:</td>
                                <td class="valor-info">HABIDO</td>
                            </tr>
                        </table>
                    </div>
                </div>
                <div class="seccion-estado-registro">
                    <table class="tabla-estado-registro">
                        <tr>
                            <td class="label-estado">Registro del Empleador en T-Registro:</td>
                            <td class="valor-estado" id="estadoTRegistro">ACTIVO</td>
                        </tr>
                    </table>
                </div>
                <div class="botones-accion-emp">
                    <button class="btn-accion-emp" id="btnAlta" onclick="mostrarFormularioAlta()" disabled title="El registro del empleador lo realiza SUNAT automáticamente al inscribirse en el RUC">Alta</button>
                    <button class="btn-accion-emp" id="btnModificacion" onclick="mostrarFormularioModificacion()">Modificación</button>
                    <button class="btn-accion-emp" id="btnBaja" onclick="mostrarFormularioBaja()" disabled title="No disponible - El registro del empleador es permanente">Baja</button>
                    <button class="btn-accion-emp" id="btnConsulta" onclick="mostrarConsulta()" disabled title="No disponible en este módulo">Consulta</button>
                </div>
                <div class="texto-ayuda">
                    Para mayor detalle respecto a las opciones e información solicitada, sírvase ingresar al siguiente enlace: <a href="#" class="link-ayuda" onclick="mostrarModal('Ayuda del T-Registro: Este módulo permite gestionar la información del empleador registrado en SUNAT.'); return false;">Ayuda del T-Registro</a>
                </div>
            </div>

            <!-- VISTA 2: FORMULARIO PRINCIPAL -->
            <div id="vistaFormulario" class="vista-contenido" style="display:none;">
                <div class="modulo-titulo-emp">
                    <h1>Registro del Empleador</h1>
                </div>
                <div class="seccion-formulario-emp">
                    <div class="seccion-header-emp">Datos del Empleador</div>
                    <div class="seccion-contenido-emp">
                        <table class="tabla-form-emp">
                            <tr>
                                <td class="label-form">Tipo de empleador:</td>
                                <td><select id="tipoEmpleador" class="campo-select-emp">
                                        <option value="SECTOR_PRIVADO">SECTOR PRIVADO</option>
                                        <option value="SECTOR_PUBLICO">SECTOR PUBLICO</option>
                                    </select></td>
                                <td class="label-form label-right">Teléfono:</td>
                                <td class="campo-telefono"><span class="sub-label-emp">Cód Ciudad + Número</span>
                                    <div class="telefono-group"><select id="codCiudad" class="campo-select-sm-emp">
                                            <option value="">-</option>
                                            <option value="1">1-LIMA Y CALLAO</option>
                                            <option value="44">44-LA LIBERTAD</option>
                                        </select><input type="text" id="numTelefono" class="campo-input-emp"></div>
                                </td>
                            </tr>
                            <tr>
                                <td class="label-form">¿Está obligado a aportar al SENATI?</td>
                                <td><label class="radio-label"><input type="radio" name="senati" value="SI">
                                        Sí</label><label class="radio-label"><input type="radio" name="senati"
                                            value="NO" checked> No</label></td>
                                <td class="label-form label-right">Correo electrónico:</td>
                                <td><input type="email" id="correoElectronico" class="campo-input-largo-emp"></td>
                            </tr>
                        </table>
                    </div>
                </div>
                <div class="seccion-formulario-emp">
                    <div class="seccion-header-emp">Datos Laborales y de Seguridad Social</div>
                    <div class="seccion-contenido-emp">
                        <table class="tabla-form-emp tabla-dos-columnas">
                            <tr>
                                <td class="label-form">¿Es una empresa inscrita en el REMYPE?</td>
                                <td class="campo-radio"><label class="radio-label"><input type="radio" name="remype"
                                            value="SI" onchange="mostrarTipoRemype()"> Sí</label><label
                                        class="radio-label"><input type="radio" name="remype" value="NO" checked
                                            onchange="ocultarTipoRemype()"> No</label></td>
                                <td class="label-form">¿Es una Empresa Promocional de personas con discapacidad?</td>
                                <td class="campo-radio"><label class="radio-label"><input type="radio"
                                            name="discapacidad" value="SI"> Sí</label><label class="radio-label"><input
                                            type="radio" name="discapacidad" value="NO" checked> No</label></td>
                            </tr>
                            <tr id="filaRemypeDetalle" style="display:none;">
                                <td colspan="2" class="campo-remype-detalle"><label class="radio-label"><input
                                            type="radio" name="tipoRemype" value="MICRO"> Microempresa</label><label
                                        class="radio-label"><input type="radio" name="tipoRemype" value="PEQUENA">
                                        Pequeña empresa</label></td>
                                <td colspan="2"></td>
                            </tr>
                            <tr>
                                <td class="label-form">¿Tiene trabajadores sin régimen pensionario?</td>
                                <td class="campo-radio"><label class="radio-label"><input type="radio" name="sinPension"
                                            value="SI"> Sí</label><label class="radio-label"><input type="radio"
                                            name="sinPension" value="NO" checked> No</label></td>
                                <td class="label-form">¿Es una Agencia Privada de Empleos?</td>
                                <td class="campo-radio"><label class="radio-label"><input type="radio" name="agencia"
                                            value="SI"> Sí</label><label class="radio-label"><input type="radio"
                                            name="agencia" value="NO" checked> No</label></td>
                            </tr>
                            <tr>
                                <td class="label-form">La empresa se dedica a:</td>
                                <td><select id="dedicacionEmpresa" class="campo-select-emp">
                                        <option value="NINGUNA">NINGUNA</option>
                                        <option value="INTERMEDIACION">INTERMEDIACIÓN</option>
                                        <option value="TERCERIZACION">TERCERIZACIÓN</option>
                                    </select></td>
                                <td class="label-form">¿Destaca o desplaza personal a otros empleadores?</td>
                                <td class="campo-radio"><label class="radio-label"><input type="radio" name="desplaza"
                                            value="SI" onchange="mostrarLinkDesplaza()"> Sí</label><label
                                        class="radio-label"><input type="radio" name="desplaza" value="NO" checked
                                            onchange="ocultarLinkDesplaza()"> No</label><span id="linkDetalleDesplaza"
                                        style="display:none;"><a href="#" class="link-detalle"
                                            onclick="abrirVistaListaDestaco(event)">Detalle</a><span
                                            class="icono-alerta">⚠️</span></span></td>
                            </tr>
                            <tr>
                                <td class="label-form">¿Desarrolla actividades de riesgo SCTR?</td>
                                <td class="campo-radio"><label class="radio-label"><input type="radio" name="sctr"
                                            value="SI" onchange="mostrarLinkSCTR()"> Sí</label><label
                                        class="radio-label"><input type="radio" name="sctr" value="NO" checked
                                            onchange="ocultarLinkSCTR()"> No</label><span id="linkDetalleSCTR"
                                        style="display:none;"><a href="#" class="link-detalle"
                                            onclick="abrirVistaDetalleSCTR(event)">Detalle</a><span
                                            class="icono-alerta">⚠️</span></span></td>
                                <td class="label-form">¿Terceros empleadores le destacan o desplazan personal?</td>
                                <td class="campo-radio"><label class="radio-label"><input type="radio" name="terceros"
                                            value="SI" onchange="mostrarLinkTerceros()"> Sí</label><label
                                        class="radio-label"><input type="radio" name="terceros" value="NO" checked
                                            onchange="ocultarLinkTerceros()"> No</label><span id="linkDetalleTerceros"
                                        style="display:none;"><a href="#" class="link-detalle"
                                            onclick="abrirVistaListaTerceros(event)">Detalle</a><span
                                            class="icono-alerta">⚠️</span></span></td>
                            </tr>
                            <tr>
                                <td class="label-form">¿Tiene trabajadores por los que aporta al SCTR?</td>
                                <td class="campo-radio"><label class="radio-label"><input type="radio" name="aportaSctr"
                                            value="SI"> Sí</label><label class="radio-label"><input type="radio"
                                            name="aportaSctr" value="NO" checked> No</label></td>
                                <td colspan="2"></td>
                            </tr>
                            <tr>
                                <td class="label-form">¿Está comprendida en el artículo 2° de la Ley N° 31110?</td>
                                <td class="campo-radio"><label class="radio-label"><input type="radio" name="agrario"
                                            value="SI" onchange="mostrarSeccionAgrario()"> Sí</label><label
                                        class="radio-label"><input type="radio" name="agrario" value="NO" checked
                                            onchange="ocultarSeccionAgrario()"> No</label></td>
                                <td colspan="2"></td>
                            </tr>
                        </table>
                        <div id="seccionAgrario" class="seccion-condicional" style="display:none;">
                            <div class="subseccion-titulo">Señale el tipo de actividad que realiza:</div>
                            <div class="opciones-agrario">
                                <label class="checkbox-label"><input type="checkbox" name="actividadAgraria" value="CULTIVO"> Agraria dedicada al cultivo y/o crianza</label>
                                <label class="checkbox-label"><input type="checkbox" name="actividadAgraria" value="AGROINDUSTRIAL"> Agroindustrial que utiliza principalmente productos agropecuarios fuera de Lima y Callao</label>
                                <label class="checkbox-label"><input type="checkbox" name="actividadAgraria" value="PRODUCTOR"> Productor agrario, incluyendo los organizados en asociaciones de productores que cumplen las condiciones establecidas en la Ley y su Reglamento</label>
                            </div>
                        </div>
                        <div class="separador-emp"></div>
                        <table class="tabla-form-emp">
                            <tr>
                                <td class="label-form">¿Tiene Supervisor o Comité de SST?</td>
                                <td><select id="supervisorSST" class="campo-select-emp">
                                        <option value="">-</option>
                                        <option value="NO_TIENE">NO TIENE</option>
                                        <option value="COMITE">COMITE</option>
                                        <option value="SUPERVISOR">SUPERVISOR</option>
                                    </select></td>
                            </tr>
                            <tr>
                                <td class="label-form">Inicio de vigencia SST</td>
                                <td><input type="text" id="fechaVigenciaSST" class="campo-fecha-emp"><a href="#"
                                        class="link-historico" onclick="mostrarHistoricoSST(); return false;">Histórico SST</a></td>
                            </tr>
                        </table>
                    </div>
                </div>
                <div class="botones-accion-emp"><button type="button" class="btn-accion-emp"
                        onclick="grabarEmpleador()">Grabar</button><button type="button" class="btn-accion-emp"
                        onclick="retornarVistaInicial()">Retornar</button></div>
            </div>

            <!-- VISTA 3: DETALLE SCTR -->
            <div id="vistaDetalleSCTR" class="vista-contenido" style="display:none;">
                <div class="modulo-titulo-emp">
                    <h1>Registro del Empleador</h1>
                </div>
                <div class="seccion-formulario-emp">
                    <div class="seccion-header-emp">Establecimientos propios (identificar centros de trabajo de riesgo)
                    </div>
                    <div class="seccion-contenido-emp">
                        <div class="busqueda-establecimiento"><label>Código del establecimiento:</label><input
                                type="text" id="codigoEstablecimientoSCTR" class="campo-input-emp"><button type="button"
                                class="btn-accion-emp" onclick="buscarEstablecimientoSCTR()">Buscar</button><button
                                type="button" class="btn-accion-emp"
                                onclick="importarEstablecimientosSCTR()">Importar</button></div>
                        <!-- NOTA DE EJEMPLO SCTR -->
                        <div class="nota-ejemplo">
                            <div class="nota-ejemplo-header"><i class="fas fa-info-circle"></i> Para fines de ejemplo o
                                prueba:</div>
                            <div class="nota-ejemplo-body">
                                <p>📍 Código: <span class="dato-copiar">0000</span> | AV. ARGENTINA NRO. 1520 LIMA -
                                    CERCADO</p>
                                <p>📍 Código: <span class="dato-copiar">0001</span> | JR. INDEPENDENCIA NRO. 456 LIMA -
                                    BREÑA</p>
                                <p>📍 Código: <span class="dato-copiar">0002</span> | CALLE LOS PINOS NRO. 789 LIMA -
                                    SAN MIGUEL</p>
                            </div>
                        </div>
                        <table class="tabla-datos-emp">
                            <thead>
                                <tr>
                                    <th>Código</th>
                                    <th>Establecimiento</th>
                                    <th>¿Es un centro de trabajo de riesgo?</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyEstablecimientosSCTR"></tbody>
                        </table>
                    </div>
                </div>
                <div class="botones-accion-emp"><button type="button" class="btn-accion-emp"
                        onclick="grabarDetalleSCTR()">Grabar</button><button type="button" class="btn-accion-emp"
                        onclick="retornarAlFormulario()">Retornar</button></div>
            </div>

            <!-- VISTA 4: LISTA EMPLEADORES DESTACO -->
            <div id="vistaListaDestaco" class="vista-contenido" style="display:none;">
                <div class="modulo-titulo-emp">
                    <h1>Registro del Empleador</h1>
                </div>
                <div class="seccion-formulario-emp">
                    <div class="seccion-header-emp">Empleadores a quienes destaco o desplazo personal:</div>
                    <div class="seccion-contenido-emp">
                        <div class="filas-por-pagina"><label>Filas por página:</label><select>
                                <option>10</option>
                            </select></div>
                        <table class="tabla-datos-emp">
                            <thead>
                                <tr>
                                    <th>RUC</th>
                                    <th>Nombre / Razón Social</th>
                                    <th>Modificar</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyListaDestaco"></tbody>
                        </table>
                        <div class="botones-tabla"><button type="button" class="btn-accion-emp"
                                onclick="nuevoEmpleadorDestaco()">Nuevo</button><button type="button"
                                class="btn-accion-emp" onclick="importarEmpleadoresDestaco()">Importar</button><button
                                type="button" class="btn-accion-emp" onclick="retornarAlFormulario()">Retornar</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- VISTA 5: DETALLE EMPLEADOR DESTACO -->
            <div id="vistaDetalleDestaco" class="vista-contenido" style="display:none;">
                <div class="modulo-titulo-emp">
                    <h1>Registro del Empleador</h1>
                </div>
                <div class="seccion-formulario-emp">
                    <div class="seccion-header-emp">Empleador a quien destaco o desplazo personal</div>
                    <div class="seccion-contenido-emp">
                        <div class="fila-ruc-validar"><label>RUC:</label><input type="text" id="rucEmpleadorDestaco"
                                class="campo-input-emp" maxlength="11"><button type="button" class="btn-accion-emp"
                                onclick="validarRucDestaco()">Validar RUC</button><label
                                style="margin-left:20px;">Nombre / Razón Social:</label><span id="razonSocialDestaco"
                                class="valor-razon-social"></span></div>
                        <!-- NOTA DE EJEMPLO RUC -->
                        <div class="nota-ejemplo">
                            <div class="nota-ejemplo-header"><i class="fas fa-info-circle"></i> Para fines de ejemplo o
                                prueba:</div>
                            <div class="nota-ejemplo-body">
                                <p>🏢 Empresa: RUC <span class="dato-copiar">20512345678</span> | TRANSPORTES LUNA AZUL
                                    S.A.C.</p>
                                <p>🏢 Empresa: RUC <span class="dato-copiar">20523456789</span> | CONSTRUCTORA DEL NORTE
                                    E.I.R.L.</p>
                                <p>👤 Persona: RUC <span class="dato-copiar">10234567891</span> | GARCIA MENDOZA JUAN
                                    CARLOS</p>
                            </div>
                        </div>
                        <div class="subseccion-servicios">
                            <div class="seccion-header-emp">Servicios prestados</div>
                            <div style="padding:10px; background:#fff;">
                                <div style="display:flex; justify-content:space-between; margin-bottom:10px;"><label
                                        class="checkbox-label-inline"><input type="checkbox"> Mostrar
                                        histórico</label><button type="button" class="btn-accion-emp"
                                        onclick="agregarServicioPrestado()">Agregar</button></div>
                                <table class="tabla-datos-emp">
                                    <thead>
                                        <tr>
                                            <th>Código</th>
                                            <th>Servicio prestado</th>
                                            <th>Fecha inicio<br>(dd/mm/aaaa)</th>
                                            <th>Fecha fin<br>(dd/mm/aaaa)</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyServiciosPrestados"></tbody>
                                </table>
                            </div>
                        </div>
                        <div class="subseccion-servicios">
                            <div class="seccion-header-emp">Establecimientos donde destaco personal</div>
                            <div style="padding:10px; background:#fff;">
                                <div style="display:flex; justify-content:flex-end; margin-bottom:10px;"><button
                                        type="button" class="btn-accion-emp"
                                        onclick="agregarEstablecimientoDestaco()">Agregar</button></div>
                                <table class="tabla-datos-emp">
                                    <thead>
                                        <tr>
                                            <th>Código</th>
                                            <th>Establecimiento</th>
                                            <th>¿Trabajo de riesgo?</th>
                                            <th>Quitar</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyEstablecimientosDestaco"></tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="botones-accion-emp"><button type="button" class="btn-accion-emp"
                        onclick="grabarEmpleadorDestaco()">Grabar</button><button type="button" class="btn-accion-emp"
                        onclick="retornarAListaDestaco()">Retornar</button></div>
            </div>

            <!-- VISTA 6: LISTA EMPLEADORES TERCEROS -->
            <div id="vistaListaTerceros" class="vista-contenido" style="display:none;">
                <div class="modulo-titulo-emp">
                    <h1>Registro del Empleador</h1>
                </div>
                <div class="seccion-formulario-emp">
                    <div class="seccion-header-emp">Empleadores que me destacan o desplazan personal:</div>
                    <div class="seccion-contenido-emp">
                        <div class="filas-por-pagina"><label>Filas por página:</label><select>
                                <option>10</option>
                            </select></div>
                        <table class="tabla-datos-emp">
                            <thead>
                                <tr>
                                    <th>RUC</th>
                                    <th>Nombre / Razón Social</th>
                                    <th>Modificar</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyListaTerceros"></tbody>
                        </table>
                        <div class="botones-tabla"><button type="button" class="btn-accion-emp"
                                onclick="nuevoEmpleadorTercero()">Nuevo</button><button type="button"
                                class="btn-accion-emp" onclick="importarEmpleadoresTerceros()">Importar</button><button
                                type="button" class="btn-accion-emp" onclick="retornarAlFormulario()">Retornar</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- VISTA 7: DETALLE EMPLEADOR TERCERO -->
            <div id="vistaDetalleTercero" class="vista-contenido" style="display:none;">
                <div class="modulo-titulo-emp">
                    <h1>Registro del Empleador</h1>
                </div>
                <div class="seccion-formulario-emp">
                    <div class="seccion-header-emp">Empleador que me destaca o desplaza personal</div>
                    <div class="seccion-contenido-emp">
                        <div class="fila-ruc-validar"><label>RUC:</label><input type="text" id="rucEmpleadorTercero"
                                class="campo-input-emp" maxlength="11"><button type="button" class="btn-accion-emp"
                                onclick="validarRucTercero()">Validar RUC</button><label
                                style="margin-left:20px;">Nombre / Razón Social:</label><span id="razonSocialTercero"
                                class="valor-razon-social"></span></div>
                        <!-- NOTA DE EJEMPLO RUC TERCERO -->
                        <div class="nota-ejemplo">
                            <div class="nota-ejemplo-header"><i class="fas fa-info-circle"></i> Para fines de ejemplo o
                                prueba:</div>
                            <div class="nota-ejemplo-body">
                                <p>🏢 Empresa: RUC <span class="dato-copiar">20534567890</span> | INDUSTRIAS METALICAS
                                    PERU S.A.</p>
                                <p>🏢 Empresa: RUC <span class="dato-copiar">20545678901</span> | COMERCIALIZADORA
                                    ANDINA S.R.L.</p>
                                <p>👤 Persona: RUC <span class="dato-copiar">10345678902</span> | LOPEZ QUISPE MARIA
                                    ELENA</p>
                            </div>
                        </div>
                        <div class="subseccion-servicios">
                            <div class="seccion-header-emp">Servicios prestados</div>
                            <div style="padding:10px; background:#fff;">
                                <div style="display:flex; justify-content:space-between; margin-bottom:10px;"><label
                                        class="checkbox-label-inline"><input type="checkbox"> Mostrar
                                        histórico</label><button type="button" class="btn-accion-emp"
                                        onclick="agregarServicioRecibido()">Agregar</button></div>
                                <table class="tabla-datos-emp">
                                    <thead>
                                        <tr>
                                            <th>Código</th>
                                            <th>Servicio prestado</th>
                                            <th>Fecha inicio<br>(dd/mm/aaaa)</th>
                                            <th>Fecha fin<br>(dd/mm/aaaa)</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tbodyServiciosRecibidos"></tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="botones-accion-emp"><button type="button" class="btn-accion-emp"
                        onclick="grabarEmpleadorTercero()">Grabar</button><button type="button" class="btn-accion-emp"
                        onclick="retornarAListaTerceros()">Retornar</button></div>
            </div>
        </main>
    </div>
<footer style="background: #0e2b6d; color: #fff; padding: 15px 30px; text-align: center; font-size: 12px;">
      <p style="margin-bottom: 8px; font-weight: 600;">Simulador SUNAT - Uso Académico Exclusivo. El alumno es
        responsable por el uso de la plataforma.</p>
      <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
        <a href="terminos.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Términos y Condiciones</a>
        <a href="privacidad.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Política de Privacidad</a>
      </div>
    </footer>
    <!-- MODALES -->
    <div id="modalMensaje" class="modal-overlay-emp" style="display:none;">
        <div class="modal-emp">
            <div class="modal-header-emp"><span>Mensaje</span><button class="modal-close-emp"
                    onclick="cerrarModal()">&times;</button></div>
            <div class="modal-body-emp">
                <p id="modalTexto"></p>
            </div>
            <div class="modal-footer-emp"><button class="btn-accion-emp" onclick="cerrarModal()">Aceptar</button></div>
        </div>
    </div>

    <div id="modalConfirmar" class="modal-overlay-emp" style="display:none;">
        <div class="modal-emp">
            <div class="modal-header-emp"><span>Confirmar</span><button class="modal-close-emp"
                    onclick="cerrarModalConfirmar()">&times;</button></div>
            <div class="modal-body-emp">
                <p id="modalConfirmarTexto"></p>
            </div>
            <div class="modal-footer-emp"><button class="btn-accion-emp" onclick="confirmarAccion()">Sí</button><button
                    class="btn-accion-emp" onclick="cerrarModalConfirmar()">No</button></div>
        </div>
    </div>

    <div id="modalExito" class="modal-overlay-emp" style="display:none;">
        <div class="modal-emp">
            <div class="modal-header-emp" style="background:linear-gradient(to bottom, #5cb85c, #449d44);"><span>✓
                    Éxito</span><button class="modal-close-emp" onclick="cerrarModalExito()">&times;</button></div>
            <div class="modal-body-emp">
                <p id="modalExitoTexto"></p>
            </div>
            <div class="modal-footer-emp"><button class="btn-accion-emp" onclick="cerrarModalExito()">Aceptar</button>
            </div>
        </div>
    </div>

    <div id="modalError" class="modal-overlay-emp" style="display:none;">
        <div class="modal-emp">
            <div class="modal-header-emp" style="background:linear-gradient(to bottom, #d9534f, #c9302c);"><span>✗
                    Error</span><button class="modal-close-emp" onclick="cerrarModalError()">&times;</button></div>
            <div class="modal-body-emp">
                <p id="modalErrorTexto"></p>
            </div>
            <div class="modal-footer-emp"><button class="btn-accion-emp" onclick="cerrarModalError()">Aceptar</button>
            </div>
        </div>
    </div>

    <div id="modalEstablecimientos" class="modal-overlay-emp" style="display:none;">
        <div class="modal-emp modal-grande">
            <div class="modal-header-emp"><span>Seleccionar Establecimiento</span><button class="modal-close-emp"
                    onclick="cerrarModalEstablecimientos()">&times;</button></div>
            <div class="modal-body-emp">
                <div class="lista-establecimientos" id="listaEstablecimientosModal"></div>
            </div>
            <div class="modal-footer-emp"><button class="btn-accion-emp"
                    onclick="cerrarModalEstablecimientos()">Cerrar</button></div>
        </div>
    </div>

    <!-- MODAL HISTÓRICO SST -->
    <div id="modalHistoricoSST" class="modal-overlay-emp" style="display:none;">
        <div class="modal-emp" style="width: 550px;">
            <div class="modal-header-emp"><span>Histórico SST</span><button class="modal-close-emp"
                    onclick="cerrarModalHistoricoSST()">&times;</button></div>
            <div class="modal-body-emp" style="padding: 15px;">
                <table class="tabla-datos-emp" id="tablaHistoricoSST">
                    <thead>
                        <tr>
                            <th style="background: #3399cc;">Indicador SST</th>
                            <th style="background: #3399cc;">Fecha de inicio de Vigencia</th>
                            <th style="background: #3399cc; text-align: center;">Opción</th>
                        </tr>
                    </thead>
                    <tbody id="tbodyHistoricoSST">
                        <tr>
                            <td colspan="3" class="sin-datos">No hay registros</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="modal-footer-emp">
                <button class="btn-accion-emp" onclick="aceptarHistoricoSST()">Aceptar</button>
                <button class="btn-accion-emp" onclick="cerrarModalHistoricoSST()">Retornar</button>
            </div>
        </div>
    </div>

    <script src="js/registro-empleador.js?v=<?php echo time(); ?>"></script>
</body>

</html>