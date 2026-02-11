<!DOCTYPE html>
<html lang="es">

    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>T-Registro - Registro de Derechohabientes</title>
        <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="css/styles.css?v=<?php echo time(); ?>">
        <link rel="stylesheet" href="css/t-registro.css?v=<?php echo time(); ?>">
        <link rel="stylesheet" href="css/derechohabientes.css?v=<?php echo time(); ?>">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    </head>

    <body>
        <!-- Header SUNAT -->
           <header class="main-header no-print">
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
    <div class="user-bar no-print" >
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
            <aside class="sidebar no-print" id="sidebarDerechohabientes">
                <div class="sidebar-header" onclick="volverMenuSOL()">
                    <i class="fas fa-home"></i><span>Ir al inicio</span>
                    <i class="fas fa-chevron-left" style="margin-left:auto;"></i>
                </div>
                <div class="menu-title">MI RUC Y OTROS REGISTROS</div>
                <div class="menu-subtitle collapsed" onclick="toggleSubmenuDH(this)">
                    <i class="fas fa-caret-right"></i><span>Mis Datos del RUC</span>
                </div>
                <div class="menu-subtitle collapsed" onclick="toggleSubmenuDH(this)">
                    <i class="fas fa-caret-right"></i><span>Actualizo información de mi RUC</span>
                </div>
                <div class="menu-subtitle collapsed" onclick="toggleSubmenuDH(this)">
                    <i class="fas fa-caret-right"></i><span>Reporte Tributario y Aduanero</span>
                </div>
                <div class="menu-subtitle" onclick="toggleSubmenuDH(this)">
                    <i class="fas fa-caret-down"></i><span>T-Registro</span>
                </div>
                <div class="submenu-items" style="display:block;">
                    <div class="menu-subtitle-inner" onclick="toggleSubmenuDH(this)">
                        <i class="fas fa-caret-down"></i><span>Registro de Derechohabientes</span>
                    </div>
                    <div class="submenu-items-inner" style="display:block;">
                        <a href="derechohabientes.php" class="menu-item active">Registro<i
                                class="fas fa-chevron-right"></i></a>
                        <a href="carga-masiva-dh.php" class="menu-item">Carga Masiva</a>
                        <a href="consultas-reportes-dh.php" class="menu-item">Consultas y reportes</a>
                    </div>
                    <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuDH(this)">
                        <i class="fas fa-caret-right"></i><span>Registro del Empleador</span>
                    </div>
                    <div class="submenu-items-inner" style="display:none;">
                        <a href="registro-empleador.php" class="menu-item">Registro<i
                                class="fas fa-chevron-right"></i></a>
                    </div>
                    <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuDH(this)">
                        <i class="fas fa-caret-right"></i><span>Registro de Trabaj., Pension., Pers. en forma</span>
                    </div>
                    <div class="submenu-items-inner" style="display:none;">
                        <a href="t-registro.php" class="menu-item">Registro individual<i
                                class="fas fa-chevron-right"></i></a>
                        <a href="carga-masiva.php" class="menu-item">Carga masiva</a>
                        <a href="consultas-reportes-tr.php" class="menu-item">Consultas y reportes</a>
                    </div>
                </div>
                <div class="menu-subtitle collapsed" onclick="toggleSubmenuDH(this)">
                    <i class="fas fa-caret-right"></i><span>Registro del Trab. del Hogar y sus derechohabientes</span>
                </div>
                <div class="menu-subtitle collapsed" onclick="toggleSubmenuDH(this)">
                    <i class="fas fa-caret-right"></i><span>Exportadores de Servicios</span>
                </div>
                <div class="menu-subtitle collapsed" onclick="toggleSubmenuDH(this)">
                    <i class="fas fa-caret-right"></i><span>Envio Reporte Tributario</span>
                </div>
                <div class="menu-subtitle collapsed" onclick="toggleSubmenuDH(this)">
                    <i class="fas fa-caret-right"></i><span>Establecimientos Afiliados</span>
                </div>
                <div class="menu-subtitle collapsed" onclick="toggleSubmenuDH(this)">
                    <i class="fas fa-caret-right"></i><span>Establecimientos Autorizados</span>
                </div>
                <div class="menu-subtitle collapsed" onclick="toggleSubmenuDH(this)">
                    <i class="fas fa-caret-right"></i><span>Registro Productores Mineros y Fab. Nac. Joyas D. Leg.
                        1552</span>
                </div>
            </aside>

            <!-- Contenido Principal -->
            <main class="main-content">

                <!-- VISTA 1: Búsqueda de Titular -->
                <div id="vistaBusquedaTitular" class="vista-contenido">
                    <div class="modulo-titulo">
                        <h1>Registro de Derechohabientes</h1>
                    </div>
                    <div class="seccion-formulario">
                        <div class="seccion-header">Datos de Titular</div>
                        <div class="seccion-contenido">
                            <p class="texto-instruccion-dh">
                                <strong>Sr. Empleador:</strong><br>
                                Esta opción de la aplicación le permitirá registrar el alta y baja de los
                                derechohabientes,
                                de sus trabajadores y pensionistas (titulares), así como la modificación de sus datos,
                                de
                                manera individual.<br>
                                Ingrese el tipo y número de documento de identidad del titular al cual se va adicionar,
                                modificar o dar de baja un derechohabiente.
                            </p>
                            <table class="tabla-formulario-dh">
                                <tr>
                                    <td class="label-td">Tipo de documento de identidad</td>
                                    <td><select id="tipoDocTitular" class="campo-select">
                                            <option value="01">01 : L.E / DNI</option>
                                            <option value="04">04 : CARNET EXT.</option>
                                            <option value="07">07 : PASAPORTE</option>
                                        </select></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Número de Documento</td>
                                    <td><input type="text" id="numDocTitular" class="campo-input" maxlength="11"></td>
                                </tr>
                            </table>

                            <!-- Mensaje de ayuda para titulares -->
                            <div class="mensaje-ayuda-dh" style="
                            background: #e8f4fd;
                            border: 1px solid #b8daff;
                            border-radius: 4px;
                            padding: 10px 12px;
                            margin: 15px 0 10px 0;
                            font-size: 11px;
                            color: #004085;
                            max-width: 450px;
                        ">
                                <strong><i class="fas fa-info-circle"></i> Para fines de ejemplo o prueba:</strong><br>
                                <div style="margin-top: 5px; color: #333;">
                                    💡 Puedes usar tu propio DNI si estás registrado como estudiante o docente.
                                </div>
                                <div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #b8daff;">
                                    <strong>DNIs de TITULARES de prueba:</strong><br>
                                    <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-top: 5px;">
                                        <div>
                                            <strong>👨 Hombre:</strong>
                                            <code
                                                style="background:#fff;padding:2px 5px;border-radius:3px;cursor:pointer;"
                                                onclick="document.getElementById('numDocTitular').value='02394932';">02394932</code>
                                        </div>
                                        <div>
                                            <strong>👩 Mujer:</strong>
                                            <code
                                                style="background:#fff;padding:2px 5px;border-radius:3px;cursor:pointer;"
                                                onclick="document.getElementById('numDocTitular').value='03847261';">03847261</code>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="botones-accion">
                                <button class="btn-estandar" onclick="buscarTitular()">Buscar</button>
                                <button class="btn-estandar" onclick="limpiarBusquedaTitular()">Limpiar</button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- VISTA 2: Lista de Derechohabientes -->
                <div id="vistaListaDerechohabientes" class="vista-contenido" style="display:none;">
                    <div class="modulo-titulo">
                        <h1>Derechohabientes del Titular</h1>
                    </div>
                    <div class="seccion-formulario">
                        <div class="seccion-header">Identificación del Titular</div>
                        <div class="seccion-contenido">
                            <table class="tabla-formulario-dh">
                                <tr>
                                    <td class="label-td">Tipo y Número de Documento de Identidad:</td>
                                    <td><span id="titularTipoNumDoc"></span></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Apellidos y Nombres:</td>
                                    <td><span id="titularNombres"></span></td>
                                </tr>
                            </table>
                        </div>
                    </div>
                    <div class="seccion-formulario">
                        <div class="seccion-header">Derechohabientes registrados</div>
                        <div class="seccion-contenido">
                            <div class="checkbox-filtro">
                                <label><input type="checkbox" id="verDadosBaja" onchange="filtrarDerechohabientes()">
                                    Ver
                                    también derechohabientes dados de baja</label>
                            </div>
                            <div class="filas-pagina-dh">
                                <span>Filas por página:</span>
                                <select id="filasPorPagina" class="campo-select-sm">
                                    <option value="10">10</option>
                                    <option value="20">20</option>
                                </select>
                            </div>
                            <div class="tabla-dh-container">
                                <table class="tabla-dh" id="tablaDerechohabientes">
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
                                    <tbody id="tbodyDerechohabientes"></tbody>
                                </table>
                            </div>
                            <div class="botones-accion">
                                <button class="btn-estandar" onclick="nuevoDerechohabiente()">Nuevo</button>
                                <button class="btn-estandar" onclick="modificarDerechohabiente()">Modificar</button>
                                <button class="btn-estandar" onclick="bajaDerechohabiente()">Baja</button>
                                <button class="btn-estandar" onclick="consultarDerechohabiente()">Consultar</button>
                                <button class="btn-estandar" onclick="retornarBusqueda()">Retornar</button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- VISTA 3: Alta de Derechohabiente -->
                <div id="vistaAltaDerechohabiente" class="vista-contenido" style="display:none;">
                    <div class="modulo-titulo">
                        <h1>Alta de Derechohabiente</h1>
                    </div>

                    <!-- Info Titular (como en imagen real) -->
                    <div class="info-titular-alta">
                        <span>Titular: <strong id="altaTitularInfo"></strong></span>
                        <span class="formulario-nro">Formulario Nro. 1602-1</span>
                    </div>

                    <!-- Vínculo Familiar -->
                    <div class="seccion-formulario">
                        <div class="seccion-header">Vínculo Familiar</div>
                        <div class="seccion-contenido">
                            <table class="tabla-formulario-dh">
                                <tr>
                                    <td class="label-td">Vínculo Familiar:</td>
                                    <td><select id="vinculoFamiliar" class="campo-select" onchange="cambiarVinculo()">
                                            <option value="">-</option>
                                            <option value="CONYUGE">CONYUGE</option>
                                            <option value="CONCUBINO">CONCUBINA(O)</option>
                                            <option value="GESTANTE">GESTANTE</option>
                                            <option value="HIJO_MENOR">HIJO MENOR DE EDAD</option>
                                            <option value="HIJO_MAYOR_INCAP">HIJO MAYOR INCAP PERM</option>
                                        </select></td>
                                    <td class="label-td">Situación:</td>
                                    <td><span>Activo</span></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Documento que sustenta<br>vínculo:</td>
                                    <td><select id="docSustentaVinculo" class="campo-select-largo">
                                            <option value="">-</option>
                                            <option value="ACTA_MATRIM">ACTA/PARTIDA DE MATRIMONIO CIVIL</option>
                                            <option value="ACTA_NAC">ACTA/PARTIDA DE NACIMIENTO</option>
                                            <option value="ESCR_PUB">ESCRITURA PÚBLICA</option>
                                        </select></td>
                                    <td class="label-td">Número de Documento:</td>
                                    <td><input type="text" id="numDocVinculo" class="campo-input"></td>
                                </tr>
                                <tr id="filaMesConcepcion" style="display:none;">
                                    <td class="label-td">Mes de Concepción:<br>(mm/aaaa)</td>
                                    <td><input type="text" id="mesConcepcion" class="campo-input" placeholder="mm/aaaa">
                                    </td>
                                    <td></td>
                                    <td></td>
                                </tr>
                            </table>
                        </div>
                    </div>

                    <!-- Datos de Identificación -->
                    <div class="seccion-formulario">
                        <div class="seccion-header">Datos de Identificación</div>
                        <div class="seccion-contenido">
                            <p class="instruccion-busqueda">Ingrese a la opción <a href="#"
                                    onclick="abrirBusquedaPersonaDH(event)">Búsqueda de persona</a> e ingrese los datos
                                de
                                identificación del derechohabiente a registrar.</p>
                            <table class="tabla-formulario-dh">
                                <tr>
                                    <td class="label-td">Tipo de Documento:</td>
                                    <td><span id="dhTipoDoc"></span></td>
                                    <td class="label-td">País Emisor del Documento:</td>
                                    <td><span id="dhPaisDoc"></span></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Número de Documento:</td>
                                    <td><span id="dhNumDoc"></span></td>
                                    <td class="label-td">Fec. Nacimiento:</td>
                                    <td><span id="dhFechaNac"></span></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Apellido Paterno:</td>
                                    <td><span id="dhApPaterno"></span></td>
                                    <td class="label-td">Sexo:</td>
                                    <td><span id="dhSexo"></span></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Apellido Materno:</td>
                                    <td><span id="dhApMaterno"></span></td>
                                    <td></td>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Nombres:</td>
                                    <td><span id="dhNombres"></span></td>
                                    <td></td>
                                    <td></td>
                                </tr>
                            </table>
                        </div>
                    </div>

                    <!-- Dirección -->
                    <div class="seccion-formulario">
                        <div class="seccion-header">Dirección del Derechohabiente</div>
                        <div class="seccion-contenido">
                            <table class="tabla-formulario-dh">
                                <tr>
                                    <td class="label-td">Primera Dirección:</td>
                                    <td><span id="dhPrimeraDireccion"></span></td>
                                    <td><a href="#" class="link-detalle" onclick="abrirDomicilioDH(event, 1)">-
                                            Detalle</a>
                                    </td>
                                </tr>
                                <tr>
                                    <td class="label-td">Segunda<br>Dirección:</td>
                                    <td><span id="dhSegundaDireccion"></span></td>
                                    <td><a href="#" class="link-detalle" onclick="abrirDomicilioDH(event, 2)">-
                                            Detalle</a>
                                    </td>
                                </tr>
                            </table>
                            <table class="tabla-formulario-dh tabla-contacto">
                                <tr>
                                    <td></td>
                                    <td class="label-td-small">Cod. Ciudad</td>
                                    <td class="label-td-small">Número</td>
                                </tr>
                                <tr>
                                    <td class="label-td">Teléfono</td>
                                    <td><select id="dhCodCiudad" class="campo-select-sm">
                                            <option value="">-</option>
                                            <option value="01">01 - Lima/Callao</option>
                                            <option value="041">041 - Amazonas</option>
                                            <option value="043">043 - Áncash</option>
                                            <option value="083">083 - Apurímac</option>
                                            <option value="054">054 - Arequipa</option>
                                            <option value="066">066 - Ayacucho</option>
                                            <option value="076">076 - Cajamarca</option>
                                            <option value="084">084 - Cusco</option>
                                            <option value="067">067 - Huancavelica</option>
                                            <option value="062">062 - Huánuco</option>
                                            <option value="056">056 - Ica</option>
                                            <option value="064">064 - Junín</option>
                                            <option value="044">044 - La Libertad</option>
                                            <option value="074">074 - Lambayeque</option>
                                            <option value="065">065 - Loreto</option>
                                            <option value="082">082 - Madre de Dios</option>
                                            <option value="053">053 - Moquegua</option>
                                            <option value="063">063 - Pasco</option>
                                            <option value="073">073 - Piura</option>
                                            <option value="051">051 - Puno</option>
                                            <option value="042">042 - San Martín</option>
                                            <option value="052">052 - Tacna</option>
                                            <option value="072">072 - Tumbes</option>
                                            <option value="061">061 - Ucayali</option>
                                        </select></td>
                                    <td><input type="text" id="dhTelefono" class="campo-input"></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Correo<br>Electrónico</td>
                                    <td colspan="2"><input type="email" id="dhCorreo" class="campo-input-largo"></td>
                                </tr>
                            </table>
                        </div>
                    </div>
                    <div class="botones-accion">
                        <button class="btn-estandar" onclick="grabarDerechohabiente()">Grabar</button>
                        <button class="btn-estandar" onclick="limpiarFormularioDH()">Limpiar</button>
                        <button class="btn-estandar" onclick="retornarListaDH()">Retornar</button>
                    </div>
                </div>

                <!-- VISTA 4: Búsqueda de Personas -->
                <div id="vistaBusquedaPersonas" class="vista-contenido" style="display:none;">
                    <div class="modulo-titulo busqueda-persona-titulo">
                        <h1>Búsqueda de Personas</h1>
                    </div>
                    <div class="contenido-busqueda-persona">
                        <table class="tabla-formulario-dh">
                            <tr>
                                <td class="label-td">Tipo de Documento:</td>
                                <td><select id="bpTipoDoc" class="campo-select">
                                        <option value="LE_DNI">L.E / DNI</option>
                                        <option value="CARNET_EXT">CARNET EXT.</option>
                                        <option value="PASAPORTE">PASAPORTE</option>
                                    </select></td>
                            </tr>
                            <tr>
                                <td class="label-td">Número de Documento:</td>
                                <td><input type="text" id="bpNumDoc" class="campo-input-largo"></td>
                            </tr>
                            <tr>
                                <td class="label-td">Fecha de Nacimiento:</td>
                                <td><input type="text" id="bpFechaNac" class="campo-input" placeholder="dd/mm/aaaa"
                                        maxlength="10" oninput="formatearFechaDH(this)"></td>
                            </tr>
                            <tr>
                                <td class="label-td">País Emisor del Documento:</td>
                                <td><select id="bpPaisDoc" class="campo-select">
                                        <option value="PERU">PERU</option>
                                        <option value="ARGENTINA">ARGENTINA</option>
                                        <option value="CHILE">CHILE</option>
                                        <option value="COLOMBIA">COLOMBIA</option>
                                        <option value="ECUADOR">ECUADOR</option>
                                    </select> <button class="btn-estandar" onclick="buscarPersonaDH()">Buscar</button>
                                </td>
                            </tr>
                        </table>

                        <!-- Mensaje de ayuda para derechohabientes -->
                        <div class="mensaje-ayuda-dh" style="
                        background: #e8f4fd;
                        border: 1px solid #b8daff;
                        border-radius: 4px;
                        padding: 10px 12px;
                        margin: 15px 0 10px 0;
                        font-size: 11px;
                        color: #004085;
                    ">
                            <strong><i class="fas fa-info-circle"></i> Para fines de ejemplo o prueba:</strong><br>
                            <div style="margin-top: 5px; color: #333;">
                                💡 Puedes usar tu propio DNI si estás registrado como estudiante o docente.
                            </div>
                            <div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #b8daff;">
                                <strong>DNIs de DERECHOHABIENTES de prueba (click para autocompletar):</strong>
                                <table style="font-size: 10px; margin-top: 5px; border-collapse: collapse;">
                                    <tr>
                                        <td style="padding: 3px 10px 3px 0;"><strong>👨 Hombre 1:</strong></td>
                                        <td>
                                            <code
                                                style="background:#fff;padding:1px 4px;border-radius:3px;cursor:pointer;"
                                                onclick="document.getElementById('bpNumDoc').value='04517283';document.getElementById('bpFechaNac').value='10/06/1988';">04517283</code>
                                            | Fecha: <code
                                                style="background:#fff;padding:1px 4px;border-radius:3px;">10/06/1988</code>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 3px 10px 3px 0;"><strong>👨 Hombre 2:</strong></td>
                                        <td>
                                            <code
                                                style="background:#fff;padding:1px 4px;border-radius:3px;cursor:pointer;"
                                                onclick="document.getElementById('bpNumDoc').value='05629174';document.getElementById('bpFechaNac').value='25/11/1975';">05629174</code>
                                            | Fecha: <code
                                                style="background:#fff;padding:1px 4px;border-radius:3px;">25/11/1975</code>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 3px 10px 3px 0;"><strong>👩 Mujer 1:</strong></td>
                                        <td>
                                            <code
                                                style="background:#fff;padding:1px 4px;border-radius:3px;cursor:pointer;"
                                                onclick="document.getElementById('bpNumDoc').value='06738295';document.getElementById('bpFechaNac').value='15/04/1990';">06738295</code>
                                            | Fecha: <code
                                                style="background:#fff;padding:1px 4px;border-radius:3px;">15/04/1990</code>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 3px 10px 3px 0;"><strong>👩 Mujer 2:</strong></td>
                                        <td>
                                            <code
                                                style="background:#fff;padding:1px 4px;border-radius:3px;cursor:pointer;"
                                                onclick="document.getElementById('bpNumDoc').value='07849316';document.getElementById('bpFechaNac').value='30/09/1985';">07849316</code>
                                            | Fecha: <code
                                                style="background:#fff;padding:1px 4px;border-radius:3px;">30/09/1985</code>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 3px 10px 3px 0;"><strong>👦 Niño:</strong></td>
                                        <td>
                                            <code
                                                style="background:#fff;padding:1px 4px;border-radius:3px;cursor:pointer;"
                                                onclick="document.getElementById('bpNumDoc').value='08951427';document.getElementById('bpFechaNac').value='05/03/2015';">08951427</code>
                                            | Fecha: <code
                                                style="background:#fff;padding:1px 4px;border-radius:3px;">05/03/2015</code>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 3px 10px 3px 0;"><strong>👧 Niña:</strong></td>
                                        <td>
                                            <code
                                                style="background:#fff;padding:1px 4px;border-radius:3px;cursor:pointer;"
                                                onclick="document.getElementById('bpNumDoc').value='09162538';document.getElementById('bpFechaNac').value='18/12/2018';">09162538</code>
                                            | Fecha: <code
                                                style="background:#fff;padding:1px 4px;border-radius:3px;">18/12/2018</code>
                                        </td>
                                    </tr>
                                </table>
                            </div>
                        </div>

                        <div class="separador-linea"></div>
                        <table class="tabla-formulario-dh">
                            <tr>
                                <td class="label-td-bold">Apellido Paterno:</td>
                                <td><input type="text" id="bpApPaterno" class="campo-input-largo"></td>
                            </tr>
                            <tr>
                                <td class="label-td-bold">Apellido Materno:</td>
                                <td><input type="text" id="bpApMaterno" class="campo-input-largo"></td>
                            </tr>
                            <tr>
                                <td class="label-td-bold">Nombres:</td>
                                <td><input type="text" id="bpNombres" class="campo-input-largo"></td>
                            </tr>
                            <tr>
                                <td class="label-td-bold">Sexo:</td>
                                <td><label><input type="radio" name="bpSexo" value="M"> Masculino</label> <label><input
                                            type="radio" name="bpSexo" value="F"> Femenino</label></td>
                            </tr>
                        </table>
                        <div class="botones-accion">
                            <button class="btn-estandar" onclick="grabarPersonaDH()">Grabar</button>
                            <button class="btn-estandar" onclick="limpiarBusquedaPersonaDH()">Limpiar</button>
                            <button class="btn-estandar" onclick="retornarAltaDH()">Retornar</button>
                        </div>
                    </div>
                </div>

                <!-- VISTA 5: Domicilio -->
                <div id="vistaDomicilioDH" class="vista-contenido" style="display:none;">
                    <div class="modulo-titulo">
                        <h1>Domicilio de Derechohabiente</h1>
                    </div>
                    <div class="seccion-formulario">
                        <div class="seccion-header">Datos del Domicilio</div>
                        <div class="seccion-contenido">
                            <table class="tabla-formulario-dh">
                                <tr>
                                    <td class="label-td">Departamento:</td>
                                    <td><select id="domDepartamento" class="campo-select"
                                            onchange="cargarProvinciasDH()">
                                            <option value="">-</option>
                                        </select></td>
                                    <td class="label-td">Provincia:</td>
                                    <td><select id="domProvincia" class="campo-select" onchange="cargarDistritosDH()">
                                            <option value="">-</option>
                                        </select></td>
                                    <td class="label-td">Distrito:</td>
                                    <td><select id="domDistrito" class="campo-select">
                                            <option value="">-</option>
                                        </select></td>
                                </tr>
                            </table>
                            <table class="tabla-via-dh">
                                <tr>
                                    <th>Tipo vía</th>
                                    <th>Nombre de vía</th>
                                    <th>Número de vía</th>
                                    <th>Dpto</th>
                                    <th>Interior</th>
                                    <th>Manzana</th>
                                    <th>Lote</th>
                                    <th>Km.</th>
                                    <th>Block</th>
                                    <th>Etapa</th>
                                </tr>
                                <tr>
                                    <td><select id="domTipoVia" class="campo-select-sm">
                                            <option value="">-</option>
                                            <option value="AV">AV.</option>
                                            <option value="JR">JR.</option>
                                            <option value="CALLE">CALLE</option>
                                            <option value="PSJE">PSJE.</option>
                                        </select></td>
                                    <td><input type="text" id="domNombreVia" class="campo-input"></td>
                                    <td><input type="text" id="domNumeroVia" class="campo-input-sm"></td>
                                    <td><input type="text" id="domDpto" class="campo-input-sm"></td>
                                    <td><input type="text" id="domInterior" class="campo-input-sm"></td>
                                    <td><input type="text" id="domManzana" class="campo-input-sm"></td>
                                    <td><input type="text" id="domLote" class="campo-input-sm"></td>
                                    <td><input type="text" id="domKm" class="campo-input-sm"></td>
                                    <td><input type="text" id="domBlock" class="campo-input-sm"></td>
                                    <td><input type="text" id="domEtapa" class="campo-input-sm"></td>
                                </tr>
                            </table>
                            <table class="tabla-formulario-dh" style="margin-top:10px;">
                                <tr>
                                    <td class="label-td">Tipo Zona</td>
                                    <td><select id="domTipoZona" class="campo-select-sm">
                                            <option value="">-</option>
                                            <option value="URB">URB.</option>
                                            <option value="AA.HH">AA.HH.</option>
                                        </select></td>
                                    <td class="label-td">Nombre Zona</td>
                                    <td><input type="text" id="domNombreZona" class="campo-input"></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Referencia</td>
                                    <td colspan="3"><input type="text" id="domReferencia" class="campo-input-full"></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Referente para Centro Asistencial EsSalud</td>
                                    <td colspan="3"><label><input type="radio" name="refEssalud" value="SI"> SI</label>
                                        <label><input type="radio" name="refEssalud" value="NO" checked> NO</label>
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>
                    <div class="botones-accion">
                        <button class="btn-estandar" onclick="aceptarDomicilioDH()">Aceptar</button>
                        <button class="btn-estandar" onclick="limpiarDomicilioDH()">Limpiar</button>
                        <button class="btn-estandar" onclick="retornarAltaDH()">Retornar</button>
                    </div>
                </div>

                <!-- VISTA 6: Constancia - Pantalla con header azul, impresión texto -->
                <div id="vistaConstanciaAlta" class="vista-contenido" style="display:none;">

                    <!-- VERSIÓN PANTALLA (con header azul como imagen) -->
                    <div class="constancia-pantalla no-print">
                        <div class="modulo-titulo constancia-titulo-azul">
                            <h1>CONSTANCIA DE ALTA DEL DERECHOHABIENTE</h1>
                            <p>Comprobante de Información Registrada</p>
                        </div>

                        <div class="constancia-contenido-pantalla">
                            <p class="constancia-intro">Se ha registrado satisfactoriamente la inscripción del
                                derechohabiente, según el siguiente detalle:</p>

                            <p><strong>EMPLEADOR:</strong></p>
                            <p class="constancia-dato-pantalla"><span id="constEmpPantalla"></span></p>

                            <p><strong>TITULAR:</strong></p>
                            <p class="constancia-dato-pantalla"><span id="constTitPantalla"></span></p>

                            <p><strong>DERECHOHABIENTE REGISTRADO:</strong></p>
                            <p class="constancia-subtit-pantalla">Datos de Identificación del Derechohabiente</p>
                            <p class="constancia-dato-pantalla" id="constDhIdentPantalla"></p>

                            <p class="constancia-subtit-pantalla">Vínculo Familiar</p>
                            <p class="constancia-dato-pantalla" id="constDhVincPantalla"></p>

                            <p class="constancia-subtit-pantalla">Dirección</p>
                            <p class="constancia-dato-pantalla" id="constDhDirPantalla"></p>

                            <div class="constancia-importante-pantalla">
                                <p><strong>Importante:</strong></p>
                                <p>El derechohabiente podrá ser atendido en el EsSalud siempre que el Titular cuente con
                                    acreditación vigente.</p>
                            </div>

                            <div class="botones-accion">
                                <button class="btn-estandar" onclick="imprimirConstanciaDH()">Imprimir</button>
                                <button class="btn-estandar" onclick="retornarListaDH()">Retornar</button>
                            </div>
                        </div>
                    </div>

                    <!-- VERSIÓN IMPRESIÓN (formato texto como la imagen de constancia impresa) -->
                    <div class="constancia-impresion solo-print">
                        <div class="constancia-header-print">
                            <span id="constFechaHoy"></span>
                            <span>Constancia de Alta de Derechohabiente</span>
                        </div>
                        <h2 class="constancia-titulo-principal">CONSTANCIA DE ALTA DEL DERECHOHABIENTE</h2>
                        <h3 class="constancia-subtitulo-form">Formulario 1602-1</h3>
                        <h3 class="constancia-subtitulo-comprobante">Comprobante de Información Registrada</h3>
                        <div class="constancia-nro-orden">Nro. Orden: <span id="constNroOrden"></span></div>
                        <p class="constancia-intro">Se ha registrado satisfactoriamente la inscripción del
                            derechohabiente,
                            según el siguiente detalle:</p>

                        <div class="constancia-bloque-texto">
                            <p><strong>EMPLEADOR:</strong></p>
                            <p>RUC: <span id="constEmpRuc"></span></p>
                            <p>Razón Social: <span id="constEmpRazon"></span></p>
                        </div>
                        <div class="constancia-bloque-texto">
                            <p><strong>TITULAR:</strong></p>
                            <p>Tipo y Nro. de Documento: <span id="constTitDoc"></span></p>
                            <p>Apellidos y Nombres del Titular: <span id="constTitNombres"></span></p>
                        </div>
                        <div class="constancia-bloque-texto">
                            <p><strong>DERECHOHABIENTE REGISTRADO:</strong></p>
                            <p>Fecha de Registro: <span id="constDhFechaReg"></span></p>
                            <p class="constancia-subtit">Datos de Identificación del Derechohabiente</p>
                            <p class="constancia-indent">Tipo y Nro. de documento: <span id="constDhDoc"></span></p>
                            <p class="constancia-indent">Fecha de Nac.: <span id="constDhFechaNac"></span></p>
                            <p class="constancia-indent">País Emisor del Documento: <span id="constDhPais"></span></p>
                            <p class="constancia-indent">Apellidos y Nombres: <span id="constDhNombres"></span></p>
                            <p class="constancia-indent">Estado Civil: <span id="constDhEstadoCivil"></span></p>
                            <p class="constancia-indent">Sexo: <span id="constDhSexo"></span></p>
                            <p class="constancia-subtit">Vínculo Familiar</p>
                            <p class="constancia-indent">Tipo de Vínculo: <span id="constDhVinculo"></span></p>
                            <p class="constancia-indent">Tipo Documento que Sustenta el Vínculo: <span
                                    id="constDhTipoDocVinculo"></span></p>
                            <p class="constancia-indent">Nro. de Documento que Sustenta el Vínculo: <span
                                    id="constDhNroDocVinculo"></span></p>
                            <p class="constancia-subtit">Dirección</p>
                            <p class="constancia-indent">Dirección 1: <span id="constDhDir1"></span></p>
                            <p class="constancia-indent">Ubigeo de la Dirección 1: <span id="constDhUbigeo1"></span></p>
                            <p class="constancia-indent">Dirección 2:</p>
                            <p class="constancia-indent">Ubigeo de la Dirección 2:</p>
                            <p class="constancia-indent">Referente para Centro Asistencial EsSalud: <span
                                    id="constDhRefEssalud"></span></p>
                            <p class="constancia-indent">Teléfono: (Cód. de Ciudad + Nro. de Teléfono): <span
                                    id="constDhTelefono"></span></p>
                            <p class="constancia-indent">Correo Electrónico: <span id="constDhCorreo"></span></p>
                        </div>
                        <div class="constancia-importante-print">
                            <p><strong>Importante:</strong></p>
                            <p>El derechohabiente podrá ser atendido en el EsSalud siempre que el Titular cuente con
                                acreditación vigente.</p>
                        </div>
                        <div class="constancia-footer-print">
                            <p>https://ww1.sunat.gob.pe/ol-ti-itpsderhabregistro/ps.htm?accion=grabarDerechohabiente</p>
                            <p>1/1</p>
                        </div>
                    </div>
                </div>

                <!-- VISTA 7: Baja -->
                <div id="vistaBajaDerechohabiente" class="vista-contenido" style="display:none;">
                    <div class="modulo-titulo">
                        <h1>Baja de Derechohabiente</h1>
                    </div>
                    <div class="seccion-formulario">
                        <div class="seccion-header">Datos del Derechohabiente</div>
                        <div class="seccion-contenido">
                            <table class="tabla-formulario-dh">
                                <tr>
                                    <td class="label-td">Tipo y Número de Documento:</td>
                                    <td><span id="bajaDhDoc"></span></td>
                                    <td class="label-td">Fecha de Nacimiento:</td>
                                    <td><span id="bajaDhFechaNac"></span></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Apellidos y Nombres:</td>
                                    <td><span id="bajaDhNombres"></span></td>
                                    <td class="label-td">Sexo:</td>
                                    <td><span id="bajaDhSexo"></span></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Vínculo Familiar:</td>
                                    <td><span id="bajaDhVinculo"></span></td>
                                    <td></td>
                                    <td></td>
                                </tr>
                            </table>
                        </div>
                    </div>
                    <div class="seccion-formulario">
                        <div class="seccion-header">Motivo de Baja</div>
                        <div class="seccion-contenido">
                            <table class="tabla-formulario-dh">
                                <tr>
                                    <td class="label-td">Motivo de baja:</td>
                                    <td><select id="motivoBajaDH" class="campo-select">
                                            <option value="">-</option>
                                            <option value="FALLECIMIENTO">FALLECIMIENTO</option>
                                            <option value="DIVORCIO">DIVORCIO O SEPARACIÓN</option>
                                            <option value="MAYORIA_EDAD">MAYORÍA DE EDAD</option>
                                        </select></td>
                                </tr>
                                <tr>
                                    <td class="label-td">Fecha de baja:</td>
                                    <td><input type="date" id="fechaBajaDH" class="campo-fecha"></td>
                                </tr>
                            </table>
                        </div>
                    </div>
                    <div class="botones-accion">
                        <button class="btn-estandar" onclick="confirmarBajaDH()">Grabar</button>
                        <button class="btn-estandar" onclick="retornarListaDH()">Retornar</button>
                    </div>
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

        <script src="js/derechohabientes.js?v=<?php echo time(); ?>"></script>

    </body>




    </html>