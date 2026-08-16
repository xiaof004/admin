#!/bin/bash
set -e

echo "[prepare] 目录准备..."
mkdir -p /opt/portfolio/server /var/www/portfolio

echo "[prepare] 解压后端 server.tar.gz..."
rm -rf /opt/portfolio/server/src /opt/portfolio/server/package.json /opt/portfolio/server/package-lock.json /opt/portfolio/server/.env.example /opt/portfolio/server/Dockerfile /opt/portfolio/server/render.yaml
tar -xzf /tmp/server.tar.gz -C /opt/portfolio/server
mkdir -p /opt/portfolio/server/uploads /opt/portfolio/server/logs

echo "[prepare] 解压前端 dist.tar.gz..."
rm -rf /var/www/portfolio/dist
tar -xzf /tmp/dist.tar.gz -C /var/www/portfolio
if [ -d /var/www/portfolio/dist/dist ] && [ ! -f /var/www/portfolio/dist/index.html ]; then
  echo "[prepare] 修正 dist/dist 双层目录..."
  mv /var/www/portfolio/dist/dist /var/www/portfolio/dist_tmp
  rm -rf /var/www/portfolio/dist
  mv /var/www/portfolio/dist_tmp /var/www/portfolio/dist
fi

ls /var/www/portfolio/dist/index.html >/dev/null && echo "[prepare] FRONTEND_OK" || echo "[prepare] FRONTEND_MISSING"

echo "[prepare] PREPARE_DONE"
