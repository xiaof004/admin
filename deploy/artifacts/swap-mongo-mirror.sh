#!/bin/bash
# 如果 deploy.sh 卡在 MongoDB 安装（网速慢），替换 MongoDB 源为清华镜像
set -e

# 检查 deploy.sh 是否在运行
if pgrep -af /tmp/deploy.sh >/dev/null; then
  echo "Deploy still running. Not interrupting. Will check apt processes."
fi

# 检查当前 install mongodb-org 是否正在跑，判断源是不是境外源慢
APT_PROC=$(ps -eo pid,cmd | grep -v grep | grep -E 'apt-get|dpkg' | head -n 3 || true)
echo "apt/dpkg processes: $APT_PROC"

# 如果还没写入 mongodb-org-7.0.list（说明还没到 MongoDB 步骤），提前替换清华源
LIST="/etc/apt/sources.list.d/mongodb-org-7.0.list"
if [ -f "$LIST" ] && ! grep -q tsinghua "$LIST"; then
  echo "Replacing MongoDB apt source with TUNA mirror..."
  sed -i 's|https://repo.mongodb.org/apt/ubuntu|https://mirrors.tuna.tsinghua.edu.cn/mongodb/apt/ubuntu|g' "$LIST"
  cat "$LIST"
  apt-get update -y > /tmp/mongo-swap-update.log 2>&1 || true
  echo "MongoDB source swapped."
fi

echo "DONE_SWAP"
