#!/bin/bash

# Quick commands for managing the Docker Compose setup

case "$1" in
    start)
        echo "Starting services..."
        docker-compose up -d
        ;;
    stop)
        echo "Stopping services..."
        docker-compose down
        ;;
    restart)
        echo "Restarting services..."
        docker-compose restart
        ;;
    logs)
        docker-compose logs -f
        ;;
    logs-server)
        docker-compose logs -f server
        ;;
    logs-client)
        docker-compose logs -f client
        ;;
    logs-db)
        docker-compose logs -f mongodb
        ;;
    build)
        echo "Building images..."
        docker-compose build --no-cache
        ;;
    shell-server)
        docker-compose exec server sh
        ;;
    shell-client)
        docker-compose exec client sh
        ;;
    shell-db)
        docker-compose exec mongodb mongosh -u admin -p mongodb123
        ;;
    status)
        docker-compose ps
        ;;
    *)
        echo "Usage: ./manage.sh [start|stop|restart|logs|logs-server|logs-client|logs-db|build|shell-server|shell-client|shell-db|status]"
        exit 1
        ;;
esac
