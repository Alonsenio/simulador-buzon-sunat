<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SUNAT | SIMULADOR - Iniciar Sesión</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/login.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        /* Logo con SIMULADOR */
        .logo-sunat {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .logo-sunat img {
            height: 40px;
        }
        
        .logo-separator {
            color: #ccc;
            font-size: 28px;
            font-weight: 300;
        }
        
        .simulador-badge {
            display: flex;
            flex-direction: column;
        }
        
        .simulador-badge .text-simulador {
            font-size: 18px;
            font-weight: 700;
            color: #1565c0;
        }
        
        .simulador-badge .text-subtitle {
            font-size: 10px;
            color: #666;
        }
        
        /* Nota de usuarios flotante */
        .nota-usuarios {
            position: fixed;
            left: 25px;
            top: 50%;
            transform: translateY(-50%);
            background: #fff;
            border: 2px solid #337ab7;
            border-radius: 8px;
            padding: 20px 22px;
            width: 320px;
            box-shadow: 4px 4px 15px rgba(0, 99, 174, 0.25);
            z-index: 100;
        }
        
        .nota-usuarios-title {
            font-weight: 700;
            color: #337ab7;
            margin-bottom: 15px;
            font-size: 17px;
            border-bottom: 2px solid #337ab7;
            padding-bottom: 10px;
        }
        
        .nota-usuarios table {
            width: 100%;
            border-collapse: collapse;
        }
        
        .nota-usuarios th {
            text-align: left;
            padding: 10px 10px;
            background: #337ab7;
            color: #fff;
            font-weight: 600;
            font-size: 14px;
        }
        
        .nota-usuarios td {
            padding: 10px 10px;
            border-bottom: 1px solid #e0e0e0;
            font-family: 'Consolas', 'Courier New', monospace;
            font-size: 14px;
            color: #333;
        }
        
        .nota-usuarios tr:hover td {
            background: #f5f9ff;
        }
        
        .nota-usuarios tr:hover .separador {
            background: #5a9bd4;
        }
        
        .nota-usuarios .separador {
            font-family: 'Open Sans', sans-serif !important;
            color: #fff;
            font-size: 12px;
            font-weight: 600;
            text-align: center;
            background: #5a9bd4;
            padding: 6px !important;
        }
        
        .nota-usuarios .hint {
            margin-top: 15px;
            font-size: 13px;
            color: #337ab7;
            text-align: center;
            font-weight: 600;
        }
        
        /* Footer académico */
        .footer-academico {
            background: #1565c0;
            color: #fff;
            padding: 12px 20px;
            text-align: center;
            font-size: 11px;
        }
        
        .footer-academico .disclaimer {
            margin-bottom: 5px;
        }
        
        .footer-academico .links a {
            color: #fff;
            text-decoration: none;
            margin: 0 10px;
        }
        
        .footer-academico .links a:hover {
            text-decoration: underline;
        }
        
        @media (max-width: 1000px) {
            .nota-usuarios {
                position: relative;
                left: auto;
                top: auto;
                transform: none;
                margin: 20px auto;
                width: 100%;
                max-width: 450px;
            }
            
            .main-content {
                flex-direction: column;
                align-items: center;
                padding-top: 20px;
            }
        }
    </style>
</head>
<body>

    <!-- Header con Logo -->
    <header class="header">
        <div class="logo-sunat">
            <img src="img/sunat.png" alt="Logo SUNAT" onerror="this.outerHTML='<span style=\'font-size:24px;font-weight:700;color:#d32f2f\'><i class=\'fas fa-landmark\'></i> SUNAT</span>'">
            <span class="logo-separator">|</span>
            <div class="simulador-badge">
                <span class="text-simulador">SIMULADOR</span>
                <span class="text-subtitle">Entorno de Pruebas</span>
            </div>
        </div>
    </header>

    <!-- Barra azul decorativa -->
    <div class="blue-bar"></div>

    <!-- Nota de usuarios flotante -->
    <div class="nota-usuarios">
        <div class="nota-usuarios-title">📋 Usuarios de Prueba</div>
        <table>
            <thead>
                <tr>
                    <th>RUC</th>
                    <th>Usuario</th>
                    <th>Clave</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td colspan="3" class="separador">Régimen MYPE</td>
                </tr>
                <tr>
                    <td>20601234567</td>
                    <td>MYPE01</td>
                    <td>mype2025</td>
                </tr>
                <tr>
                    <td>20609876543</td>
                    <td>MYPE02</td>
                    <td>tributario</td>
                </tr>
                <tr>
                    <td colspan="3" class="separador">Régimen Especial</td>
                </tr>
                <tr>
                    <td>20501122334</td>
                    <td>ESPE01</td>
                    <td>especial01</td>
                </tr>
                <tr>
                    <td>20507788990</td>
                    <td>ESPE02</td>
                    <td>rer2025</td>
                </tr>
                <tr>
                    <td colspan="3" class="separador">Régimen General</td>
                </tr>
                <tr>
                    <td>20100123456</td>
                    <td>GENE01</td>
                    <td>general01</td>
                </tr>
                <tr>
                    <td colspan="3" class="separador">Nuevo RUS</td>
                </tr>
                <tr>
                    <td>10123456789</td>
                    <td>rus</td>
                    <td>rus123</td>
                </tr>
            </tbody>
        </table>
        <div class="hint">📝 Copie y pegue las credenciales</div>
    </div>

    <!-- Contenido Principal -->
    <main class="main-content">
        <div class="login-card">
            <div class="login-header">
                SUNAT Operaciones en Línea
            </div>
            <div class="login-body">
                <!-- Tabs -->
                <div class="login-tabs">
                    <button class="login-tab active" data-tab="ruc" onclick="cambiarLoginTab('ruc')">RUC</button>
                    <button class="login-tab" data-tab="dni" onclick="cambiarLoginTab('dni')">DNI</button>
                </div>

                <!-- Mensaje de Error -->
                <div class="error-message" id="errorMessage"></div>

                <!-- Formulario RUC -->
                <form class="ruc-form" id="rucForm" onsubmit="iniciarSesion(event, 'ruc')">
                    <div class="form-group">
                        <input type="text" class="form-control" id="ruc" placeholder="RUC" maxlength="11" autocomplete="off">
                    </div>
                    <div class="form-group">
                        <input type="text" class="form-control" id="usuario" placeholder="Usuario" autocomplete="off">
                    </div>
                    <div class="form-group">
                        <input type="password" class="form-control" id="clave" placeholder="Contraseña" autocomplete="off">
                    </div>

                    <div class="remember-row">
                        <span class="remember-text">Recuérdame, para entrar más fácil</span>
                        <label class="toggle-switch">
                            <input type="checkbox" id="recordarme">
                            <span class="toggle-slider"></span>
                        </label>
                    </div>

                    <div class="forgot-link">
                        <a href="#">¿Te olvidaste tu usuario o clave?</a>
                    </div>

                    <button type="submit" class="btn-login" id="btnLogin">Iniciar sesión</button>
                </form>

                <!-- Formulario DNI -->
                <form class="dni-form" id="dniForm" onsubmit="iniciarSesion(event, 'dni')">
                    <div class="form-group">
                        <input type="text" class="form-control" id="dni" placeholder="DNI" maxlength="8" autocomplete="off">
                    </div>
                    <div class="form-group">
                        <input type="password" class="form-control" id="claveDni" placeholder="Contraseña" autocomplete="off">
                    </div>

                    <div class="remember-row">
                        <span class="remember-text">Recuérdame, para entrar más fácil</span>
                        <label class="toggle-switch">
                            <input type="checkbox" id="recordarmeDni">
                            <span class="toggle-slider"></span>
                        </label>
                    </div>

                    <div class="forgot-link">
                        <a href="#">¿Te olvidaste tu usuario o clave?</a>
                    </div>

                    <button type="submit" class="btn-login" id="btnLoginDni">Iniciar sesión</button>
                </form>

            </div>
        </div>
    </main>

    <!-- Footer Académico -->
   <footer style="background: #0e2b6d; color: #fff; padding: 15px 30px; text-align: center; font-size: 12px;">
        <p style="margin-bottom: 8px; font-weight: 600;">Simulador SUNAT - Uso Académico Exclusivo. El alumno es responsable por el uso de la plataforma.</p>
        <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
          <a href="terminos.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Términos y Condiciones</a>
          <a href="privacidad.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Política de Privacidad</a>
        </div>
      </footer>
    <script>
        const USUARIOS_FICTICIOS = [
            { ruc: '20601234567', usuario: 'MYPE01', clave: 'mype2025', razonSocial: 'EMPRESA DEMO MYPE S.A.C.', regimen: 'MYPE TRIBUTARIO', codigoTributo: '3121', porcentajeRenta: 1.0 },
            { ruc: '20609876543', usuario: 'MYPE02', clave: 'tributario', razonSocial: 'COMERCIAL EJEMPLO MYPE E.I.R.L.', regimen: 'MYPE TRIBUTARIO', codigoTributo: '3121', porcentajeRenta: 1.0 },
            { ruc: '10456789012', usuario: 'PMYPE1', clave: 'persona10', razonSocial: 'GARCIA RODRIGUEZ JUAN CARLOS', regimen: 'MYPE TRIBUTARIO', codigoTributo: '3121', porcentajeRenta: 1.0 },
            { ruc: '20501122334', usuario: 'ESPE01', clave: 'especial01', razonSocial: 'SERVICIOS ESPECIAL S.R.L.', regimen: 'REGIMEN ESPECIAL', codigoTributo: '3111', porcentajeRenta: 1.5 },
            { ruc: '20507788990', usuario: 'ESPE02', clave: 'rer2025', razonSocial: 'DISTRIBUIDORA RER S.A.C.', regimen: 'REGIMEN ESPECIAL', codigoTributo: '3111', porcentajeRenta: 1.5 },
            { ruc: '10321654987', usuario: 'PESPE1', clave: 'persona15', razonSocial: 'MARTINEZ LOPEZ MARIA ELENA', regimen: 'REGIMEN ESPECIAL', codigoTributo: '3111', porcentajeRenta: 1.5 },
            { ruc: '20100123456', usuario: 'GENE01', clave: 'general01', razonSocial: 'CORPORACION GENERAL S.A.', regimen: 'REGIMEN GENERAL', codigoTributo: '3031', porcentajeRenta: 1.5 },
            { ruc: '20100654321', usuario: 'GENE02', clave: 'general02', razonSocial: 'INDUSTRIAS PERU S.A.C.', regimen: 'REGIMEN GENERAL', codigoTributo: '3031', porcentajeRenta: 1.5 },
            { ruc: '10123456789', usuario: 'rus', clave: 'rus123', razonSocial: 'NUEVO RUS DEMO', regimen: 'NUEVO RUS', codigoTributo: '4131', porcentajeRenta: 0, redirectTo: 'rus' }
        ];

        function validarUsuarioFicticio(ruc, usuario, clave) {
            return USUARIOS_FICTICIOS.find(u => u.ruc === ruc && u.usuario.toUpperCase() === usuario.toUpperCase() && u.clave === clave) || null;
        }

        function cambiarLoginTab(tab) {
            document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
            document.querySelector(`.login-tab[data-tab="${tab}"]`).classList.add('active');
            if (tab === 'ruc') {
                document.getElementById('rucForm').classList.remove('hidden');
                document.getElementById('dniForm').classList.remove('active');
            } else {
                document.getElementById('rucForm').classList.add('hidden');
                document.getElementById('dniForm').classList.add('active');
            }
            document.getElementById('errorMessage').classList.remove('show');
        }

        function mostrarError(mensaje) {
            const errorEl = document.getElementById('errorMessage');
            errorEl.textContent = mensaje;
            errorEl.classList.add('show');
        }

        function ocultarError() {
            document.getElementById('errorMessage').classList.remove('show');
        }

        async function iniciarSesion(event, tipo) {
            event.preventDefault();
            ocultarError();
            let ruc, usuario, clave, btn;
            if (tipo === 'ruc') {
                ruc = document.getElementById('ruc').value.trim();
                usuario = document.getElementById('usuario').value.trim();
                clave = document.getElementById('clave').value;
                btn = document.getElementById('btnLogin');
                if (!ruc) { mostrarError('Ingrese su número de RUC'); return; }
                if (ruc.length !== 11) { mostrarError('El RUC debe tener 11 dígitos'); return; }
                if (!usuario) { mostrarError('Ingrese su usuario SOL'); return; }
                if (!clave) { mostrarError('Ingrese su contraseña'); return; }
            } else {
                const dni = document.getElementById('dni').value.trim();
                clave = document.getElementById('claveDni').value;
                btn = document.getElementById('btnLoginDni');
                if (!dni) { mostrarError('Ingrese su número de DNI'); return; }
                if (dni.length !== 8) { mostrarError('El DNI debe tener 8 dígitos'); return; }
                if (!clave) { mostrarError('Ingrese su contraseña'); return; }
                ruc = '10' + dni + '0';
                usuario = dni;
            }
            const originalText = btn.textContent;
            btn.classList.add('loading');
            btn.textContent = 'Iniciando sesión...';
            await new Promise(resolve => setTimeout(resolve, 1000));
            const usuarioValido = validarUsuarioFicticio(ruc, usuario, clave);
            if (!usuarioValido) {
                btn.classList.remove('loading');
                btn.textContent = originalText;
                mostrarError('Credenciales inválidas. Use los usuarios de prueba.');
                return;
            }
            const datosUsuario = {
                ruc: usuarioValido.ruc,
                usuario: usuarioValido.usuario.toUpperCase(),
                razonSocial: usuarioValido.razonSocial,
                regimen: usuarioValido.regimen,
                codigoTributo: usuarioValido.codigoTributo,
                porcentajeRenta: usuarioValido.porcentajeRenta,
                estado: 'ACTIVO',
                condicionDomicilio: 'HABIDO',
                direccion: 'AV. SIMULADOR 123, LIMA',
                fechaLogin: new Date().toLocaleString('es-PE')
            };
            sessionStorage.setItem('sunat_usuario', JSON.stringify(datosUsuario));
            
            // Si el usuario tiene redirección específica (como RUS), ir directamente allí
            if (usuarioValido.redirectTo) {
                window.location.href = usuarioValido.redirectTo + '.php';
                return;
            }
            
            // Obtener parámetro redirect de la URL
            const urlParams = new URLSearchParams(window.location.search);
            const redirectTo = urlParams.get('redirect');
            
            // Redirigir según el parámetro o a index.php por defecto
            if (redirectTo === 'menu-sol') {
                window.location.href = 'menu-sol.php';
            } else if (redirectTo === 'sire') {
                window.location.href = 'sire.php';
            } else if (redirectTo) {
                window.location.href = redirectTo + '.php';
            } else {
                window.location.href = 'index.php';
            }
        }

        document.getElementById('ruc').addEventListener('input', function(e) { this.value = this.value.replace(/[^0-9]/g, ''); });
        document.getElementById('dni').addEventListener('input', function(e) { this.value = this.value.replace(/[^0-9]/g, ''); });

        document.addEventListener('DOMContentLoaded', function() {
            const usuario = sessionStorage.getItem('sunat_usuario');
            if (usuario) {
                // Si ya está logueado, redirigir según el parámetro o a index.php
                const urlParams = new URLSearchParams(window.location.search);
                const redirectTo = urlParams.get('redirect');
                
                if (redirectTo === 'menu-sol') {
                    window.location.href = 'menu-sol.php';
                } else if (redirectTo === 'sire') {
                    window.location.href = 'sire.php';
                } else if (redirectTo) {
                    window.location.href = redirectTo + '.php';
                } else {
                    window.location.href = 'index.php';
                }
            }
        });
    </script>
</body>
</html>