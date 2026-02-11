<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SUNAT - Menú SOL</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/menu-sol.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>

<body>
    <!-- Header SUNAT -->
    <header class="header">
        <div class="header-content">
            <div class="logo-sunat">
                <img src="img/sunat.png" alt="SUNAT"
                    onerror="this.outerHTML='<span class=\'logo-text\'><i class=\'fas fa-landmark\'></i> SUNAT</span>'">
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
                <span>¿Qué necesitas hacer?</span>
            </div>

            <nav class="sidebar-menu">
                <!-- Personas -->
                <div class="menu-item" onclick="toggleSubmenu(this)">
                    <i class="fas fa-user menu-icon"></i>
                    <span>Personas</span>
                    <i class="fas fa-chevron-right arrow"></i>
                </div>

                <!-- Empresas -->
                <div class="menu-item active" onclick="toggleSubmenu(this)">
                    <i class="fas fa-building menu-icon"></i>
                    <span>Empresas</span>
                    <i class="fas fa-chevron-right arrow"></i>
                </div>

                <!-- Operador de Comercio Exterior -->
                <div class="menu-item" onclick="toggleSubmenu(this)">
                    <i class="fas fa-globe menu-icon"></i>
                    <span>Operador de Comercio Exterior</span>
                    <i class="fas fa-chevron-right arrow"></i>
                </div>
            </nav>
        </aside>

        <!-- Contenido Principal -->
        <main class="main-content">
            <!-- Pregunta -->


            <!-- Barra de búsqueda -->
            <div class="search-bar">
                <input type="text" placeholder="Busque una opción del menú" id="searchMenu">
                <button class="search-btn"><i class="fas fa-search"></i></button>
            </div>

            <!-- Opciones del menú -->
            <div class="menu-options">
                <!-- Columna izquierda -->
                <div class="menu-column">
                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Mis Declaraciones y pagos</span>
                    </div>
                    <div class="submenu-options">
                        <a href="index.php" class="submenu-item">
                            <i class="fas fa-file-invoice-dollar"></i>
                            Declara Fácil 621 - IGV Renta Mensual
                        </a>
                        <a href="rus.php" class="submenu-item">
                            <i class="fas fa-file-invoice-dollar"></i>
                            Nuevo RUS - 1611
                        </a>
                        <a href="#" class="submenu-item">Otras Declaraciones</a>
                    </div>

                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Mi RUC y Otros Registros</span>
                    </div>
                    <div class="submenu-options">
                        <a href="#" class="submenu-item">Mis Datos del RUC</a>
                        <a href="#" class="submenu-item">Actualizo información de mi RUC</a>
                        <a href="#" class="submenu-item">Reporte Tributario y Aduanero</a>
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                T-Registro
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <!-- Registro de Derechohabientes -->
                                <div class="submenu-group">
                                    <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                        <i class="fas fa-caret-right"></i>
                                        Registro de Derechohabientes
                                    </span>
                                    <div class="submenu-subitems" style="display:none;">
                                        <a href="derechohabientes.php" class="submenu-item">
                                            <i class="fas fa-arrow-right"></i>
                                            Registro
                                        </a>
                                        <a href="carga-masiva-dh.php" class="submenu-item">Carga Masiva</a>
                                        <a href="consultas-reportes-dh.php" class="submenu-item">Consultas y
                                            reportes</a>
                                    </div>
                                </div>

                                <!-- Registro del Empleador -->
                                <div class="submenu-group">
                                    <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                        <i class="fas fa-caret-right"></i>
                                        Registro del Empleador
                                    </span>
                                    <div class="submenu-subitems" style="display:none;">
                                        <a href="registro-empleador.php" class="submenu-item">
                                            <i class="fas fa-arrow-right"></i>
                                            Registro
                                        </a>
                                    </div>
                                </div>

                                <!-- Registro de Trabajadores -->
                                <div class="submenu-group">
                                    <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                        <i class="fas fa-caret-right"></i>
                                        Registro de Trabaj., Pension., Pers. en forma
                                    </span>
                                    <div class="submenu-subitems" style="display:none;">
                                        <a href="t-registro.php" class="submenu-item">
                                            <i class="fas fa-arrow-right"></i>
                                            Registro individual
                                        </a>
                                        <a href="carga-masiva.php" class="submenu-item">Carga masiva</a>
                                        <a href="consultas-reportes-tr.php" class="submenu-item">Consultas y
                                            reportes</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <a href="#" class="submenu-item">Registro del Trab. del Hogar y sus derechohabientes</a>
                        <a href="#" class="submenu-item">Exportadores de Servicios</a>
                        <a href="#" class="submenu-item">Envio Reporte Tributario</a>
                        <a href="#" class="submenu-item">Establecimientos Afiliados</a>
                        <a href="#" class="submenu-item">Establecimientos Autorizados</a>
                        <a href="#" class="submenu-item">Registro Productores Mineros y Fab. Nac. Joyas D. Leg. 1552</a>
                    </div>

                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Guía de Remisión Electrónica</span>
                    </div>
                    <div class="submenu-options">
                        <!-- Guía de Remisión Electrónica (submenú) -->
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                Guía de Remisión Electrónica
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="#" class="submenu-item">Consultar GRE</a>
                            </div>
                        </div>
                        <!-- Baja de GRE -->
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                Baja de GRE
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="baja-guia-remision.php" class="submenu-item">
                                    <i class="fas fa-arrow-right"></i>
                                    Baja de GRE
                                </a>
                            </div>
                        </div>
                        <!-- Catálogo de frecuentes -->
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                Catálogo de frecuentes
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="#" class="submenu-item">Gestionar catálogo</a>
                            </div>
                        </div>
                        <!-- Consulta de GRE -->
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                Consulta de GRE
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="#" class="submenu-item">Consultar GRE</a>
                            </div>
                        </div>
                        <!-- Consulta de obligados -->
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                Consulta de obligados
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="#" class="submenu-item">Consultar obligados</a>
                            </div>
                        </div>
                        <!-- Emisión de GRE -->
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                Emisión de GRE
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="guia-remision.php" class="submenu-item">
                                    <i class="fas fa-arrow-right"></i>
                                    Emisión de GRE
                                </a>
                            </div>
                        </div>
                        <!-- Emisión de GRE - por eventos -->
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                Emisión de GRE - por eventos
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="#" class="submenu-item">Emisión por eventos</a>
                            </div>
                        </div>
                        <!-- No conformidad de GRE -->
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                No conformidad de GRE
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="#" class="submenu-item">Registrar no conformidad</a>
                            </div>
                        </div>
                    </div>

                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Perfil de Cumplimiento</span>
                    </div>

                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Comprobantes de pago</span>
                    </div>
                    <div class="submenu-options">
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                Comprobantes de Pago
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="#" class="submenu-item">Consulta de Comprobantes</a>
                            </div>
                        </div>
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                Comprobantes de Pago Físico
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="#" class="submenu-item">Autorización de Impresión</a>
                            </div>
                        </div>
                        <a href="#" class="submenu-item">Certificado Digital Tributario - CDT</a>
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                Otros Sistemas de Emisión Electrónica
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="#" class="submenu-item">Consultas</a>
                            </div>
                        </div>
                        <!-- SEE - SOL -->
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                SEE - SOL
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <!-- Recibo por Honorarios Electrónicos -->
                                <div class="submenu-group">
                                    <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                        <i class="fas fa-caret-right"></i>
                                        Recibo por Honorarios Electrónicos
                                    </span>
                                    <div class="submenu-subitems" style="display:none;">
                                        <a href="recibo-honorarios.php" class="submenu-item">
                                            <i class="fas fa-arrow-right"></i>
                                            Emitir Recibo
                                        </a>
                                        <a href="#" class="submenu-item">Consultar Recibos</a>
                                    </div>
                                </div>
                                <!-- Factura Electrónica -->
                                <div class="submenu-group">
                                    <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                        <i class="fas fa-caret-right"></i>
                                        Factura Electrónica
                                    </span>
                                    <div class="submenu-subitems" style="display:none;">
                                        <a href="factura-electronica.php" class="submenu-item">
                                            <i class="fas fa-arrow-right"></i>
                                            Emitir Factura
                                        </a>
                                        <a href="nota-credito-factura.php" class="submenu-item">Emitir Nota de
                                            Crédito</a>
                                        <a href="nota-debito-factura.php" class="submenu-item">Emitir Nota de Débito</a>
                                        <a href="consultas-factura.php" class="submenu-item">Consultar Factura y
                                            Nota</a>
                                    </div>
                                </div>
                                <!-- Boleta de Venta Electrónica -->
                                <div class="submenu-group">
                                    <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                        <i class="fas fa-caret-right"></i>
                                        Boleta de Venta Electrónica
                                    </span>
                                    <div class="submenu-subitems" style="display:none;">
                                        <a href="boleta-venta.php" class="submenu-item">
                                            <i class="fas fa-arrow-right"></i>
                                            Emitir Boleta de Venta
                                        </a>
                                        <a href="nota-credito.php" class="submenu-item">Emitir Nota de Crédito</a>
                                        <a href="nota-debito.php" class="submenu-item">Emitir Nota de Débito</a>
                                        <a href="consultas-boleta.php" class="submenu-item">Consultar Boleta de Venta y
                                            Nota</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- SEE - Del Contribuyente -->
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                SEE - Del Contribuyente y Envío de Documentos
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="#" class="submenu-item">Consultas</a>
                            </div>
                        </div>
                        <a href="#" class="submenu-item">Liquidación de Compra</a>
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                Proveedor de Servicios Electrónicos-PSE
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="#" class="submenu-item">Consultas</a>
                            </div>
                        </div>
                        <a href="#" class="submenu-item">Contingencia de Comprobantes de Pago</a>
                        <div class="submenu-group">
                            <span class="submenu-group-title" onclick="toggleSubmenuGroup(event, this)">
                                <i class="fas fa-caret-right"></i>
                                Operador de Servicios Electrónicos - OSE
                            </span>
                            <div class="submenu-subitems" style="display:none;">
                                <a href="#" class="submenu-item">Consultas</a>
                            </div>
                        </div>
                        <a href="#" class="submenu-item">Sistema Emisión Electrónica - OSE</a>
                        <a href="#" class="submenu-item">Comprobantes - Contingencia</a>
                    </div>

                    <div class="menu-option active" onclick="toggleOption(this)">
                        <i class="fas fa-caret-down"></i>
                        <span>Sistema Integrado de Registros Electrónicos</span>
                    </div>
                    <div class="submenu-options show">
                        <div class="submenu-group">
                            <span class="submenu-group-title">
                                <i class="fas fa-caret-right"></i>
                                Registros Electrónicos
                            </span>
                            <div class="submenu-subitems">
                                <a href="sire.php?tipo=ventas" class="submenu-item highlight">
                                    <i class="fas fa-arrow-right"></i>
                                    Registro de Ventas e Ingresos Electrónico
                                </a>
                                <a href="sire.php?tipo=compras" class="submenu-item">
                                    <i class="fas fa-arrow-right"></i>
                                    Registro de Compras Electrónico
                                </a>
                            </div>
                        </div>
                        <a href="sire.php" class="submenu-item">
                            <i class="fas fa-arrow-right"></i>
                            Generación de Registros Electrónicos
                        </a>
                        <a href="#" class="submenu-item">Módulo de reportes</a>
                        <a href="#" class="submenu-item">Registros Electrónicos</a>
                    </div>
                </div>

                <!-- Columna derecha -->
                <div class="menu-column">
                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Nuevo Sist. de Embargo por Medios Telemáticos</span>
                    </div>

                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Plataforma de Confirmación del RHE y de la FE</span>
                    </div>

                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Libro de Reclamaciones</span>
                    </div>

                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Revisión de mis deudas</span>
                    </div>

                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Mi fraccionamiento</span>
                    </div>

                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Expediente Virtual</span>
                    </div>

                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Opción para Imprentas SOL</span>
                    </div>

                    <div class="menu-option" onclick="toggleOption(this)">
                        <i class="fas fa-caret-right"></i>
                        <span>Plataforma Electrónica de Fiscalización</span>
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
            <a href="privacidad.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Política de
                Privacidad</a>
        </div>
    </footer>

    <script>
        // Verificar sesión
        document.addEventListener('DOMContentLoaded', function () {
            const usuario = sessionStorage.getItem('sunat_usuario');
            if (!usuario) {
                window.location.href = 'login.php';
                return;
            }

            // Cargar datos del usuario
            cargarDatosUsuario();

            // Actualizar fecha/hora
            actualizarFechaHora();
            setInterval(actualizarFechaHora, 1000);
        });

        function cargarDatosUsuario() {
            const usuario = sessionStorage.getItem('sunat_usuario');
            if (usuario) {
                const datos = JSON.parse(usuario);
                const nombreEl = document.getElementById('nombreUsuario');
                if (nombreEl && datos.razonSocial) {
                    nombreEl.textContent = datos.razonSocial;
                }
            }
        }

        function actualizarFechaHora() {
            const now = new Date();
            const opciones = {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            };
            document.getElementById('fechaHora').textContent = now.toLocaleDateString('es-PE', opciones).replace(',', '');
        }

        function cerrarSesion() {
            if (confirm('¿Está seguro de cerrar sesión?')) {
                sessionStorage.clear();
                window.location.href = 'sol.php';
            }
        }

        function toggleSidebar() {
            document.querySelector('.sidebar').classList.toggle('collapsed');
            document.querySelector('.main-content').classList.toggle('expanded');
        }

        function toggleSubmenu(element) {
            document.querySelectorAll('.menu-item').forEach(item => {
                if (item !== element) {
                    item.classList.remove('active');
                }
            });
            element.classList.toggle('active');
        }

        function toggleOption(element) {
            const isActive = element.classList.contains('active');
            const submenu = element.nextElementSibling;

            // Cambiar icono
            const icon = element.querySelector('i');
            if (icon.classList.contains('fa-caret-right')) {
                icon.classList.remove('fa-caret-right');
                icon.classList.add('fa-caret-down');
            } else {
                icon.classList.remove('fa-caret-down');
                icon.classList.add('fa-caret-right');
            }

            element.classList.toggle('active');

            if (submenu && submenu.classList.contains('submenu-options')) {
                submenu.classList.toggle('show');
            }
        }

        function toggleSubmenuGroup(event, element) {
            event.stopPropagation();
            const icon = element.querySelector('i');
            const subitems = element.nextElementSibling;

            if (icon.classList.contains('fa-caret-right')) {
                icon.classList.remove('fa-caret-right');
                icon.classList.add('fa-caret-down');
                if (subitems) subitems.style.display = 'block';
            } else {
                icon.classList.remove('fa-caret-down');
                icon.classList.add('fa-caret-right');
                if (subitems) subitems.style.display = 'none';
            }
        }

        function toggleSubmenuSubgroup(event, element) {
            event.stopPropagation();
            const icon = element.querySelector('i');
            const subitems = element.nextElementSibling;

            if (icon.classList.contains('fa-caret-right')) {
                icon.classList.remove('fa-caret-right');
                icon.classList.add('fa-caret-down');
                if (subitems) subitems.style.display = 'block';
            } else {
                icon.classList.remove('fa-caret-down');
                icon.classList.add('fa-caret-right');
                if (subitems) subitems.style.display = 'none';
            }
        }

        // Búsqueda en el menú
        document.getElementById('searchMenu').addEventListener('input', function (e) {
            const searchTerm = e.target.value.toLowerCase();
            const options = document.querySelectorAll('.menu-option, .submenu-item');

            options.forEach(option => {
                const text = option.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    option.style.display = '';
                    // Mostrar submenu padre si es submenu-item
                    if (option.classList.contains('submenu-item')) {
                        option.closest('.submenu-options').classList.add('show');
                    }
                } else {
                    if (!option.classList.contains('menu-option')) {
                        option.style.display = 'none';
                    }
                }
            });
        });
    </script>
</body>

</html>