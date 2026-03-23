---
name: multi-scholar-search
description: 多源学术文献搜索技能，整合百度学术、Semantic Scholar、arXiv、OpenAlex、Crossref、Google Scholar 六大搜索源。自动识别语言选择搜索源（中文→百度学术 + Crossref，英文→Semantic Scholar + arXiv + OpenAlex + Google Scholar）。提供论文详情、引用分析、PDF 下载、引用格式生成、批量导出、摘要翻译和文献综述辅助功能。需要设置 BAIDU_API_KEY 环境变量以使用百度学术搜索。使用场景：写论文找文献、追踪领域进展、查作者信息、生成文献综述。
---

# Multi-Scholar-Search 多源学术搜索

## 🎯 技能概述

这是一个集成多源学术搜索的技能，整合 6 大搜索源，提供从搜索、筛选、导出到综述辅助的完整工作流。

## ⚙️ 环境配置

### 必需的环境变量

```bash
# 百度学术 API 密钥（中文搜索必需）
BAIDU_API_KEY=your_api_key_here
```

**获取方式**：
1. 访问百度智能云：https://cloud.baidu.com/
2. 注册/登录账号
3. 进入控制台 → 应用列表
4. 创建应用获取 API Key

### 可选的环境变量

```bash
# OpenAlex 提高请求限额（可选）
OPENALEX_EMAIL=your_email@example.com

# 代理设置（如需访问国外服务）
HTTP_PROXY=http://proxy:port
HTTPS_PROXY=http://proxy:port
```

---

## 📊 搜索源矩阵

| 搜索源 | 语言 | 类型 | API Key | 需要 | 状态 |
|--------|------|------|---------|------|------|
| **百度学术** | 中文 | 综合 | ✅ 需要 | BAIDU_API_KEY | ✅ 已集成 |
| **Crossref** | 中英文 | 综合 | ❌ 免费 | - | ✅ 已集成 |
| **Semantic Scholar** | 英文 | 综合 | ❌ 免费 | - | ✅ 已集成 |
| **arXiv** | 英文 | 预印本 | ❌ 免费 | - | ✅ 已集成 |
| **OpenAlex** | 英文 | 学术图谱 | ❌ 免费 | - | ✅ 已集成 |
| **Google Scholar** | 英文 | 综合 | ❌ 免费 | Chrome 浏览器 | ✅ 已集成 |

### 搜索源自动选择策略

```
中文关键词 → 百度学术 + Crossref
英文关键词 → Semantic Scholar + arXiv + OpenAlex

可选：
- 指定 Google Scholar：用 Google Scholar 搜索 xxx
- 全源搜索：搜索 xxx（自动选择 5-6 个源）
```

---

## 🚀 快速开始

### 基本搜索

```
搜索深度学习的论文
搜索 transformer 架构相关文献
查找关于量子计算的综述
```

### 指定搜索源

```
用 Semantic Scholar 搜索深度学习
用百度学术搜索人工智能
用 OpenAlex 搜索机器学习
```

### 指定搜索数量

```
搜索 50 篇关于机器学习的论文
搜索 200 篇深度学习文献
```

### 带筛选条件搜索

```
搜索近 5 年关于深度学习的论文
搜索被引超过 100 次的论文
搜索期刊论文，不要会议论文
搜索 2020-2024 年关于 AI 的论文
```

---

## 📖 详细使用说明

### Step 1: 搜索论文

**触发方式**：用户输入包含"搜索"、"查找"、"找论文"等关键词

**搜索源自动选择**：
- 中文关键词 → 百度学术 + Crossref
- 英文关键词 → Semantic Scholar + arXiv + OpenAlex + Google Scholar

**参数解析**：
| 参数 | 识别方式 | 默认值 |
|------|----------|--------|
| 关键词 | 用户输入的核心内容 | 必填 |
| 搜索源 | "用 XXX 搜索" | 自动选择 |
| 数量 | "搜索 X 篇" | 100 |
| 年份范围 | "近 X 年"、"2020-2024 年" | 不限 |
| 最低被引 | "被引超过 X 次" | 不限 |
| 文献类型 | "期刊论文"、"会议论文" | 不限 |

**执行搜索**：
```bash
# 主搜索脚本（自动选择搜索源）
npx -y bun scripts/main.ts --query "<关键词>" --limit <数量> --year <年份>

# 单独调用各搜索源
python scripts/search-baidu.py --query "<关键词>" --page <页码>
npx -y bun scripts/search-semantic.ts --query "<关键词>" --limit <数量>
npx -y bun scripts/search-arxiv.ts --query "<关键词>" --limit <数量>
python scripts/search-openalex.py --query "<关键词>" --max_results <数量>
python scripts/search-crossref.py --query "<关键词>" --rows <数量>
```

### Step 2: 展示结果

**默认展示前 10 篇**，格式如下：

```
📊 找到 100 篇相关论文（按被引数量排序）
搜索源：Semantic Scholar + arXiv + OpenAlex

【1】论文标题
    作者：作者列表
    年份：2023 | 引用：1234 次 | 期刊：Nature (SCI)
    来源：Semantic Scholar
    摘要：[前 200 字...]
    PDF: [开放获取链接] 或 [arXiv 预印本]

【2】论文标题
    ...

---
💡 你可以：
• 输入"更多"查看下一批（11-20 篇）
• 输入"查看第 1 篇的引用"查看引用关系
• 输入"下载第 1 篇 PDF"下载论文
• 输入"翻译第 1 篇摘要"翻译摘要
• 输入"导出 CSV"导出全部结果
• 输入"生成综述"生成文献综述大纲
```

**期刊标注**：
- SCI 期刊 → 标注 `(SCI)`
- EI 期刊 → 标注 `(EI)`
- 核心期刊 → 标注 `(核心)`
- 其他 → 不标注

### Step 3: 交互式操作

用户可以对搜索结果进行以下操作：

| 指令 | 功能 |
|------|------|
| `更多` | 查看下一批结果（10 篇） |
| `查看第 X 篇的引用` | 查看引用该论文的文献 |
| `查看第 X 篇的被引用` | 查看该论文引用的文献 |
| `下载第 X 篇 PDF` | 获取 PDF 下载链接 |
| `翻译第 X 篇摘要` | 翻译英文摘要为中文 |
| `查看第 X 篇详情` | 查看完整详细信息 |
| `搜索该作者的其他论文` | 搜索作者其他作品 |
| `导出 CSV` | 导出为 CSV 文件 |
| `导出 BibTeX` | 导出为 BibTeX 文件 |
| `生成综述` | 生成文献综述大纲 |

### Step 4: 导出功能

**导出格式选项**：

```
导出 CSV（带筛选）
导出 BibTeX（带筛选）
```

**筛选参数**（导出时可指定）：
- `--year` 年份范围
- `--min_citations` 最低被引数
- `--type` 文献类型（journal/conference）
- `--limit` 导出数量

**导出命令**：
```bash
# 导出 CSV
npx -y bun scripts/export-csv.ts --input <搜索结果文件> --output <输出文件> --year <年份范围> --min_citations <最低被引>

# 导出 BibTeX
python scripts/export-bibtex.py --input <搜索结果文件> --output <输出文件> --style gbt7714
```

### Step 5: 文献综述辅助

**触发指令**：`生成综述`、`生成文献综述`、`生成综述大纲`

**处理流程**：
1. 提取搜索结果中论文的核心观点
2. 按主题/方法/时间线分组
3. 对比分析不同研究的异同
4. 生成结构化综述大纲

**输出格式**：
```markdown
# 文献综述：[主题]

## 1. 研究背景
- 领域概述
- 研究意义

## 2. 主要研究方向
### 2.1 方向 A
- 代表性研究：[论文 1]、[论文 2]
- 核心观点：...
- 方法特点：...

### 2.2 方向 B
...

## 3. 方法对比
| 方法 | 优点 | 局限性 | 代表论文 |
|------|------|--------|----------|
| ... | ... | ... | ... |

## 4. 研究趋势
- 时间线分析
- 热点演变

## 5. 开放问题
- 未解决的挑战
- 未来研究方向

## 参考文献
[按 GB/T 7714 格式列出]
```

---

## 📁 脚本说明

### scripts/

| 脚本 | 功能 | 语言 |
|------|------|------|
| `main.ts` | 统一搜索入口（自动选源） | TypeScript |
| `detect-language.ts` | 检测关键词语言 | TypeScript |
| `search-baidu.py` | 百度学术搜索 | Python |
| `search-semantic.ts` | Semantic Scholar 搜索 | TypeScript |
| `search-arxiv.ts` | arXiv 搜索 | TypeScript |
| `search-openalex.py` | OpenAlex 搜索 | Python |
| `search-crossref.py` | Crossref 搜索 | Python |
| `get-citations.ts` | 获取引用关系 | TypeScript |
| `get-author-papers.ts` | 获取作者论文列表 | TypeScript |
| `download-pdf.ts` | 获取 PDF 下载链接 | TypeScript |
| `export-csv.ts` | 导出 CSV | TypeScript |
| `export-bibtex.py` | 导出 BibTeX | Python |
| `translate-abstract.ts` | 翻译摘要 | TypeScript |
| `generate-review.ts` | 生成综述大纲 | TypeScript |
| `merge-results.ts` | 合并多源结果 | TypeScript |
| `sort-results.ts` | 按被引数量排序 | TypeScript |

### references/

| 文件 | 内容 |
|------|------|
| `api-docs.md` | 各搜索源 API 文档 |
| `examples.md` | 使用示例合集 |
| `citation-styles.md` | 引用格式说明（GB/T 7714 等） |
| `journal-ranking.md` | 期刊分级参考（SCI/EI/核心） |
| `integration-guide.md` | 现有技能整合指南 |

### assets/

| 文件 | 用途 |
|------|------|
| `templates/csv-template.csv` | CSV 导出模板 |
| `templates/bibtex-template.txt` | BibTeX 导出模板 |

---

## 🔧 调用现有技能

本技能整合了以下现有技能：

### 1. baidu-scholar-search-skill
```bash
# 位置：~/.openclaw/skills/baidu-scholar-search-skill-1.1.0/
# 使用百度千帆 API
python scripts/search-baidu.py --query "关键词" --page 0 --include_abstract false
```

### 2. crossref-paper-search
```bash
# 位置：~/.openclaw/skills/crossref-paper-search/
# 使用 Crossref API
python scripts/search-crossref.py --query "关键词" --rows 20
```

### 3. openalex-search
```bash
# 位置：~/.openclaw/skills/openalex-search/
# 使用 OpenAlex API（免费）
python scripts/openalex_search.py search "关键词" --max_results 20
```

### 4. gs-search (Google Scholar)
```bash
# 位置：~/.openclaw/skills/gs-search/
# 使用浏览器控制（需要 Chrome）
npx -y bun scripts/search-google-scholar.ts --query "关键词" --limit 10
```

**注意**：Google Scholar 搜索需要：
- Chrome 浏览器
- browser 工具可用
- 可能需要手动完成验证码

### 5. 自研脚本
- `search-semantic.ts` - Semantic Scholar API
- `search-arxiv.ts` - arXiv API

---

## 💡 使用技巧

### 高效搜索

1. **精确搜索**：用引号包裹精确短语，如 `"deep learning"`
2. **排除关键词**：使用 `-` 排除，如 `AI -artificial`
3. **限定字段**：`title:深度学习` 搜索标题中包含的论文

### 多源对比

```
用户：用多个源搜索深度学习，对比结果

助手：🔍 正在搜索 5 个源...
     • 百度学术：找到 100 篇
     • Semantic Scholar：找到 100 篇
     • arXiv：找到 50 篇
     • OpenAlex：找到 80 篇
     • Google Scholar：找到 100 篇
     
     合并去重后：350 篇独特论文
```

### 批量操作

```
搜索 100 篇深度学习论文 → 导出 CSV → 筛选近 3 年 → 导出 BibTeX
```

### 综述工作流

```
1. 搜索相关论文（100 篇）
2. 浏览前 20 篇，筛选核心文献
3. 生成综述大纲
4. 导出参考文献列表
```

---

## ⚠️ 注意事项

1. **搜索限制**：
   - 百度学术：依赖 API Key 配额
   - Google Scholar：可能触发验证码
   - 其他源：无严格限制

2. **PDF 下载**：付费论文仅提供开放获取版本或预印本链接

3. **期刊标注**：期刊分级信息仅供参考

4. **翻译质量**：摘要翻译为机器翻译，建议对照原文阅读

5. **环境变量**：确保设置 `BAIDU_API_KEY` 以使用中文搜索

---

## 📝 示例对话

### 示例 1：中文搜索

```
用户：搜索深度学习的论文

助手：🔍 检测到中文关键词，使用百度学术 + Crossref 搜索...
     📊 找到 100 篇相关论文（按被引数量排序）
     
     【1】Deep Learning
         作者：Yann LeCun, Yoshua Bengio, Geoffrey Hinton
         年份：2015 | 引用：12345 次 | 期刊：Nature (SCI)
         来源：百度学术
         摘要：本文综述了深度学习的发展历程...
         PDF: https://www.nature.com/articles/nature14539
```

### 示例 2：英文搜索

```
用户：search transformer architecture papers

助手：🔍 Detected English keywords, using Semantic Scholar + arXiv + OpenAlex + Google Scholar...
     📊 Found 100 papers (sorted by citations)
     
     【1】Attention Is All You Need
         Authors: Vaswani et al.
         Year: 2017 | Citations: 89000 | Venue: NeurIPS (EI)
         Source: Semantic Scholar
```

### 示例 3：指定搜索源

```
用户：用 OpenAlex 搜索机器学习

助手：🔍 使用 OpenAlex 搜索...
     📊 找到 80 篇相关论文
```

### 示例 4：生成综述

```
用户：生成综述

助手：📖 正在分析 100 篇论文，生成综述大纲...
     ✅ 综述大纲已生成：
     
     # 文献综述：深度学习研究进展
     
     ## 1. 研究背景
     ...
     
     （完整大纲见输出文件）
```

---

## 🔄 版本历史

- v1.0.0 - 初始版本（Semantic Scholar + arXiv）
- v1.1.0 - 整合百度学术、Crossref、OpenAlex、Google Scholar
- 待更新：根据实际使用情况优化
