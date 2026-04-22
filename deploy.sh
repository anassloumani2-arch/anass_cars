#!/bin/bash

# Car Rental Website - Docker Compose Deployment Script for Ubuntu Server
# This script will set up and run the entire application stack

set -e

echo "================================"
echo "DriveEasy - Docker Deployment"
echo "================================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Installing Docker..."
    sudo apt-get update
    sudo apt-get install -y docker.io
    sudo systemctl start docker
    sudo systemctl enable docker
    sudo usermod -aG docker $USER
    echo "✅ Docker installed successfully"
else
    echo "✅ Docker is already installed"
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Installing..."
    sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    sudo chmod +x /usr/local/bin/docker-compose
    echo "✅ Docker Compose installed successfully"
else
    echo "✅ Docker Compose is already installed"
fi

echo ""
echo "🔧 Configuring environment..."

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file..."
    cat > .env << EOL
# MongoDB Configuration
MONGODB_URI=mongodb://admin:mongodb123@mongodb:27017/car-rental?authSource=admin
MONGO_INITDB_ROOT_USERNAME=admin
MONGO_INITDB_ROOT_PASSWORD=mongodb123

# Backend Configuration
PORT=5000
NODE_ENV=production
JWT_SECRET=$(openssl rand -base64 32)
STRIPE_SECRET_KEY=sk_test_your_stripe_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587

# Frontend Configuration
REACT_APP_API_URL=http://localhost:5000/api
EOL
    echo "✅ .env file created"
    echo "⚠️  Please update the .env file with your actual credentials"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "🐳 Building and starting Docker containers..."
docker-compose down 2>/dev/null || true
docker-compose build --no-cache
docker-compose up -d

echo ""
echo "⏳ Waiting for services to be healthy..."
sleep 10

# Check if services are running
if docker-compose ps | grep -q "Up"; then
    echo "✅ All services are running!"
    echo ""
    echo "================================"
    echo "Application URLs:"
    echo "================================"
    echo "🌐 Frontend: http://localhost"
    echo "📱 API: http://localhost:5000/api"
    echo "🗄️  MongoDB: localhost:27017"
    echo ""
    echo "Admin credentials (MongoDB):"
    echo "Username: admin"
    echo "Password: mongodb123"
    echo ""
    echo "View logs: docker-compose logs -f"
    echo "Stop services: docker-compose down"
    echo "================================"
else
    echo "❌ Services failed to start. Checking logs..."
    docker-compose logs
    exit 1
fi
