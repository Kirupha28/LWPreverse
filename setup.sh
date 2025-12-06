#!/bin/bash
set -e

echo "=== Updating System ==="
sudo apt update -y
sudo apt upgrade -y

echo "=== Installing Docker ==="
sudo apt install docker.io -y
sudo systemctl enable docker
sudo systemctl start docker
sudo usermod -aG docker ubuntu

echo "=== Installing Docker Compose ==="
sudo apt install docker-compose -y

echo "=== Cloning Project ==="
git clone https://github.com/Kirupha28/LWPreverse.git
cd LWPreverse

echo "=== Deploying containers ==="
sudo docker-compose up -d

echo "🎉 Deployment Completed Successfully!"

