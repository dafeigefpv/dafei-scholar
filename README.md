# Dafei Scholar - 多源学术搜索技能集合

🎯 一个强大的多源学术文献搜索工具集合，整合全球主流学术搜索源。

## 📦 已集成的技能

### 1. multi-scholar-search

多源学术文献搜索技能，整合 6 大搜索源：

- **百度学术** - 中文文献搜索（需要 API Key）
- **Semantic Scholar** - 英文综合搜索
- **arXiv** - 预印本搜索
- **OpenAlex** - 学术图谱搜索
- **Crossref** - 中英文综合搜索
- **Google Scholar** - 英文综合搜索（需要浏览器）

#### 主要功能

- 🔍 多源自动搜索（根据关键词语言自动选择搜索源）
- 📊 结果合并去重与排序
- 📥 PDF 下载链接获取
- 📤 导出 CSV/BibTeX
- 🌐 摘要翻译
- 📖 文献综述生成
- 📈 引用关系分析

#### 快速开始

```bash
# 安装依赖
cd skills/multi-scholar-search
bun install

# 配置环境变量（中文搜索必需）
cp .env.example .env
# 编辑 .env 文件，填入 BAIDU_API_KEY

# 使用示例
搜索深度学习的论文
search transformer architecture papers
用 Semantic Scholar 搜索机器学习
```

详细文档请查看：[skills/multi-scholar-search/README.md](skills/multi-scholar-search/README.md)

## 🚀 即将推出的技能

- [ ] citation-generator - 引用格式生成器
- [ ] paper-summarizer - 论文摘要生成器
- [ ] literature-review-assistant - 文献综述助手
- [ ] academic-translator - 学术翻译工具

## 📋 环境要求

- **Node.js**: v18+
- **Bun**: 用于运行 TypeScript 脚本
- **Python**: v3.8+（部分脚本需要）
- **Chrome 浏览器**: 用于 Google Scholar 搜索（可选）

## 🔧 全局配置

### 环境变量

在项目根目录创建 `.env` 文件：

```bash
# 百度学术 API Key（中文搜索必需）
BAIDU_API_KEY=your_api_key_here

# OpenAlex 邮箱（可选，提高请求限额）
OPENALEX_EMAIL=your_email@example.com

# 代理设置（可选）
HTTP_PROXY=http://proxy:port
HTTPS_PROXY=http://proxy:port
```

### 获取百度学术 API Key

1. 访问 [百度智能云](https://cloud.baidu.com/)
2. 注册/登录账号
3. 进入控制台 → 应用列表
4. 创建应用获取 API Key

## 📚 使用场景

- ✍️ **写论文找文献** - 快速搜索相关研究
- 🔬 **追踪领域进展** - 监控最新论文
- 👤 **查作者信息** - 查找学者论文列表
- 📖 **生成文献综述** - 辅助综述写作
- 📊 **引用分析** - 分析论文引用关系

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 👤 作者

大飞

---

_用技术驱动学术研究，让文献搜索更简单_
