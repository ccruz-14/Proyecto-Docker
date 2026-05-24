const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <title>Credencial Digital UdeC</title>
        <style>
            body {
                background-color: #d1d1d1;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                margin: 0;
                font-family: Arial, sans-serif;
            }
            .credencial {
                background-color: #587e2f !important; /* Verde oficial UdeC */
                width: 320px;
                height: 380px; /* Reducido al quitar la foto */
                border-radius: 12px;
                box-shadow: 0 8px 25px rgba(0,0,0,0.4);
                display: flex;
                flex-direction: column;
                align-items: center;
                overflow: hidden;
                border: 2px solid #466425;
            }
            .header {
                text-align: center;
                background-color: #587e2f;
                padding-top: 25px;
                padding-bottom: 20px;
                width: 100%;
            }
            .u-colima {
                font-size: 18px;
                font-weight: bold;
                letter-spacing: 0.5px;
                margin: 0;
                color: #FFFFFF !important; /* Asegura texto blanco visible */
                text-transform: uppercase;
                text-shadow: 1px 1px 2px rgba(0,0,0,0.4);
            }
            .facultad {
                font-size: 12px;
                margin: 6px 0 0 0;
                color: #E2E8F0 !important;
                font-weight: normal;
            }
            .datos-container {
                background-color: #FFFFFF !important; /* Fondo de datos blanco */
                width: 100%;
                flex-grow: 1;
                padding-top: 25px;
                display: flex;
                flex-direction: column;
                align-items: center;
            }
            .nombre {
                font-size: 15px;
                font-weight: bold;
                text-transform: uppercase;
                margin: 0 15px 5px 15px;
                color: #111111;
                text-align: center;
            }
            .info-box {
                margin-top: 10px;
                width: 85%;
                text-align: left; /* Requisito: No centrado */
                font-size: 12px;
                color: #333333;
            }
            .info-item {
                margin-bottom: 12px;
                border-bottom: 1px dashed #cccccc;
                padding-bottom: 5px;
            }
            .label {
                font-weight: bold;
                color: #587e2f;
                display: block;
                font-size: 9px;
                text-transform: uppercase;
                margin-bottom: 2px;
            }
        </style>
    </head>
    <body>
        <div class="credencial">
            <div class="header">
                <h1 class="u-colima">Universidad de Colima</h1>
                <h2 class="facultad">Facultad de Telemática</h2>
            </div>
            
            <div class="datos-container">
                <div class="nombre">Christy Mariana Cruz Quiroz</div>
                
                <div class="info-box">
                    <div class="info-item">
                        <span class="label">Carrera</span>
                        Ingeniería en Tecnologías de Internet
                    </div>
                    <div class="info-item">
                        <span class="label">Materia</span>
                        Programación Distribuida de Servicios de Internet
                    </div>
                    <div class="info-item">
                        <span class="label">Grado y Grupo</span>
                        4°B
                    </div>
                </div>
            </div>
        </div>
    </body>
    </html>
    `);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});



//docker build -t mi-app-node .
//docker run -d -p 3000:3000 mi-app-node
