#!/usr/bin/env pwsh

# Dafei Scholar GitHub 发布脚本

Write-Host "🚀 开始发布 Dafei Scholar 到 GitHub..." -ForegroundColor Green

$repoDir = "D:\openclaw\openclaw-main\skills\multi-scholar-search"
Set-Location $repoDir

# Step 1: 检查 gh 是否安装
Write-Host "`n📋 Step 1: 检查 GitHub CLI..." -ForegroundColor Yellow
try {
    $ghVersion = gh --version
    Write-Host "✅ GitHub CLI 已安装" -ForegroundColor Green
} catch {
    Write-Host "❌ GitHub CLI 未安装，请先安装：https://cli.github.com/" -ForegroundColor Red
    exit 1
}

# Step 2: 检查认证状态
Write-Host "`n🔐 Step 2: 检查 GitHub 认证..." -ForegroundColor Yellow
$authStatus = gh auth status 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ 未登录 GitHub，请先运行：gh auth login" -ForegroundColor Red
    Write-Host "或者设置环境变量：`$env:GH_TOKEN=`"your_token`"" -ForegroundColor Yellow
    exit 1
}
Write-Host "✅ GitHub 认证通过" -ForegroundColor Green

# Step 3: 初始化 Git 仓库（如果还没有）
Write-Host "`n📦 Step 3: 初始化 Git 仓库..." -ForegroundColor Yellow
if (-not (Test-Path ".git")) {
    git init
    Write-Host "✅ Git 仓库已初始化" -ForegroundColor Green
} else {
    Write-Host "✅ Git 仓库已存在" -ForegroundColor Green
}

# Step 4: 配置 Git 用户信息
Write-Host "`n👤 Step 4: 配置 Git 用户信息..." -ForegroundColor Yellow
git config user.name "大飞"
git config user.email "dafeigefpv@163.com"
Write-Host "⚠️  请修改 git config user.email 为你的邮箱" -ForegroundColor Yellow

# Step 5: 添加所有文件
Write-Host "`n📝 Step 5: 添加文件到暂存区..." -ForegroundColor Yellow
git add .
Write-Host "✅ 文件已添加" -ForegroundColor Green

# Step 6: 提交
Write-Host "`n💾 Step 6: 提交更改..." -ForegroundColor Yellow
git commit -m "Initial commit: multi-scholar-search skill v1.1.0"
Write-Host "✅ 提交完成" -ForegroundColor Green

# Step 7: 创建 GitHub 仓库
Write-Host "`n🆕 Step 7: 创建 GitHub 仓库..." -ForegroundColor Yellow
$repoExists = gh repo view dafeigefpv/dafei-scholar 2>&1
if ($LASTEXITCODE -ne 0) {
    gh repo create dafeigefpv/dafei-scholar --public --source=. --remote=origin --push
    Write-Host "✅ 仓库已创建并推送" -ForegroundColor Green
} else {
    Write-Host "⚠️  仓库已存在，跳过创建" -ForegroundColor Yellow
    git branch -M main
    git push -u origin main --force
    Write-Host "✅ 代码已推送到现有仓库" -ForegroundColor Green
}

# Step 8: 创建 Git 标签
Write-Host "`n🏷️  Step 8: 创建版本标签..." -ForegroundColor Yellow
git tag -a v1.1.0 -m "Release version 1.1.0 - multi-scholar-search"
git push origin v1.1.0
Write-Host "✅ 标签已创建并推送" -ForegroundColor Green

# Step 9: 创建 GitHub Release
Write-Host "`n📢 Step 9: 创建 GitHub Release..." -ForegroundColor Yellow
gh release create v1.1.0 --title "v1.1.0 - Multi-Scholar-Search" --notes "
## 功能特性

- 🔍 整合 6 大搜索源（百度学术、Semantic Scholar、arXiv、OpenAlex、Crossref、Google Scholar）
- 🌐 自动语言识别与搜索源选择
- 📊 结果合并去重与按被引排序
- 📥 PDF 下载链接获取
- 📤 导出 CSV/BibTeX 格式
- 🌐 摘要翻译功能
- 📖 文献综述生成辅助
- 📈 引用关系分析

## 使用说明

1. 安装依赖：\`bun install\`
2. 配置环境变量：复制 \`.env.example\` 为 \`.env\` 并填入 BAIDU_API_KEY
3. 开始搜索：\`搜索深度学习的论文\`

## 注意事项

- 百度学术搜索需要 API Key
- Google Scholar 搜索需要 Chrome 浏览器
- 部分功能需要 Python 环境
"
Write-Host "✅ Release 已创建" -ForegroundColor Green

Write-Host "`n🎉 发布完成！" -ForegroundColor Green
Write-Host "📦 仓库地址：https://github.com/lhwd521/dafei-scholar" -ForegroundColor Cyan
Write-Host "🏷️  Release 地址：https://github.com/lhwd521/dafei-scholar/releases/tag/v1.1.0" -ForegroundColor Cyan
