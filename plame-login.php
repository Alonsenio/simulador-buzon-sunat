<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PDT PLAME V.4.5 Release (0)</title>
    <link href="https://fonts.googleapis.com/css2?family=Arial:wght@400;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/plame-login.css?v=<?php echo time(); ?>">
</head>
<body>
    <div class="plame-container">
        <!-- Barra de título de la ventana (igual que dashboard) -->
        <div class="window-titlebar">
            <span>PDT PLAME V.4.5 Release (0)</span>
            <div class="window-controls">
                <button class="btn-minimize">─</button>
                <button class="btn-maximize">□</button>
                <button class="btn-close" onclick="window.location.href='index.php'">✕</button>
            </div>
        </div>

        <!-- Área principal con fondo -->
        <div class="plame-main">
            <!-- Imagen de fondo -->
            <img src="img/fondoplame.png" alt="Fondo PLAME" class="plame-fondo">
            
            <!-- Títulos -->
            <div class="plame-titulos">
                <h2 class="titulo-pdt">PDT</h2>
                <h1 class="titulo-planilla">Planilla Electrónica</h1>
                <h1 class="titulo-plame">PLAME</h1>
            </div>

            <!-- Caja de Login -->
            <div class="login-box">
                <div class="login-icon">
                    <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
                        <rect x="5" y="5" width="40" height="40" rx="3" fill="#e8f4fc" stroke="#6699cc" stroke-width="2"/>
                        <line x1="12" y1="15" x2="38" y2="15" stroke="#6699cc" stroke-width="2"/>
                        <line x1="12" y1="22" x2="32" y2="22" stroke="#6699cc" stroke-width="2"/>
                        <line x1="12" y1="29" x2="35" y2="29" stroke="#6699cc" stroke-width="2"/>
                        <line x1="12" y1="36" x2="28" y2="36" stroke="#6699cc" stroke-width="2"/>
                        <circle cx="38" cy="38" r="8" fill="#fff" stroke="#cc6633" stroke-width="2"/>
                        <path d="M35 38 L37 40 L41 36" stroke="#cc6633" stroke-width="2" fill="none"/>
                    </svg>
                </div>
                <div class="login-form">
                    <div class="registrese-group">
                        <span class="registrese-label">Registrese:</span>
                        <div class="radio-options">
                            <label class="radio-label">
                                <input type="radio" name="tipoRegistro" value="conClave" checked>
                                <span>Con Clave Sol</span>
                            </label>
                            <label class="radio-label">
                                <input type="radio" name="tipoRegistro" value="sinClave">
                                <span>Sin Clave Sol</span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="campo-group">
                        <label class="campo-label">RUC</label>
                        <input type="text" id="ruc" class="campo-input" maxlength="11">
                    </div>
                    
                    <div class="campo-group">
                        <label class="campo-label">USUARIO:</label>
                        <input type="text" id="usuario" class="campo-input">
                    </div>
                    
                    <div class="campo-group">
                        <label class="campo-label">CLAVE</label>
                        <input type="password" id="clave" class="campo-input">
                    </div>
                    
                    <button class="btn-acceder" onclick="accederPlame()">Acceder</button>
                </div>
            </div>

            <!-- Sección Importante -->
            <div class="importante-box">
                <h3 class="importante-titulo">IMPORTANTE</h3>
                <ul class="importante-lista">
                    <li><a href="#">- ¿A quién está dirigido?</a></li>
                    <li><a href="#">- Forma y lugares de presentación de la declaración.</a></li>
                    <li>- Mayor información: Ingrese a SUNAT Virtual, módulo Orientación Tributaria / Planilla Electrónica / PDT PLAME.</li>
                </ul>
            </div>
        </div>

        <!-- Footer -->
        <div class="plame-footer">
            <div class="footer-left">
                <p class="footer-titulo">CENTRAL DE CONSULTAS</p>
                <p class="footer-telefono">0-801-12-100 Desde teléfonos fijos (Al costo de llamada local) o (01)315-0730 Desde celulares</p>
            </div>
            <div class="footer-right">
                <img src="img/sunat.png" alt="SUNAT" class="footer-logo">
            </div>
        </div>

        <!-- Barra de estado -->
        <div class="plame-status">
            <span class="status-icon">✓</span>
            <span>Con conexión a Internet</span>
           
        </div>
    </div>

    <script src="js/plame-login.js?v=<?php echo time(); ?>"></script>

</body>
</html>

