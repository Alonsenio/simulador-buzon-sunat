<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>T-Registro - Registro de Trabajadores</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/t-registro.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/catalogos-sunat.css?v=<?php echo time(); ?>">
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
                    <a href="t-registro.php" class="menu-item active">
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

        <!-- Contenido Principal -->
        <main class="main-content">
            <!-- Título del módulo -->
            <div class="modulo-titulo">
                <h1>Registro de Trabajadores, Pensionistas y Otros Prestadores de Servicios</h1>
            </div>

            <!-- Vista: Lista de Trabajadores -->
            <div id="vistaListaTrabajadores" class="vista-contenido">
                <!-- Barra de búsqueda -->
                <div class="barra-busqueda-trabajador">
                    <label>Ingrese el Numero de Documento:</label>
                    <input type="text" id="buscarDocumento" placeholder="">
                    <div class="radio-group">
                        <label><input type="radio" name="tipoBusqueda" value="documento" checked> Número de
                            Documento</label>
                        <label><input type="radio" name="tipoBusqueda" value="nombres"> Apellidos y Nombres</label>
                    </div>
                    <button class="btn-buscar" onclick="buscarTrabajador()">Buscar</button>
                </div>

                <!-- Botón Nuevo y checkbox -->
                <div class="acciones-lista">
                    <button class="btn-nuevo" onclick="nuevoTrabajador()">Nuevo</button>
                    <label class="checkbox-historico">
                        <input type="checkbox" id="mostrarHistorico">
                        Mostrar Histórico de Prestadores
                    </label>
                </div>

                <!-- Tabla de trabajadores -->
                <div class="tabla-trabajadores-container">
                    <table class="tabla-trabajadores" id="tablaTrabajadores">
                        <thead>
                            <tr>
                                <th>Categoría</th>
                                <th>Documento de Identidad</th>
                                <th>Apellidos y Nombres</th>
                                <th>Fec. Nac.</th>
                                <th>Sexo</th>
                                <th>Estado</th>
                                <th>Modificar</th>
                                <th>Eliminar</th>
                            </tr>
                        </thead>
                        <tbody id="tbodyTrabajadores">
                            <!-- Se llena dinámicamente -->
                        </tbody>
                    </table>
                </div>

                <!-- Paginación -->
                <div class="paginacion-trabajadores">
                    <span id="infoPaginacion">1 - 20 de 20 elementos</span>
                    <div class="paginacion-controles">
                        <button onclick="paginaAnterior()"><i class="fas fa-chevron-left"></i></button>
                        <span id="paginaActual">1</span>
                        <button onclick="paginaSiguiente()"><i class="fas fa-chevron-right"></i></button>
                    </div>
                </div>
            </div>

            <!-- Vista: Formulario de Registro -->
            <div id="vistaFormularioRegistro" class="vista-contenido" style="display:none;">
                <!-- Sección: Datos de Identificación -->
                <div id="seccionDatosIdentificacion" class="seccion-formulario">
                    <div class="seccion-header">Datos de Identificación</div>
                    <div class="seccion-contenido">
                        <div class="instruccion-busqueda">
                            Ingrese a la opción <a href="#" onclick="abrirBusquedaPersona()">Búsqueda de Persona</a>
                            actualice los datos de identificación de la persona a registrar
                        </div>

                        <div class="layout-filas-sunat">
                            <!-- Fila 1 -->
                            <div class="fila-sunat">
                                <div class="columna-sunat ancho-medio">
                                    <label class="label-sunat">Tipo y Número de Documento:</label>
                                    <span id="tipoNumeroDoc" class="dato-sunat"></span>
                                </div>
                                <div class="columna-sunat ancho-corto">
                                    <label class="label-sunat">Fecha de Nacimiento:</label>
                                    <span id="fechaNacimiento" class="dato-sunat"></span>
                                </div>
                                <div class="columna-sunat ancho-corto">
                                    <label class="label-sunat">País emisor de Documento:</label>
                                    <span id="paisEmisor" class="dato-sunat"></span>
                                </div>
                            </div>

                            <!-- Fila 2 -->
                            <div class="fila-sunat">
                                <div class="columna-sunat ancho-medio">
                                    <label class="label-sunat">Apellidos y Nombres:</label>
                                    <span id="apellidosNombres" class="dato-sunat"></span>
                                </div>
                                <div class="columna-sunat ancho-corto">
                                    <label class="label-sunat">Sexo:</label>
                                    <span id="sexoPersona" class="dato-sunat"></span>
                                </div>
                                <div class="columna-sunat ancho-corto">
                                    <label class="label-sunat">Estado Civil:</label>
                                    <span id="estadoCivil" class="dato-sunat"></span>
                                </div>
                            </div>

                            <!-- Datos adicionales variables -->
                            <div id="datosAdicionales" style="display:none;">
                                <!-- Fila 3 -->
                                <div class="fila-sunat">
                                    <div class="columna-sunat ancho-full">
                                        <label class="label-sunat">Nacionalidad:</label>
                                        <select id="nacionalidad" class="input-sunat largo">
                                            <option value="PERU">PERU</option>
                                            <option value="ARGENTINA">ARGENTINA</option>
                                            <option value="BOLIVIA">BOLIVIA</option>
                                            <option value="BRASIL">BRASIL</option>
                                            <option value="CHILE">CHILE</option>
                                            <option value="COLOMBIA">COLOMBIA</option>
                                            <option value="ECUADOR">ECUADOR</option>
                                            <option value="VENEZUELA">VENEZUELA</option>
                                            <option value="OTRO">OTRO</option>
                                        </select>
                                    </div>
                                </div>

                                <!-- Fila 4 -->
                                <div class="fila-sunat">
                                    <div class="columna-sunat ancho-medio">
                                        <label class="label-sunat">Teléfono( código y número ):</label>
                                        <div class="grupo-telefono">
                                            <select id="codigoTelefono" class="input-sunat mini">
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
                                            </select>
                                            <input type="text" id="numeroTelefono" class="input-sunat medio">
                                        </div>
                                    </div>
                                    <div class="columna-sunat ancho-medio">
                                        <label class="label-sunat">Primera dirección:</label>
                                        <span id="primeraDireccion" class="dato-sunat"></span>
                                    </div>
                                </div>

                                <!-- Fila 5 -->
                                <div class="fila-sunat">
                                    <div class="columna-sunat ancho-medio">
                                        <label class="label-sunat">Correo electrónico:</label>
                                        <input type="email" id="correoElectronico" class="input-sunat largo">
                                    </div>
                                    <div class="columna-sunat ancho-medio">
                                        <label class="label-sunat">Segunda dirección:</label>
                                        <div style="display: flex; align-items: center; justify-content: flex-start;">

                                            <a href="#" class="link-detalle" onclick="abrirRegistroDireccion(event)"
                                                style="margin: 0;">Detalle</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Sección: Categoría (Tabs) -->
                <div id="seccionCategoria" class="seccion-formulario" style="display:none;">
                    <div class="seccion-header">Categoría</div>
                    <div class="seccion-contenido">
                        <div class="categoria-tabs">
                            <button class="tab-categoria active" onclick="cambiarCategoria(this, 'resumen')">Resumen de
                                Prestadores</button>
                            <button class="tab-categoria"
                                onclick="cambiarCategoria(this, 'trabajador')">Trabajador</button>
                            <button class="tab-categoria"
                                onclick="cambiarCategoria(this, 'pensionista')">Pensionista</button>
                            <button class="tab-categoria" onclick="cambiarCategoria(this, 'formacion')">Personal en
                                formación laboral</button>
                        </div>

                        <!-- Contenido Tab: Resumen de Prestadores (ACTIVO POR DEFECTO) -->
                        <div id="tabResumen" class="tab-contenido active" style="display:block;">
                            <div class="categoria-lista-resumen">
                                <div id="checkTrabajador" class="categoria-check">
                                    <span>Trabajador</span>
                                </div>
                                <div id="checkPensionista" class="categoria-check">
                                    <span>Pensionista</span>
                                </div>
                                <div id="checkFormacionLaboral" class="categoria-check">
                                    <span>Personal en formación laboral</span>
                                </div>
                                <div id="checkPersonalTerceros" class="categoria-check">
                                    <span>Personal de Terceros</span>
                                </div>
                            </div>

                            <div class="botones-categoria">
                                <button class="btn-modal-accion primario" onclick="grabarDesdeResumen()">Grabar</button>
                                <button class="btn-modal-accion" onclick="mostrarVistaLista()">Retornar</button>
                            </div>
                            <p class="nota-detalle">Para mayor detalle respecto a las opciones e información solicitada,
                                sírvase ingresar al siguiente enlace: <a href="#">Ayuda del T-Registro</a></p>
                        </div>

                        <!-- Contenido Tab: Trabajador -->
                        <div id="tabTrabajador" class="tab-contenido" style="display:none;">

                            <!-- Sección: Datos Laborales (DENTRO DE TAB TRABAJADOR) -->
                            <div id="seccionDatosLaborales" class="seccion-formulario colapsable" style="display:none;">
                                <div class="seccion-header colapsable-header" onclick="toggleSeccion('datosLaborales')">
                                    <span>Datos laborales</span>
                                    <i class="fas fa-chevron-down"></i>
                                </div>
                                <div class="seccion-contenido" id="contenidoDatosLaborales" style="display:none;">
                                    <div class="datos-laborales-grid">
                                        <!-- Columna Izquierda -->
                                        <div class="columna-izquierda">
                                            <!-- Período laboral -->
                                            <div class="fieldset-grupo">
                                                <table class="tabla-periodo">
                                                    <thead>
                                                        <tr>
                                                            <th></th>
                                                            <th>Fecha de Inicio<br>(dd/mm/aaaa)</th>
                                                            <th>Fecha de Fin<br>(dd/mm/aaaa)</th>
                                                            <th>Motivo de baja del registro</th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            <td>Período laboral:</td>
                                                            <td><input type="date" id="fechaInicioPeriodo"
                                                                    class="campo-fecha"></td>
                                                            <td><input type="date" id="fechaFinPeriodo"
                                                                    class="campo-fecha"></td>
                                                            <td>
                                                                <select id="motivoBaja" class="campo-select"
                                                                    onchange="verificarMotivoBaja()">
                                                                    <option value="">-</option>
                                                                    <option value="01">RENUNCIA</option>
                                                                    <option value="02">RENUNCIA CON INCENTIVOS</option>
                                                                    <option value="03">DESPIDO O DESTITUCIÓN</option>
                                                                    <option value="04">CESE COLECTIVO</option>
                                                                    <option value="05">JUBILACIÓN</option>
                                                                    <option value="06">INVALIDEZ ABSOLUTA PERMANENTE
                                                                    </option>
                                                                    <option value="07">TERMINACIÓN DE LA OBRA O SERVICIO
                                                                        O VENCIMIENTO DEL PLAZO</option>
                                                                    <option value="08">MUTUO DISENSO</option>
                                                                    <option value="09">FALLECIMIENTO</option>
                                                                    <option value="10">BAJA POR SUCESIÓN EN POSICIÓN DEL
                                                                        EMPLEADOR</option>
                                                                    <option value="11">EXTINCIÓN O LIQUIDACIÓN DEL
                                                                        EMPLEADOR</option>
                                                                    <option value="12">NO SE INICIÓ LA REL. LABORAL O
                                                                        PREST. DE SERVICIOS</option>
                                                                    <option value="13">CESE POR TÉRMINO DE CONTRATO
                                                                    </option>
                                                                    <option value="14">NO SUPERACIÓN PERIODO PRUEBA
                                                                    </option>
                                                                    <option value="15">INCAPACIDAD DEL EMPLEADOR
                                                                    </option>
                                                                    <option value="16">SENTENCIA JUDICIAL</option>
                                                                    <option value="17">ACTO DE VIOLENCIA</option>
                                                                    <option value="18">ABANDONO DE EMPRESA</option>
                                                                    <option value="99">OTROS</option>
                                                                </select>
                                                            </td>
                                                            <td><a href="#" class="link-detalle">Detalle</a></td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>

                                            <!-- Tipo de trabajador con fechas -->
                                            <div class="campo-linea-tipo-trabajador">
                                                <div class="campo-principal-tipo">
                                                    <label>Tipo de trabajador:</label>
                                                    <select id="tipoTrabajador" class="campo-select-tipo"
                                                        onchange="actualizarCamposSegunTipo()">
                                                        <option value="">- Seleccione -</option>
                                                        <!-- Carga dinámica desde CATALOGO_T8_TIPO_TRABAJADOR -->
                                                    </select>
                                                </div>
                                                <div class="fecha-tipo-contenedor">
                                                    <div class="fecha-tipo-item">
                                                        <span class="fecha-label">Fecha de Inicio<br>(dd/mm/aaaa)</span>
                                                        <input type="date" id="fechaInicioTipo" class="campo-fecha">
                                                    </div>
                                                    <div class="fecha-tipo-item">
                                                        <span class="fecha-label">Fecha de Fin<br>(dd/mm/aaaa)</span>
                                                        <input type="date" id="fechaFinTipo" class="campo-fecha">
                                                    </div>
                                                </div>
                                                <a style="width:33%" href="#" class="link-detalle">Detalle</a>
                                            </div>

                                            <div class="campo-linea-tipo-trabajador-2">
                                                <!-- Régimen laboral -->
                                                <div class="campo-linea">
                                                    <label>Régimen laboral:</label>
                                                    <select id="regimenLaboral" class="campo-select-largo"
                                                        onchange="actualizarCategoriaSegunRegimen()">
                                                        <option value="">- Seleccione -</option>
                                                        <!-- Carga dinámica desde CATALOGO_T33_REGIMEN_LABORAL -->
                                                    </select>
                                                </div>

                                                <!-- Categoría ocupacional (se asigna automáticamente según tipo trabajador) -->
                                                <div class="campo-linea">
                                                    <label>Categoría ocupacional:</label>
                                                    <select id="categoriaOcupacional" class="campo-select-largo">
                                                        <option value="">- Seleccione tipo trabajador -</option>
                                                    </select>
                                                </div>

                                                <!-- Ocupación con código y nombre - Autocompletado -->
                                                <div class="campo-linea campo-ocupacion-linea">
                                                    <label>Ocupación:</label>
                                                    <div class="ocupacion-contenedor">
                                                        <div class="ocupacion-codigo-grupo">
                                                            <span class="mini-label">Código</span>
                                                            <input type="text" id="codigoOcupacion" class="campo-codigo"
                                                                readonly tabindex="-1">
                                                        </div>
                                                        <div class="ocupacion-nombre-grupo">
                                                            <span class="mini-label">Nombre</span>
                                                            <div class="autocomplete-wrapper">
                                                                <input type="text" id="nombreOcupacion"
                                                                    class="campo-input-ocupacion"
                                                                    placeholder="Escriba para buscar ocupación..."
                                                                    onkeyup="buscarOcupacion(this.value)"
                                                                    onfocus="mostrarListaOcupaciones()"
                                                                    autocomplete="off">
                                                                <div id="listaOcupaciones"></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <!-- Tipo de contrato -->
                                                <div class="campo-linea">
                                                    <label>Tipo de contrato:</label>
                                                    <select id="tipoContrato" class="campo-select-largo">
                                                        <option value="">- Seleccione -</option>
                                                        <!-- Carga dinámica desde CATALOGO_T12_CONTRATOS -->
                                                    </select>
                                                </div>

                                                <!-- Tipo de pago y periodicidad -->
                                                <div class="campo-linea">
                                                    <label>Tipo de pago y periodicidad de ingreso:</label>
                                                    <div class="pago-periodicidad-contenedor">
                                                        <select id="tipoPago" class="campo-select-sm"
                                                            onchange="mostrarCampoBanco()">
                                                            <option value="">-</option>
                                                            <option value="EFECTIVO">EFECTIVO</option>
                                                            <option value="DEPOSITO">DEPÓSITO EN CUENTA</option>
                                                            <option value="OTROS">OTROS</option>
                                                        </select>
                                                        <select id="periodicidadPago" class="campo-select-sm">
                                                            <option value="">-</option>
                                                            <option value="MENSUAL">MENSUAL</option>
                                                            <option value="QUINCENAL">QUINCENAL</option>
                                                            <option value="SEMANAL">SEMANAL</option>
                                                            <option value="DIARIA">DIARIA</option>
                                                            <option value="OTROS">OTROS</option>
                                                        </select>
                                                    </div>
                                                </div>

                                                <!-- Campo Entidad Bancaria (solo visible cuando tipo pago es DEPOSITO) -->
                                                <div class="campo-linea campo-bancario" id="campoBancario"
                                                    style="display:none;">
                                                    <label>Entidad y cuenta bancaria:</label>
                                                    <div class="banco-cuenta-contenedor">
                                                        <select id="entidadBancaria" class="campo-select-banco">
                                                            <option value="">- Seleccione -</option>
                                                            <!-- Carga dinámica desde CATALOGO_T36_ENTIDAD_BANCARIA -->
                                                        </select>
                                                        <input type="text" id="cuentaBancaria"
                                                            class="campo-input-cuenta" placeholder="Número de cuenta"
                                                            maxlength="20">
                                                    </div>
                                                </div>

                                                <!-- Monto de remuneración básica -->
                                                <div class="campo-linea">
                                                    <label>Monto de remuneración básica inicial:</label>
                                                    <input type="number" id="montoRemuneracion"
                                                        class="campo-input-monto" step="0.01" min="0"
                                                        placeholder="0.00">
                                                </div>

                                            </div>
                                        </div>

                                        <!-- Columna Derecha -->
                                        <div class="columna-derecha">
                                            <!-- Establecimiento donde labora - Panel completo -->
                                            <div class="panel-establecimiento">
                                                <div class="campo-establecimiento-header">
                                                    <label>Establecimiento donde labora:</label>
                                                    <select id="establecimiento" class="campo-select-establecimiento"
                                                        onchange="actualizarLocalesEstablecimiento()">
                                                        <option value="">Seleccione establecimiento...</option>
                                                        <option value="SEDE_PRINCIPAL">SEDE PRINCIPAL</option>
                                                        <option value="SUCURSAL_LIMA_NORTE">SUCURSAL LIMA NORTE</option>
                                                        <option value="SUCURSAL_LIMA_SUR">SUCURSAL LIMA SUR</option>
                                                        <option value="AGENCIA_MIRAFLORES">AGENCIA MIRAFLORES</option>
                                                    </select>
                                                    <a href="#" class="link-detalle"
                                                        onclick="abrirDetalleEstablecimiento(event)">Detalle</a>
                                                </div>

                                                <div class="establecimiento-datos-grid">
                                                    <div class="campo-est-cod">
                                                        <span class="est-label">Cod. Local</span>
                                                        <input type="text" id="codLocal" class="campo-input-cod"
                                                            value="0001" readonly>
                                                    </div>
                                                    <div class="campo-est-local">
                                                        <span class="est-label">Local</span>
                                                        <select id="localSelect" class="campo-select-local"
                                                            onchange="actualizarDatosLocal()">
                                                            <option value="">Seleccione local...</option>
                                                        </select>
                                                    </div>
                                                </div>

                                                <div class="campo-tipo-establecimiento">
                                                    <span class="est-label">Tipo:</span>
                                                    <input type="text" id="tipoLocal" class="campo-input-tipo-est"
                                                        value="PRINCIPAL" readonly>
                                                </div>
                                            </div>

                                            <!-- Jornada laboral -->
                                            <div class="campo-jornada">
                                                <label>Jornada laboral:</label>
                                                <div class="checkboxes-jornada">
                                                    <label class="checkbox-jornada"><input type="checkbox"
                                                            id="jornadaMaxima"> Jornada de trabajo máxima</label>
                                                    <label class="checkbox-jornada"><input type="checkbox"
                                                            id="jornadaAtipica"> Jornada atípica o acumulativa</label>
                                                    <label class="checkbox-jornada"><input type="checkbox"
                                                            id="horarioNocturno"> Trabajo en horario nocturno</label>
                                                </div>
                                            </div>

                                            <!-- Situación especial -->
                                            <div class="campo-linea-der">
                                                <label>Situación especial:</label>
                                                <select id="situacionEspecial" class="campo-select-largo">
                                                    <option value="NINGUNA">NINGUNA</option>
                                                    <option value="DIRECCION_PRESENCIAL">TRABAJADOR DE DIRECCIÓN -
                                                        PRESENCIAL</option>
                                                    <option value="CONFIANZA_PRESENCIAL">TRABAJADOR DE CONFIANZA -
                                                        PRESENCIAL</option>
                                                    <option value="DIRECCION_TELETRABAJO_MIXTO">TRABAJADOR DE DIRECCIÓN
                                                        - TELETRABAJO MIXTO</option>
                                                    <option value="CONFIANZA_TELETRABAJO_MIXTO">TRABAJADOR DE CONFIANZA
                                                        - TELETRABAJO MIXTO</option>
                                                    <option value="DIRECCION_TELETRABAJO_COMPLETO">TRABAJADOR DE
                                                        DIRECCIÓN - TELETRABAJO COMPLETO</option>
                                                    <option value="CONFIANZA_TELETRABAJO_COMPLETO">TRABAJADOR DE
                                                        CONFIANZA - TELETRABAJO COMPLETO</option>
                                                    <option value="TELETRABAJO_MIXTO">TELETRABAJO MIXTO</option>
                                                    <option value="TELETRABAJO_COMPLETO">TELETRABAJO COMPLETO</option>
                                                </select>
                                            </div>

                                            <!-- Persona con discapacidad -->
                                            <div class="campo-linea-der">
                                                <label>¿Persona con discapacidad?</label>
                                                <div class="radio-grupo-inline">
                                                    <label><input type="radio" name="discapacidad" value="SI">
                                                        Sí</label>
                                                    <label><input type="radio" name="discapacidad" value="NO" checked>
                                                        No</label>
                                                </div>
                                            </div>

                                            <!-- Sindicalizado -->
                                            <div class="campo-linea-der">
                                                <label>¿Sindicalizado?</label>
                                                <div class="radio-grupo-inline">
                                                    <label><input type="radio" name="sindicalizado" value="SI">
                                                        Sí</label>
                                                    <label><input type="radio" name="sindicalizado" value="NO" checked>
                                                        No</label>
                                                </div>
                                            </div>

                                            <!-- Situación -->
                                            <div class="campo-linea-der">
                                                <label>Situación:</label>
                                                <span id="situacionTrabajador"
                                                    class="valor-situacion-activo">Activo</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Sección: Datos de Seguridad Social -->
                            <div id="seccionSeguridadSocial" class="seccion-formulario colapsable"
                                style="display:none;">
                                <div class="seccion-header colapsable-header"
                                    onclick="toggleSeccion('seguridadSocial')">
                                    <span>Datos de Seguridad Social</span>
                                    <i class="fas fa-chevron-down"></i>
                                </div>
                                <div class="seccion-contenido" id="contenidoSeguridadSocial" style="display:none;">
                                    <div class="seguridad-social-layout">
                                        <!-- Columna Izquierda - Régimen de Salud y Pensionario -->
                                        <div class="col-seguridad-izq">
                                            <!-- RÉGIMEN DE SALUD -->
                                            <div class="bloque-regimen">

                                                <div class="fila-regimen">
                                                    <label class="lbl-regimen">Régimen de salud:</label>
                                                    <select id="regimenSalud" class="select-regimen"
                                                        onchange="mostrarSelectEPS()">
                                                        <option value="">-</option>
                                                        <option value="ESSALUD_REGULAR">ESSALUD REGULAR</option>
                                                        <option value="ESSALUD_EPS">ESSALUD REGULAR Y EPS/SERV. PROP.
                                                        </option>
                                                        <option value="ESSALUD_AGRARIO">ESSALUD AGRARIO/ACUICOLA
                                                        </option>
                                                        <option value="SIS_MICROEMPRESA">SIS MICROEMPRESA</option>
                                                    </select>
                                                </div>
                                                <!-- Entidad Prestadora de Salud (solo visible cuando régimen es EPS) -->
                                                <div class="fila-regimen" id="filaEntidadEPS" style="display:none;">
                                                    <label class="lbl-regimen">Entidad prestadora de salud:</label>
                                                    <select id="entidadEPS" class="select-regimen">
                                                        <option value="">-</option>
                                                        <option value="PACIFICO">PACÍFICO S.A. ENTIDAD PRESTADORA DE
                                                            SALUD</option>
                                                        <option value="RIMAC">RÍMAC INTERNACIONAL S.A. E.P.S.</option>
                                                        <option value="SERVICIOS_PROPIOS">SERVICIOS PROPIOS</option>
                                                        <option value="MAPFRE">MAPFRE PERU S.A. ENTIDAD PRESTADORA DE
                                                            SALUD</option>
                                                        <option value="SANITAS">SANITAS PERU S.A. - EPS</option>
                                                        <option value="LA_POSITIVA">LA POSITIVA S.A. - EPS</option>
                                                    </select>
                                                </div>
                                                <div class="fila-fechas-regimen">
                                                    <div class="grupo-fecha">
                                                        <span class="lbl-fecha">Fecha de Inicio<br>(dd/mm/aaaa)</span>
                                                        <input type="date" id="fechaInicioSalud"
                                                            class="input-fecha-seg">
                                                    </div>
                                                    <div class="grupo-fecha">
                                                        <span class="lbl-fecha">Fecha de Fin<br>(dd/mm/aaaa)</span>
                                                        <input type="date" id="fechaFinSalud" class="input-fecha-seg">
                                                    </div>
                                                    <a href="#" class="link-detalle-seg">Detalle</a>
                                                </div>
                                            </div>

                                            <!-- RÉGIMEN PENSIONARIO -->
                                            <div class="bloque-regimen">

                                                <div class="fila-regimen-pension">
                                                    <label class="lbl-regimen">Régimen pensionario:</label>
                                                    <select id="regimenPensionario" class="select-regimen"
                                                        onchange="mostrarCamposPension()">
                                                        <option value="">- Seleccione -</option>
                                                        <!-- Carga dinámica desde CATALOGO_T11_REGIMEN_PENSIONARIO -->
                                                    </select>
                                                    <a href="#" class="link-consulta-sbs"
                                                        onclick="consultarSBS(event)">Consulta SBS</a>
                                                </div>
                                                <!-- CUSPP - se muestra solo cuando el régimen es AFP -->
                                                <div class="fila-cuspp" id="filaCUSPP" style="display: none;">
                                                    <label class="lbl-cuspp">CUSPP</label>
                                                    <input type="text" id="cuspp" class="input-cuspp" maxlength="12"
                                                        placeholder="">
                                                </div>
                                                <div class="fila-fechas-regimen">
                                                    <div class="grupo-fecha">
                                                        <span class="lbl-fecha">Fecha de Inicio<br>(dd/mm/aaaa)</span>
                                                        <input type="date" id="fechaInicioPension"
                                                            class="input-fecha-seg">
                                                    </div>
                                                    <div class="grupo-fecha">
                                                        <span class="lbl-fecha">Fecha de Fin<br>(dd/mm/aaaa)</span>
                                                        <input type="date" id="fechaFinPension" class="input-fecha-seg">
                                                    </div>
                                                    <a href="#" class="link-detalle-seg">Detalle</a>
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Columna Derecha - SCTR y Coberturas -->
                                        <div class="col-seguridad-der">
                                            <!-- ¿Aporta al SCTR? -->
                                            <div class="fila-sctr">
                                                <label class="lbl-sctr">¿Aporta al SCTR?</label>
                                                <div class="radios-sctr">
                                                    <label><input type="radio" name="aportaSCTR" value="SI"
                                                            onchange="mostrarCoberturasSctr()"> Sí</label>
                                                    <label><input type="radio" name="aportaSCTR" value="NO" checked
                                                            onchange="mostrarCoberturasSctr()"> No</label>
                                                </div>
                                            </div>

                                            <!-- Contenedor de coberturas SCTR (visible siempre, campos bloqueados cuando No) -->
                                            <div id="coberturasSctr">
                                                <!-- Cobertura Pensión -->
                                                <div class="fila-cobertura">
                                                    <label class="lbl-cobertura">Cobertura Pensión:</label>
                                                    <div class="radios-cobertura">
                                                        <label><input type="radio" name="coberturaPension" value="ONP"
                                                                disabled>
                                                            ONP</label>
                                                        <label><input type="radio" name="coberturaPension"
                                                                value="SEGURO_PRIVADO" disabled> Seguro Privado</label>
                                                    </div>
                                                </div>

                                                <!-- Cobertura Salud -->
                                                <div class="fila-cobertura">
                                                    <label class="lbl-cobertura">Cobertura Salud:</label>
                                                    <div class="radios-cobertura">
                                                        <label><input type="radio" name="coberturaSalud" value="ESSALUD"
                                                                disabled>
                                                            EsSalud</label>
                                                        <label><input type="radio" name="coberturaSalud" value="EPS"
                                                                disabled>
                                                            EPS</label>
                                                    </div>
                                                </div>

                                                <!-- Fechas de cobertura SCTR -->
                                                <div class="fila-fechas-cobertura">
                                                    <div class="grupo-fecha-cob">
                                                        <span class="lbl-fecha">Fecha de Inicio<br>(dd/mm/aaaa)</span>
                                                        <input type="date" id="fechaInicioCobertura"
                                                            class="input-fecha-seg" disabled>
                                                    </div>
                                                    <div class="grupo-fecha-cob">
                                                        <span class="lbl-fecha">Fecha de Fin<br>(dd/mm/aaaa)</span>
                                                        <input type="date" id="fechaFinCobertura"
                                                            class="input-fecha-seg" disabled>
                                                    </div>
                                                </div>
                                                <div class="fila-detalle-cob">
                                                    <a href="#" class="link-detalle-seg">Detalle</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Sección: Datos de la Situación Educativa -->
                            <div id="seccionSituacionEducativa" class="seccion-formulario colapsable"
                                style="display:none;">
                                <div class="seccion-header colapsable-header"
                                    onclick="toggleSeccion('situacionEducativa')">
                                    <span>Datos de la Situación Educativa</span>
                                    <i class="fas fa-chevron-down"></i>
                                </div>
                                <div class="seccion-contenido" id="contenidoSituacionEducativa" style="display:none;">
                                    <!-- Nota informativa -->
                                    <div style="border: 1px solid #ccc;
    padding: 8px;">
                                        <div class="nota-educativa">
                                            La Situación Educativa que deberá consignar es la de mayor nivel alcanzado
                                            por
                                            el trabajador.
                                        </div>

                                        <!-- Situación Educativa -->
                                        <div class="campo-educativo-principal">
                                            <label>Situación Educativa:</label>
                                            <select id="situacionEducativa" class="campo-select-educativo"
                                                onchange="mostrarTablaEstudios()">
                                                <option value="">- Seleccione -</option>
                                                <!-- Carga dinámica desde CATALOGO_T9_SITUACION_EDUCATIVA -->
                                            </select>
                                            <button type="button" class="btn-ver-estudios"
                                                onclick="verEstudiosAnteriores()">Ver Estudios Anteriores</button>
                                            <button type="button" class="btn-adicionar"
                                                onclick="abrirModalEstudios()">Adicionar Información</button>
                                        </div>

                                        <!-- Tabla de Estudios Concluidos -->
                                        <div id="tablaEstudiosConcluidos" class="tabla-estudios-container"
                                            style="display:none;">
                                            <div class="tabla-estudios-titulo">Relación de Estudios Concluidos:</div>
                                            <table class="tabla-estudios">
                                                <thead>
                                                    <tr>
                                                        <th>Estudios en el Perú</th>
                                                        <th>Tipo Institución</th>
                                                        <th>Régimen</th>
                                                        <th>Nombre Institución</th>
                                                        <th>Carrera</th>
                                                        <th>Año de Egreso</th>
                                                        <th>Modificar</th>
                                                        <th>Eliminar</th>
                                                    </tr>
                                                </thead>
                                                <tbody id="tbodyEstudios">
                                                    <!-- Se llena dinámicamente -->
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Modal: Detalle de Estudios Concluidos -->
                            <div id="modalEstudiosConcluidos" class="modal-overlay" style="display:none;">
                                <div class="modal-estudios">
                                    <div class="modal-header-estudios">
                                        <span>Detalle de Estudios Concluidos</span>
                                        <button class="btn-cerrar-modal"
                                            onclick="cerrarModalEstudios()">&times;</button>
                                    </div>
                                    <div class="modal-body-estudios">
                                        <p class="nota-modal-estudios">
                                            Sólo puede incluir hasta cinco registros por cada tipo de formación superior
                                            completa (Educación universitaria completa o Educación superior completa).
                                            De requerir ingresar más información, considere el estudio concluido más
                                            actual.
                                        </p>

                                        <!-- Formación Superior Completa -->
                                        <div class="campo-modal-est">
                                            <label>Formación Superior Completa:</label>
                                            <select id="formacionSuperior" class="campo-select-modal">
                                                <option value="">-</option>
                                                <option value="ED_SUP_COMPLETA">EDUCACIÓN SUPERIOR (INSTITUTO SUPERIOR, ETC) COMPLETA</option>
                                                <option value="ED_UNIV_COMPLETA">EDUCACIÓN UNIVERSITARIA COMPLETA</option>
                                            </select>
                                        </div>

                                        <!-- ¿Estudió en Perú? -->
                                        <div class="campo-modal-est">
                                            <label>¿Estudió en una Institución Educativa del Perú?</label>
                                            <div class="radio-grupo-modal">
                                                <label><input type="radio" name="estudioPeru" value="SI" checked> Sí</label>
                                                <label><input type="radio" name="estudioPeru" value="NO"> No</label>
                                            </div>
                                        </div>

                                        <!-- Régimen de la Institución -->
                                        <div class="campo-modal-est">
                                            <label>Régimen de la Institución Educativa:</label>
                                            <div class="radio-grupo-modal">
                                                <label><input type="radio" name="regimenInstitucion" value="PUBLICA"> Pública</label>
                                                <label><input type="radio" name="regimenInstitucion" value="PRIVADA"> Privada</label>
                                            </div>
                                        </div>

                                        <!-- Tipo de Institución Educativa -->
                                        <div class="campo-modal-est">
                                            <label>Tipo Institución Educativa:</label>
                                            <select id="tipoInstitucion" class="campo-select-modal" onchange="filtrarInstitucionesPorTipo()">
                                                <option value="">- Seleccione Tipo -</option>
                                                <option value="4">INSTITUTO DE EDUCACIÓN SUPERIOR TECNOLÓGICO (IEST)</option>
                                                <option value="5">INSTITUTO SUPERIOR PEDAGÓGICO (ISP)</option>
                                                <option value="7">EDUCACIÓN SUPERIOR DE FORMACIÓN ARTÍSTICA (ESFA)</option>
                                                <option value="6">UNIVERSIDAD (UNIV)</option>
                                                <option value="8">ESC. E INST. DE EDUC. SUP. TEC. DE LAS FFAA Y POLICIALES</option>
                                            </select>
                                        </div>

                                        <!-- Nombre de la Institución con buscador -->
                                        <div class="campo-modal-est">
                                            <label>Nombre de la Institución Educativa:</label>
                                            <div class="input-buscar-grupo">
                                                <div class="input-buscar-fila">
                                                    <input type="text" id="nombreInstitucion" class="campo-input-modal"
                                                        placeholder="Escriba para buscar..." autocomplete="off">
                                                    <input type="hidden" id="codigoInstitucion" value="">
                                                    <button type="button" class="btn-buscar-inst" onclick="buscarInstitucionEducativa()">Buscar</button>
                                                </div>
                                                <!-- Lista de resultados DEBAJO -->
                                              
                                            </div>
                                        </div>
  <div id="listaResultadosInstitucion" class="lista-resultados-catalogo" style="display:none;">
                                                    <div class="lista-resultados-header">Nombre de la Institución</div>
                                                    <div id="itemsInstitucion" class="lista-resultados-items"></div>
                                                </div>
                                        <!-- Carrera con buscador -->
                                        <div class="campo-modal-est">
                                            <label>Carrera:</label>
                                            <div class="input-buscar-grupo">
                                                <div class="input-buscar-fila">
                                                    <input type="text" id="carreraEstudio" class="campo-input-modal"
                                                        placeholder="Escriba para buscar..." autocomplete="off">
                                                    <input type="hidden" id="codigoCarrera" value="">
                                                    <button type="button" class="btn-buscar-inst" onclick="buscarCarreraEducativa()">Buscar</button>
                                                </div>
                                                <!-- Lista de resultados DEBAJO -->
                                                
                                            </div>
                                        </div>
<div id="listaResultadosCarrera" class="lista-resultados-catalogo" style="display:none;">
                                                    <div class="lista-resultados-header">Nombre de la Carrera</div>
                                                    <div id="itemsCarrera" class="lista-resultados-items"></div>
                                                </div>
                                        <!-- Año de Egreso -->
                                        <div class="campo-modal-est">
                                            <label>Año de Egreso:</label>
                                            <input type="text" id="anioEgreso" class="campo-input-modal" 
                                                placeholder="Año" maxlength="4" style="width:80px;"
                                                onkeypress="return event.charCode >= 48 && event.charCode <= 57">
                                        </div>

                                        <!-- Botones del modal -->
                                        <div class="modal-footer-estudios">
                                            <button type="button" class="btn-modal-estudios primario"
                                                onclick="agregarEstudio()">Aceptar</button>
                                            <button type="button" class="btn-modal-estudios"
                                                onclick="cerrarModalEstudios()">Cancelar</button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Sección: Datos Tributarios -->
                            <div id="seccionDatosTributarios" class="seccion-formulario colapsable"
                                style="display:none;">
                                <div class="seccion-header colapsable-header"
                                    onclick="toggleSeccion('datosTributarios')">
                                    <span>Datos Tributarios</span>
                                    <i class="fas fa-chevron-down"></i>
                                </div>
                                <div class="seccion-contenido" id="contenidoDatosTributarios" style="display:none;">
                                    <div class="datos-tributarios-contenido">
                                        <!-- Pregunta 1: Rentas exoneradas -->
                                        <div class="campo-tributario">
                                            <label class="lbl-tributario">¿Percibe rentas de 5ta exoneradas<br>(Inc. e)
                                                Art. 19 de la LIR?</label>
                                            <div class="radio-grupo-tributario">
                                                <label><input type="radio" name="rentasExoneradas" value="SI">
                                                    Sí</label>
                                                <label><input type="radio" name="rentasExoneradas" value="NO" checked>
                                                    No</label>
                                            </div>
                                        </div>

                                        <!-- Pregunta 2: Convenio doble imposición -->
                                        <div class="campo-tributario">
                                            <label class="lbl-tributario">¿Aplica convenio para evitar
                                                doble<br>imposición?</label>
                                            <div class="radio-grupo-tributario">
                                                <label><input type="radio" name="convenioDobleImposicion" value="SI"
                                                        onchange="mostrarSelectPaisConvenio()">
                                                    Sí</label>
                                                <label><input type="radio" name="convenioDobleImposicion" value="NO"
                                                        checked onchange="mostrarSelectPaisConvenio()"> No</label>
                                            </div>
                                        </div>

                                        <!-- Select de países del convenio (visible siempre, bloqueado cuando es No) -->
                                        <div class="campo-tributario" id="filaPaisConvenio">
                                            <label class="lbl-tributario">País del convenio:</label>
                                            <select id="paisConvenio" class="select-tributario" disabled>
                                                <option value="">-</option>
                                                <option value="NINGUNO">NINGUNO</option>
                                                <option value="CANADA">CANADÁ</option>
                                                <option value="CHILE">CHILE</option>
                                                <option value="CAN">CAN (Comunidad Andina)</option>
                                                <option value="BRASIL">BRASIL</option>
                                                <option value="MEXICO">MÉXICO</option>
                                                <option value="COREA">COREA</option>
                                                <option value="SUIZA">SUIZA</option>
                                                <option value="PORTUGAL">PORTUGAL</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Botón Aceptar (DENTRO DE TAB TRABAJADOR) -->
                            <div id="accionesFormulario" class="acciones-formulario" style="display:none;">
                                <button type="button" class="btn-aceptar" onclick="aceptarFormulario()">Aceptar</button>
                            </div>


                            <div id="notaAyuda" class="nota-ayuda" style="display:none;">
                                Para mayor detalle respecto a las opciones e información solicitada, sírvase ingresar al
                                siguiente enlace: <a href="#">Ayuda del T-Registro</a>
                            </div>

                        </div>
                        <!-- FIN Tab Trabajador -->

                        <!-- Contenido Tab: Pensionista -->
                        <div id="tabPensionista" class="tab-contenido" style="display:none;">
                            <div class="fieldset-grupo">
                                <legend class="fieldset-legend seccion-header">Información Complementaria</legend>
                                <div class="datos-laborales-grid">
                                    <!-- Columna Izquierda -->
                                    <div class="columna-izquierda">
                                        <!-- Tipo de Pensionista -->
                                        <div class="campo-linea">
                                            <label>Tipo de Pensionista:</label>
                                            <select id="tipoPensionista" class="campo-select-largo">
                                                <option value="">-</option>
                                                <option value="24">PENSIONISTA O CESANTE</option>
                                                <option value="26">PENSIONISTA - LEY 28320</option>
                                            </select>
                                        </div>

                                        <!-- Período del Pensionista -->
                                        <div class="campo-linea">
                                            <label>Período:</label>
                                            <div class="periodo-pensionista">
                                                <div class="fecha-grupo">
                                                    <span class="mini-label">Fecha de Inicio<br>(dd/mm/aaaa)</span>
                                                    <input type="date" id="fechaInicioPensionista" class="campo-fecha">
                                                </div>
                                                <div class="fecha-grupo">
                                                    <span class="mini-label">Fecha de Fin<br>(dd/mm/aaaa)</span>
                                                    <input type="date" id="fechaFinPensionista" class="campo-fecha"
                                                        onchange="activarMotivoFinPensionista()">
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Motivo de fin o suspensión -->
                                        <div class="campo-linea">
                                            <label>Motivo de fin o suspensión:</label>
                                            <div class="select-detalle-grupo">
                                                <select id="motivoFinPensionista" class="campo-select-largo" disabled
                                                    onchange="verificarMotivoBajaPensionista()">
                                                    <option value="">-</option>
                                                    <option value="09">FALLECIMIENTO</option>
                                                    <option value="10">SUSPENSIÓN DE LA PENSIÓN</option>
                                                    <option value="14">BAJA POR SUCESIÓN EN POSICIÓN DEL EMPLEADOR
                                                    </option>
                                                    <option value="16">OTROS MOTIVOS DE CADUCIDAD DE LA PENSIÓN</option>
                                                </select>
                                                <a href="#" class="link-detalle">Detalle</a>
                                            </div>
                                        </div>

                                        <!-- Régimen Pensionario -->
                                        <div class="campo-linea">
                                            <label>Régimen pensionario:</label>
                                            <select id="regimenPensionarioPensionista" class="campo-select-largo">
                                                <option value="">-</option>
                                                <option value="02">DL 19990 - SIST NAC DE PENS - ONP</option>
                                                <option value="03">DECRETO LEY 20530</option>
                                                <option value="12">OTROS REGIMENES PENSIONARIOS</option>
                                                <option value="13">REGIMEN DEL SERVICIO DIPLOMÁTICO DE LA REPÚBLICA
                                                </option>
                                            </select>
                                        </div>
                                    </div>

                                    <!-- Columna Derecha -->
                                    <div class="columna-derecha">
                                        <!-- Tipo de Pago -->
                                        <div class="campo-linea">
                                            <label>Tipo de Pago:</label>
                                            <select id="tipoPagoPensionista" class="campo-select-largo"
                                                onchange="mostrarCampoBancoPensionista()">
                                                <option value="">-</option>
                                                <option value="EFECTIVO">EFECTIVO</option>
                                                <option value="DEPOSITO">DEPÓSITO EN CUENTA</option>
                                                <option value="OTROS">OTROS</option>
                                            </select>
                                        </div>

                                        <!-- Campo Entidad Bancaria (solo visible cuando tipo pago es DEPOSITO) -->
                                        <div class="campo-linea campo-bancario" id="campoBancarioPensionista"
                                            style="display:none;">
                                            <label>Entidad y cuenta bancaria:</label>
                                            <div class="banco-cuenta-contenedor">
                                                <select id="entidadBancariaPensionista" class="campo-select-banco">
                                                    <option value="">Seleccione banco...</option>
                                                    <option value="BCP">BANCO DE CREDITO DEL PERU</option>
                                                    <option value="INTERBANK">INTERBANK</option>
                                                    <option value="CITIBANK">CITIBANK DEL PERU</option>
                                                    <option value="SCOTIABANK">SCOTIABANK PERU</option>
                                                    <option value="BBVA">BBVA BANCO CONTINENTAL</option>
                                                    <option value="BN">BANCO DE LA NACION</option>
                                                    <option value="FALABELLA">BANCO FALABELLA</option>
                                                    <option value="COMERCIO">BANCO DE COMERCIO</option>
                                                    <option value="PICHINCHA">BANCO PICHINCHA</option>
                                                    <option value="BIF">BANCO INTERAMERICANO DE FINANZAS</option>
                                                    <option value="BANBIF">BANBIF</option>
                                                    <option value="MIBANCO">MIBANCO</option>
                                                    <option value="GNB">BANCO GNB PERU</option>
                                                    <option value="RIPLEY">BANCO RIPLEY</option>
                                                    <option value="AZTECA">BANCO AZTECA</option>
                                                    <option value="CENCOSUD">BANCO CENCOSUD</option>
                                                    <option value="ICBC">ICBC PERU BANK</option>
                                                    <option value="SANTANDER">BANCO SANTANDER PERU</option>
                                                </select>
                                                <input type="text" id="cuentaBancariaPensionista"
                                                    class="campo-input-cuenta" placeholder="Número de cuenta"
                                                    maxlength="20">
                                            </div>
                                        </div>

                                        <!-- Situación -->
                                        <div class="campo-linea">
                                            <label>Situación:</label>
                                            <span id="situacionPensionista" class="valor-situacion-activo">ACTIVO</span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Botón Aceptar -->
                                <div class="botonera-inferior" style="margin-top: 20px; text-align: right;">
                                    <button class="btn-modal-accion primario"
                                        onclick="aceptarPensionista()">Aceptar</button>
                                </div>
                            </div>
                        </div>
                        <!-- FIN Tab Pensionista -->

                        <!-- Contenido Tab: Personal en formación laboral -->

                        <div id="tabFormacionLaboral" class="tab-contenido" style="display:none;">
                            <div class="fieldset-grupo">
                                <legend class="fieldset-legend seccion-header">Información Complementaria</legend>
                                <div class="datos-laborales-grid">
                                    <div class="columna-izquierda">
                                        <div class="campo-linea">
                                            <label>Tipo de modalidad formativa:</label>
                                            <select id="modalidadFormativa" class="campo-select-largo">
                                                <option value="">-</option>
                                                <option value="APRENDIZAJE">APRENDIZAJE CON PREDOM. EN LA EMPRESA
                                                </option>
                                                <option value="PRACTICAS_PRE">PRACTICAS PRE PROFESIONALES</option>
                                                <option value="PRACTICAS_PRO">PRACTICAS PROFESIONALES</option>
                                                <option value="PASANTIA">PASANTIA EN LA EMPRESA</option>
                                                <option value="REINSERCION">ACTUALIZACION PARA LA REINSERCION LABORAL
                                                </option>
                                            </select>
                                        </div>
                                        <div class="campo-linea">
                                            <label>Seguro médico:</label>
                                            <div class="radio-group-vertical">
                                                <label><input type="radio" name="seguroMedico" value="ESSALUD">
                                                    EsSalud</label>
                                                <label><input type="radio" name="seguroMedico" value="PRIVADO"> Compañía
                                                    Privada</label>
                                            </div>
                                        </div>
                                        <div class="campo-linea">
                                            <label>Situación Educativa:</label>
                                            <select id="situacionEducativaFormacion" class="campo-select-largo">
                                                <option value="">Seleccione</option>
                                                <option value="11">EDUCACION ESPECIAL INCOMPLETA</option>
                                                <option value="12">EDUCACION ESPECIAL COMPLETA</option>
                                                <option value="13">EDUCACION PRIMARIA INCOMPLETA</option>
                                                <option value="14">EDUCACION PRIMARIA COMPLETA</option>
                                                <option value="15">EDUCACION SECUNDARIA INCOMPLETA</option>
                                                <option value="16">EDUCACION SECUNDARIA COMPLETA</option>
                                                <option value="17">EDUCACION TECNICA INCOMPLETA</option>
                                                <option value="18">EDUCACION TECNICA COMPLETA</option>
                                                <option value="19">EDUCACION SUPERIOR (INSTITUTO SUPERIOR, ETC)
                                                    INCOMPLETA</option>
                                                <option value="20">EDUCACION SUPERIOR (INSTITUTO SUPERIOR, ETC) COMPLETA
                                                </option>
                                                <option value="21">EDUCACION UNIVERSITARIA INCOMPLETA</option>
                                                <option value="22">EDUCACION UNIVERSITARIA COMPLETA</option>
                                                <option value="23">GRADO DE BACHILLER</option>
                                                <option value="24">TITULADO</option>
                                                <option value="25">ESTUDIOS DE MAESTRIA INCOMPLETA</option>
                                                <option value="26">ESTUDIOS DE MAESTRIA COMPLETA</option>
                                                <option value="27">GRADO DE MAESTRIA</option>
                                                <option value="28">ESTUDIOS DE DOCTORADO INCOMPLETO</option>
                                                <option value="29">ESTUDIOS DE DOCTORADO COMPLETO</option>
                                                <option value="30">GRADO DE DOCTOR</option>
                                            </select>
                                        </div>
                                        <div class="campo-linea campo-ocupacion-linea">
                                            <label>Ocupación:</label>
                                            <div class="ocupacion-contenedor">
                                                <div class="ocupacion-codigo-grupo">
                                                    <span class="mini-label">Código</span>
                                                    <input type="text" id="codigoOcupacionFormacion"
                                                        class="campo-codigo" readonly tabindex="-1">
                                                </div>
                                                <div class="ocupacion-nombre-grupo">
                                                    <span class="mini-label">Nombre</span>
                                                    <div class="autocomplete-wrapper">
                                                        <input type="text" id="nombreOcupacionFormacion"
                                                            class="campo-input-ocupacion"
                                                            placeholder="Escriba para buscar ocupación..."
                                                            onkeyup="buscarOcupacionFormacion(this.value)"
                                                            onfocus="mostrarListaOcupacionesFormacion()"
                                                            autocomplete="off">
                                                        <div id="listaOcupacionesFormacion" class="lista-ocupaciones">
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="campo-linea">
                                            <label>Centro de Formación:</label>
                                            <div class="radio-group-vertical">
                                                <label><input type="radio" name="centroFormacion"
                                                        value="CENTRO_EDUCATIVO"> Centro Educativo</label>
                                                <label><input type="radio" name="centroFormacion" value="UNIVERSIDAD">
                                                    Universidad</label>
                                                <label><input type="radio" name="centroFormacion" value="INSTITUTO">
                                                    Instituto</label>
                                                <label><input type="radio" name="centroFormacion" value="OTROS">
                                                    Otros</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="columna-derecha">
                                        <div class="campo-linea-horizontal">
                                            <label>Periodo formativo:</label>
                                            <div class="fechas-periodo">
                                                <div>
                                                    <span class="mini-label">Fecha de Inicio (dd/mm/aaaa)</span>
                                                    <input type="date" id="fechaInicioFormacion" class="campo-fecha">
                                                </div>
                                                <div>
                                                    <span class="mini-label">Fecha de Fin (dd/mm/aaaa)</span>
                                                    <input type="date" id="fechaFinFormacion" class="campo-fecha">
                                                    <a href="#" class="link-detalle">Detalle</a>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="campo-linea">
                                            <label>Establecimiento en el que se forma:</label>
                                            <div class="establecimiento-group">
                                                <span class="mini-label">Código Local</span>
                                                <select id="establecimientoFormacion" class="campo-select">
                                                    <option value="">-</option>
                                                    <option value="PRINCIPAL">0000 - OFICINA PRINCIPAL</option>
                                                </select>
                                                <a href="#" class="link-detalle">Detalle</a>
                                            </div>
                                        </div>
                                        <div class="campo-linea">
                                            <label>¿Presenta Discapacidad?:</label>
                                            <div class="radio-group-horizontal">
                                                <label><input type="radio" name="discapacidadFormacion" value="SI">
                                                    Sí</label>
                                                <label><input type="radio" name="discapacidadFormacion" value="NO"
                                                        checked> No</label>
                                            </div>
                                        </div>
                                        <div class="campo-linea">
                                            <label>¿Horario Nocturno?:</label>
                                            <div class="radio-group-horizontal">
                                                <label><input type="radio" name="horarioNocturnoFormacion" value="SI">
                                                    Sí</label>
                                                <label><input type="radio" name="horarioNocturnoFormacion" value="NO"
                                                        checked> No</label>
                                            </div>
                                        </div>
                                        <div class="campo-linea">
                                            <label>Situación:</label>
                                            <span class="valor-texto">ACTIVO</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="botonera-inferior" style="margin-top: 20px; text-align: right;">
                                    <button class="btn-modal-accion primario"
                                        onclick="aceptarFormacionLaboral()">Aceptar</button>
                                </div>
                            </div>
                        </div>

                    </div>
                    <!-- FIN seccion-contenido -->
                </div>
                <!-- FIN seccionCategoria -->

                <!-- Pantalla de Resumen con Checks (después de Aceptar) -->
                <div id="pantallaResumenChecks" class="pantalla-resumen-checks" style="display:none;">
                    <div class="resumen-categorias">
                        <div class="categoria-check" id="checkTrabajador">
                            <i class="fas fa-check-circle check-verde"></i>
                            <span>Trabajador</span>
                        </div>
                        <div class="categoria-check" id="checkPensionista">
                            <span>Pensionista</span>
                        </div>
                        <div class="categoria-check" id="checkFormacionLaboral">
                            <span>Personal en formación laboral</span>
                        </div>
                        <div class="categoria-check" id="checkPersonalTerceros">
                            <span>Personal de Terceros</span>
                        </div>
                    </div>
                    <div class="botones-resumen">
                        <button type="button" class="btn-grabar" onclick="grabarRegistro()">Grabar</button>
                        <button type="button" class="btn-retornar" onclick="retornarFormulario()">Retornar</button>
                    </div>
                </div>

                <!-- Pantalla de Confirmación de Grabación -->
                <div id="pantallaConfirmacionGrabado" class="pantalla-confirmacion" style="display:none;">
                    <div class="confirmacion-header">
                        <h3>Impresión de Constancias de Alta, Modificación o Baja de un Prestador de Servicios</h3>
                    </div>
                    <div class="confirmacion-body">
                        <div class="confirmacion-seccion">
                            <h4>Datos de Identificación</h4>
                            <p class="confirmacion-mensaje">Se ha realizado el alta, modificación o baja de un prestador
                                de servicios satisfactoriamente, cuyos datos de identificación son:</p>
                            <div class="confirmacion-datos">
                                <div class="dato-confirmacion">
                                    <span class="lbl-conf">Tipo y Número de Documento:</span>
                                    <span class="val-conf" id="confTipoNumDoc">L.E / DNI -</span>
                                </div>
                                <div class="dato-confirmacion">
                                    <span class="lbl-conf">Fecha de Nacimiento:</span>
                                    <span class="val-conf" id="confFechaNac"></span>
                                </div>
                                <div class="dato-confirmacion">
                                    <span class="lbl-conf">País emisor de Documento:</span>
                                    <span class="val-conf" id="confPaisDoc">PERÚ</span>
                                </div>
                                <div class="dato-confirmacion">
                                    <span class="lbl-conf">Apellidos y Nombres:</span>
                                    <span class="val-conf" id="confNombres"></span>
                                </div>
                            </div>
                        </div>

                        <div class="confirmacion-seccion">
                            <h4>Categorías en las cuales se realizó el alta, modificación o baja de un prestador de
                                servicios:</h4>
                            <table class="tabla-confirmacion">
                                <thead>
                                    <tr>
                                        <th style="width:200px;"></th>
                                        <th>Alta</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Trabajador</td>
                                        <td>Alta</td>
                                        <td><a href="#" class="link-imprimir-cir" onclick="imprimirCIR(event)">Imprimir
                                                CIR</a></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="confirmacion-footer">
                        <button type="button" class="btn-retornar" onclick="retornarInicio()">Retornar</button>
                    </div>
                </div>

                <!-- Pantalla de Confirmación de BAJA -->
                <div id="pantallaConfirmacionBaja" class="pantalla-confirmacion" style="display:none;">
                    <div class="confirmacion-header">
                        <h3>Impresión de Constancias de Alta, Modificación o Baja de un Prestador de Servicios</h3>
                    </div>
                    <div class="confirmacion-body">
                        <div class="confirmacion-seccion">
                            <h4>Datos de Identificación</h4>
                            <p class="confirmacion-mensaje">Se ha realizado el alta, modificación o baja de un prestador
                                de servicios satisfactoriamente, cuyos datos de identificación son:</p>
                            <div class="confirmacion-datos">
                                <div class="dato-confirmacion">
                                    <span class="lbl-conf">Tipo y Número de Documento:</span>
                                    <span class="val-conf" id="confBajaTipoNumDoc">L.E / DNI -</span>
                                </div>
                                <div class="dato-confirmacion">
                                    <span class="lbl-conf">Fecha de Nacimiento:</span>
                                    <span class="val-conf" id="confBajaFechaNac"></span>
                                </div>
                                <div class="dato-confirmacion">
                                    <span class="lbl-conf">País emisor de Documento:</span>
                                    <span class="val-conf" id="confBajaPaisDoc">PERÚ</span>
                                </div>
                                <div class="dato-confirmacion">
                                    <span class="lbl-conf">Apellidos y Nombres:</span>
                                    <span class="val-conf" id="confBajaNombres"></span>
                                </div>
                            </div>
                        </div>

                        <div class="confirmacion-seccion">
                            <h4>Categorías en las cuales se realizó el alta, modificación o baja de un prestador de
                                servicios:</h4>
                            <table class="tabla-confirmacion tabla-baja">
                                <thead>
                                    <tr>
                                        <th style="width:200px;"></th>
                                        <th>Baja</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Trabajador</td>
                                        <td>Baja</td>
                                        <td><a href="#" class="link-imprimir-cir"
                                                onclick="imprimirConstanciaBaja(event)">Imprimir CIR</a></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="confirmacion-footer">
                        <button type="button" class="btn-retornar" onclick="retornarInicio()">Retornar</button>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <!-- Modal: Búsqueda de Persona -->
    <!-- Modal: Búsqueda de Persona (Estructura SUNAT Real) -->
    <div id="modalBusquedaPersona" class="modal-overlay">
        <div class="modal-busqueda-sunat">
            <div class="modal-header-sunat">
                <span>Búsqueda de Persona</span>
                <button class="btn-cerrar-modal" onclick="cerrarBusquedaPersona()">&times;</button>
            </div>

            <div class="modal-body-sunat">
                <!-- Título interno azul -->
                <div class="titulo-interno-sunat">Búsqueda de Persona</div>

                <div class="grid-busqueda">
                    <!-- Fila 1 -->
                    <div class="fila-dato">
                        <label>Tipo de Documento:</label>
                        <select id="tipoDocBusqueda" class="input-sunat">
                            <option value="DNI">L.E / DNI</option>
                            <option value="CE">CARNET DE EXTRANJERIA</option>
                            <option value="PASAPORTE">PASAPORTE</option>
                        </select>
                    </div>

                    <!-- Fila 2: Num Doc y Fecha -->
                    <div class="fila-dato">
                        <label>Número de Documento:</label>
                        <div class="grupo-inputs-linea">
                            <input type="text" id="numDocBusqueda" class="input-sunat corto" maxlength="12">
                            <span class="separador-fecha">Fecha de Nacimiento:</span>
                            <input type="text" id="fechaNacBusqueda" class="input-sunat fecha" placeholder="dd/mm/aaaa"
                                maxlength="10" oninput="formatearFechaNacimiento(this)">
                        </div>
                    </div>

                    <!-- Fila 3: País y Botón Buscar -->
                    <div class="fila-dato">
                        <label>País Emisor del Documento:</label>
                        <div class="grupo-inputs-linea">
                            <select id="paisEmisorBusqueda" class="input-sunat">
                                <option value="PERU">PERÚ</option>
                                <option value="EXTRANJERO">EXTRANJERO</option>
                            </select>
                            <button class="btn-buscar-sunat" onclick="realizarBusquedaPersona()">Buscar</button>
                        </div>
                    </div>

                    <div class="separador-horizontal"></div>

                    <!-- Fila 4: Apellido Paterno -->
                    <div class="fila-dato">
                        <label>Apellido Paterno:</label>
                        <input type="text" id="apPaternoBusqueda" class="input-sunat largo disabled" disabled>
                    </div>

                    <!-- Fila 5: Apellido Materno -->
                    <div class="fila-dato">
                        <label>Apellido Materno:</label>
                        <input type="text" id="apMaternoBusqueda" class="input-sunat largo disabled" disabled>
                    </div>

                    <!-- Fila 6: Nombres -->
                    <div class="fila-dato">
                        <label>Nombres:</label>
                        <input type="text" id="nombresBusqueda" class="input-sunat largo disabled" disabled>
                    </div>

                    <!-- Fila 7: Sexo -->
                    <div class="fila-dato">
                        <label>Sexo:</label>
                        <div class="radio-group-sunat">
                            <label><input type="radio" name="sexoBusqueda" value="M" disabled> Masculino</label>
                            <label><input type="radio" name="sexoBusqueda" value="F" disabled> Femenino</label>
                        </div>
                    </div>
                </div>

                <!-- Mensaje de ayuda para pruebas -->
                <div class="mensaje-ayuda-dni" style="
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
                    <div
                        style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #b8daff; display: flex; gap: 20px; flex-wrap: wrap;">
                        <div>
                            <strong>👨 Hombre:</strong> DNI <code
                                style="background:#fff;padding:2px 5px;border-radius:3px;cursor:pointer;"
                                onclick="document.getElementById('numDocBusqueda').value='02394932';document.getElementById('fechaNacBusqueda').value='15/03/1990';">02394932</code>
                            | Fecha: <code style="background:#fff;padding:2px 5px;border-radius:3px;">15/03/1990</code>
                        </div>
                        <div>
                            <strong>👩 Mujer:</strong> DNI <code
                                style="background:#fff;padding:2px 5px;border-radius:3px;cursor:pointer;"
                                onclick="document.getElementById('numDocBusqueda').value='03847261';document.getElementById('fechaNacBusqueda').value='22/07/1992';">03847261</code>
                            | Fecha: <code style="background:#fff;padding:2px 5px;border-radius:3px;">22/07/1992</code>
                        </div>
                    </div>
                </div>

                <!-- Footer Botones -->
                <div class="modal-footer-sunat">
                    <button class="btn-footer disabled">Nuevo</button>
                    <button class="btn-footer disabled">Grabar</button>
                    <button class="btn-footer" onclick="limpiarFormularioBusqueda()">Limpiar</button>
                    <button class="btn-footer" onclick="cerrarBusquedaPersona()">Retornar</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal: Registro de Dirección -->
    <!-- Modal: Registro de Dirección -->
    <div id="modalRegistroDireccion" class="modal-overlay" style="display:none;">
        <div class="modal-direccion">
            <div class="modal-header-busqueda">
                <span>Registro de Dirección</span>
                <button class="btn-cerrar-modal" onclick="cerrarRegistroDireccion()">&times;</button>
            </div>
            <div class="modal-body-busqueda">
                <div class="modal-body-sunat">
                    <!-- Ubicación Ubigeo -->
                    <div class="campo-detalle-ubi">
                        <label>Departamento:</label>
                        <select id="departamentoDireccion" class="campo-select">
                            <option value="">Seleccione el Departamento.</option>
                        </select>
                    </div>
                    <div class="campo-detalle-ubi">
                        <label>Provincia:</label>
                        <select id="provinciaDireccion" class="campo-select">
                            <option value="">-</option>
                        </select>
                    </div>
                    <div class="campo-detalle-ubi">
                        <label>Distrito:</label>
                        <select id="distritoDireccion" class="campo-select">
                            <option value="">-</option>
                        </select>
                    </div>

                    <!-- Campos de Vía en Grid Horizontal -->
                    <div class="campos-via-grid">
                        <div class="campo-via">
                            <label>Tipo de vía</label>
                            <select id="tipoVia">
                                <option value="">-</option>
                            </select>
                        </div>
                        <div class="campo-via">
                            <label>Nombre de vía</label>
                            <input type="text" id="nombreVia">
                        </div>
                        <div class="campo-via">
                            <label>Número</label>
                            <input type="text" id="numeroVia">
                        </div>
                        <div class="campo-via">
                            <label>Dpto</label>
                            <input type="text" id="dptoVia">
                        </div>
                        <div class="campo-via">
                            <label>Interior</label>
                            <input type="text" id="interiorVia">
                        </div>
                        <div class="campo-via">
                            <label>Manzana</label>
                            <input type="text" id="manzanaVia">
                        </div>
                        <div class="campo-via">
                            <label>Lote</label>
                            <input type="text" id="loteVia">
                        </div>
                        <div class="campo-via">
                            <label>Km.</label>
                            <input type="text" id="kmVia">
                        </div>
                        <div class="campo-via">
                            <label>Block</label>
                            <input type="text" id="blockVia">
                        </div>
                        <div class="campo-via">
                            <label>Etapa</label>
                            <input type="text" id="etapaVia">
                        </div>
                    </div>

                    <!-- Zona y Referencia -->
                    <div class="campo-detalle-ubi">
                        <label>Tipo de zona</label>
                        <select id="tipoZona" style="width:100px; margin-right:5px;">
                            <option value="">-</option>
                        </select>
                        <label style="width:auto; margin-right:5px;">Nombre de zona</label>
                        <input type="text" id="nombreZona" style="width:200px;">
                    </div>

                    <div class="campo-detalle-ubi">
                        <label>Referencia</label>
                        <input type="text" id="referenciaDireccion" style="width:400px;">
                    </div>

                    <div class="campo-detalle-ubi">
                        <label style="width:auto; margin-right:10px;">Referente para Centro Asistencial EsSalud:</label>
                        <input type="radio" name="refEssalud" value="SI" checked> Sí
                        <input type="radio" name="refEssalud" value="NO" style="margin-left:10px;"> No
                    </div>
                </div>

                <div class="modal-acciones-busqueda">
                    <button class="btn-modal-accion primario" onclick="guardarDireccion()">Aceptar</button>
                    <button class="btn-modal-accion" onclick="limpiarDireccion()">Limpiar</button>
                    <button class="btn-modal-accion" onclick="cerrarRegistroDireccion()">Retornar</button>
                </div>
            </div>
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

    <!-- Catálogos SUNAT (debe cargarse ANTES de t-registro.js) -->
    <script src="js/catalogos-sunat.js?v=<?php echo time(); ?>"></script>
    <script src="js/t-registro.js?v=<?php echo time(); ?>"></script>
</body>




</html>



<!-- Simulador académico  T-Registro – versión completa corregida -->