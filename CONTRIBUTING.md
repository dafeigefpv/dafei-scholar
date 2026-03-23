# 贡献指南

感谢你对 Dafei Scholar 项目的关注！欢迎提交 Issue 和 Pull Request。

## 🐛 提交 Bug 报告

在提交 Bug 报告之前，请检查：

1. 是否已经存在相同的 Issue
2. 是否使用了最新版本的代码
3. 是否已经配置好所有必需的环境变量

### Bug 报告模板

```markdown
**问题描述**
简要描述问题

**复现步骤**
1. 执行 '...'
2. 点击 '...'
3. 看到错误 '...'

**期望行为**
应该发生什么

**截图**
如有必要，添加截图

**环境信息**
- OS: [e.g. Windows 11, macOS 14]
- Node.js 版本：[e.g. v18.17.0]
- Python 版本（如适用）：[e.g. 3.10.0]
- 技能版本：[e.g. v1.1.0]
```

## 💡 功能建议

欢迎提出新功能建议！请说明：

1. 功能的使用场景
2. 期望的行为
3. 是否有类似的解决方案

## 🔀 提交代码

### 开发流程

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

### 代码规范

- TypeScript 代码遵循 ESLint 规范
- Python 代码遵循 PEP 8
- 提交信息使用英文或中文，简洁明了
- 为新功能添加测试

### 测试

在提交 PR 之前，请确保：

```bash
# 安装依赖
bun install

# 运行测试
bun run test

# 检查代码格式
bun run lint
```

## 📝 添加新技能

如果你想添加新的学术搜索技能：

1. 在 `skills/` 目录下创建新文件夹
2. 复制 `multi-scholar-search` 的结构作为参考
3. 更新根目录的 `README.md`
4. 确保有完整的文档和测试

### 技能结构

```
skills/your-skill-name/
├── SKILL.md          # 技能描述（必需）
├── README.md         # 详细文档
├── package.json      # 依赖配置
├── scripts/          # 脚本文件
├── references/       # 参考资料
└── assets/           # 资源文件
```

## 📄 许可证

By contributing, you agree that your contributions will be licensed under the MIT License.

## 👥 联系方式

- 项目作者：大飞
- 项目地址：https://github.com/dafei-scholar/dafei-scholar

---

感谢你的贡献！🎉
