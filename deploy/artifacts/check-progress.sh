#!/bin/bash
echo "=== APT/DPKG/deploy 进程 ==="
ps -eo pid,etime,args --cols 200 | grep -v grep | grep -E "apt|dpkg|deploy\.sh" | head -n 10

echo ""
echo "=== deploy.log 行数 ==="
wc -l /tmp/deploy.log

echo ""
echo "=== deploy.log 最新 80 行 ==="
tail -n 80 /tmp/deploy.log

echo ""
echo "=== Node.js / MongoDB / PM2 版本 ==="
node -v 2>&1 || true
mongod --version 2>&1 | head -n 1 || true
pm2 -v 2>&1 || true
nginx -v 2>&1 || true

echo ""
echo "=== deploy.sh 是否存活 ==="
pgrep -af deploy.sh >/dev/null && echo STILL_RUNNING || echo DONE_OR_FAILED
