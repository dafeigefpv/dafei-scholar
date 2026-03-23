# 📦 发布到 GitHub 指南

## 前提条件

1. **安装 GitHub CLI**
   - 下载地址：https://cli.github.com/
   - 或使用 winget：`winget install GitHub.cli`

2. **登录 GitHub**
   ```powershell
   gh auth login
   ```
   按照提示完成认证（推荐使用浏览器认证）

3. **配置 Git 用户信息**
   ```powershell
   git config --global user.name "大飞"
   git config --global user.email "your-email@example.com"
   ```

## 自动发布（推荐）

运行发布脚本：

```powershell
cd D:\openclaw\openclaw-main\skills\multi-scholar-search
.\publish-to-github.ps1
```

脚本会自动完成：
- ✅ 初始化 Git 仓库
- ✅ 添加所有文件
- ✅ 提交代码
- ✅ 创建 GitHub 仓库
- ✅ 推送代码
- ✅ 创建版本标签
- ✅ 创建 GitHub Release

## 手动发布

如果自动脚本失败，可以手动执行：

### 1. 初始化 Git 仓库

```powershell
cd D:\openclaw\openclaw-main\skills\multi-scholar-search
git init
git add .
git commit -m "Initial commit: multi-scholar-search skill v1.1.0"
```

### 2. 创建 GitHub 仓库

访问 https://github.com/new
- 仓库名：`dafei-scholar`
- 可见性：Public
- 不要初始化 README

### 3. 关联远程仓库并推送

```powershell
git branch -M main
git remote add origin https://github.com/lhwd521/dafei-scholar.git
git push -u origin main
```

### 4. 创建版本标签

```powershell
git tag -a v1.1.0 -m "Release version 1.1.0"
git push origin v1.1.0
```

### 5. 创建 GitHub Release

访问 https://github.com/lhwd521/dafei-scholar/releases/new
- 选择标签：v1.1.0
- 填写发布说明
- 点击发布

## 发布后检查

1. **检查仓库页面**
   - 访问：https://github.com/lhwd521/dafei-scholar
   - 确认所有文件已上传

2. **检查 Release**
   - 访问：https://github.com/lhwd521/dafei-scholar/releases
   - 确认 v1.1.0 已发布

3. **测试安装**
   ```powershell
   # 在其他机器上测试
   git clone https://github.com/lhwd521/dafei-scholar.git
   cd dafei-scholar
   bun install
   ```

## 常见问题

### Q: gh auth login 失败
**A:** 检查网络连接，或使用 token 方式：
```powershell
$env:GH_TOKEN="your_personal_access_token"
```

### Q: 推送失败（权限错误）
**A:** 确认 GitHub token 有 repo 权限

### Q: 文件大小超限
**A:** 检查是否误传了 node_modules 或大文件

### Q: 编码问题（中文乱码）
**A:** 确保所有文件使用 UTF-8 编码

## 后续更新

修改代码后推送更新：

```powershell
git add .
git commit -m "Update: 描述你的更改"
git push origin main
```

创建新版本：

```powershell
git tag -a v1.2.0 -m "Release version 1.2.0"
git push origin v1.2.0
gh release create v1.2.0 --title "v1.2.0" --generate-notes
```

---

📚 详细文档：https://docs.github.com/
