# SIL — Setup completo del proyecto
# Ejecutar desde la carpeta sil-web en PowerShell
# PS D:\...\Landing\sil-web> .\setup-sil.ps1

Write-Host "Instalando dependencias..." -ForegroundColor Cyan
npm install framer-motion resend
npm install -D prettier

Write-Host "Creando estructura de carpetas..." -ForegroundColor Cyan

# Componentes
New-Item -ItemType Directory -Force -Path "src\components\layout"
New-Item -ItemType Directory -Force -Path "src\components\sections"
New-Item -ItemType Directory -Force -Path "src\components\ui"

# Lib y tipos
New-Item -ItemType Directory -Force -Path "src\lib"
New-Item -ItemType Directory -Force -Path "src\types"

# Contenido blog
New-Item -ItemType Directory -Force -Path "src\content\blog"

# Rutas de la app
New-Item -ItemType Directory -Force -Path "src\app\servicios\control-de-stock"
New-Item -ItemType Directory -Force -Path "src\app\servicios\diseno-de-depositos"
New-Item -ItemType Directory -Force -Path "src\app\servicios\kpis-e-indicadores"
New-Item -ItemType Directory -Force -Path "src\app\servicios\procesos-operativos"
New-Item -ItemType Directory -Force -Path "src\app\servicios\planificacion-logistica"
New-Item -ItemType Directory -Force -Path "src\app\servicios\metodologia-5s"
New-Item -ItemType Directory -Force -Path "src\app\acerca-de"
New-Item -ItemType Directory -Force -Path "src\app\casos"
New-Item -ItemType Directory -Force -Path "src\app\blog"
New-Item -ItemType Directory -Force -Path "src\app\contacto"
New-Item -ItemType Directory -Force -Path "src\app\recursos"
New-Item -ItemType Directory -Force -Path "src\app\api\contact"
New-Item -ItemType Directory -Force -Path "src\app\api\lead-magnet"

Write-Host "Creando archivos base..." -ForegroundColor Cyan

# Archivos vacíos que Claude Code va a completar
New-Item -ItemType File -Force -Path "src\lib\motion.ts"
New-Item -ItemType File -Force -Path "src\lib\services-data.ts"
New-Item -ItemType File -Force -Path "src\lib\about-data.ts"

Write-Host ""
Write-Host "Listo! Ahora:" -ForegroundColor Green
Write-Host "1. Copia los archivos descargados a sus destinos (ver tabla en el chat)" -ForegroundColor Yellow
Write-Host "2. Ejecuta: npm run dev" -ForegroundColor Yellow
Write-Host "3. Si levanta OK, ejecuta: claude init" -ForegroundColor Yellow
