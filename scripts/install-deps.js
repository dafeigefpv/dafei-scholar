#!/usr/bin/env node
/**
 * 安装依赖检查脚本
 */

import { execSync } from 'child_process';
import { existsSync } from 'fs';

console.log('🔧 检查依赖...');

// 检查 Bun
try {
  execSync('bun --version', { stdio: 'ignore' });
  console.log('✅ Bun 已安装');
} catch {
  console.error('❌ Bun 未安装，请安装：https://bun.sh/');
}

// 检查 Python
try {
  execSync('python3 --version', { stdio: 'ignore' });
  console.log('✅ Python3 已安装');
} catch {
  try {
    execSync('python --version', { stdio: 'ignore' });
    console.log('✅ Python 已安装');
  } catch {
    console.error('❌ Python 未安装，请安装：https://www.python.org/');
  }
}

// 检查 Python 包
try {
  execSync('python3 -c "import requests"', { stdio: 'ignore' });
  console.log('✅ Python requests 已安装');
} catch {
  console.log('⚠️  安装 Python requests 包...');
  try {
    execSync('pip3 install requests', { stdio: 'inherit' });
    console.log('✅ requests 安装完成');
  } catch {
    console.error('❌ 安装失败，请手动运行：pip install requests');
  }
}

// 检查 Bun 依赖
if (existsSync('package.json')) {
  console.log('📦 安装 Bun 依赖...');
  try {
    execSync('bun install', { stdio: 'inherit' });
    console.log('✅ Bun 依赖安装完成');
  } catch (error) {
    console.error('❌ Bun 依赖安装失败');
  }
}

console.log('\n✅ 依赖检查完成！');
