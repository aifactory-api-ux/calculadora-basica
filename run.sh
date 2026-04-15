#!/bin/bash

set -e

# Colores para mensajes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}=== Calculadora Básica Web - Inicio ===${NC}"

# Verificar que Docker esta instalado
if ! command -v docker &> /dev/null; then
    echo -e "${RED}Error: Docker no esta instalado. Por favor, instala Docker primero.${NC}"
    exit 1
fi

if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo -e "${RED}Error: Docker Compose no esta instalado. Por favor, instala Docker Compose primeiro.${NC}"
    exit 1
fi

# Verificar si docker compose es un subcomando o binario independiente
if docker compose version &> /dev/null; then
    COMPOSE_CMD="docker compose"
elif command -v docker-compose &> /dev/null; then
    COMPOSE_CMD="docker-compose"
else
    COMPOSE_CMD="docker-compose"
fi

# Verificar si el archivo .env existe, si no, crearlo desde .env.example
if [ ! -f .env ]; then
    if [ -f .env.example ]; then
        cp .env.example .env
        echo -e "${GREEN}✓ .env creado desde .env.example${NC}"
    else
        echo -e "${YELLOW}⚠ .env.example no encontrado, creando .env basico${NC}"
        echo "PUBLIC_URL=/" > .env
        echo "NODE_ENV=production" >> .env
        echo -e "${GREEN}✓ .env creado${NC}"
    fi
fi

# Verificar que la estructura de archivos existe
if [ ! -d "src" ]; then
    echo -e "${RED}Error: Directorio 'src' no encontrado.${NC}"
    exit 1
fi

if [ ! -f "src/index.html" ]; then
    echo -e "${RED}Error:Archivo 'src/index.html' no encontrado.${NC}"
    exit 1
fi

# Detener contenedores existentes
echo -e "${YELLOW}Verificando contenedores existentes...${NC}"
$COMPOSE_CMD down 2>/dev/null || true

# Construir e iniciar contenedores
echo -e "${YELLOW}Iniciando contenedor web...${NC}"
$COMPOSE_CMD up -d --build

# Esperar a que el contenedor este saludable
MAX_ATTEMPTS=30
ATTEMPT=0
while [ $ATTEMPT -lt $MAX_ATTEMPTS ]; do
    if $COMPOSE_CMD ps web | grep -q "Up"; then
        break
    fi
    ATTEMPT=$((ATTEMPT + 1))
    sleep 1
done

# Verificar que el servicio esta corriendo
if $COMPOSE_CMD ps | grep -q "Up"; then
    echo -e "${GREEN}✓ Contenedor iniciado correctamente${NC}"
else
    echo -e "${RED}Error: El contenedor no inicio correctamente${NC}"
    $COMPOSE_CMD logs
    exit 1
fi

# Obtener la URL de acceso
PORT=8080
echo -e ""
echo -e "${GREEN}=== Aplicacion Lista ===${NC}"
echo -e "Accede a la calculadora en: ${GREEN}http://localhost:${PORT}${NC}"
echo -e ""
echo -e "Comandos utiles:${NC}"
echo -e "  Detener: ${YELLOW}$COMPOSE_CMD down${NC}"
echo -e "  Ver logs: ${YELLOW}$COMPOSE_CMD logs -f${NC}"
echo -e "  Reiniciar: ${YELLOW}$COMPOSE_CMD restart${NC}"
echo -e ""
echo -e "Presiona Ctrl+C para detener la aplicacion"

# Mantener el script corriendo y capturar senales
trap "$COMPOSE_CMD down 2>/dev/null; exit 0" SIGINT SIGTERM

# Esperar indefinidamente (el usuario puede presionar Ctrl+C)
wait
