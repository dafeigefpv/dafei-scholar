# API 文档

## Google Scholar

**注意**：Google Scholar 没有官方 API，通过浏览器 DOM 抓取实现。

### 搜索方式
```
URL: https://scholar.google.com/scholar?q={关键词}&hl=zh-CN&num={数量}
```

### 实现方式
- 使用 browser 工具控制 Chrome 访问
- 执行 JavaScript 提取 DOM 元素
- 解析结果并转换为统一格式

### 限制
- 可能触发验证码（CAPTCHA）
- 建议控制请求频率
- 需要 Chrome 浏览器支持

### 示例
```typescript
await browser.navigate('https://scholar.google.com/scholar?q=deep+learning')
const results = await browser.evaluate(extractionScript)
```

---

## 百度学术 API（百度千帆）

### 搜索论文
```
GET https://qianfan.baidubce.com/v2/tools/baidu_scholar/search
```

**参数：**
- `wd` - 搜索关键词（必填）
- `pageNum` - 页码（可选，默认 0）
- `enable_abstract` - 是否返回摘要（可选，默认 false）

**请求头：**
```
Authorization: Bearer {BAIDU_API_KEY}
```

**示例：**
```bash
curl "https://qianfan.baidubce.com/v2/tools/baidu_scholar/search?wd=机器学习&pageNum=0&enable_abstract=false" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

**返回字段：**
- `title` - 论文标题
- `authors` - 作者列表
- `publishYear` - 发表年份
- `source` - 来源期刊/会议
- `abstract` - 摘要（enable_abstract=true 时返回）
- `paperId` - 论文 ID
- `keyword` - 关键词
- `url` - 百度学术链接
- `citationCount` - 被引次数

**注意：**
- 需要百度智能云账号和 API Key
- 中文搜索推荐使用百度学术

---

## Semantic Scholar API

### 搜索论文
```
GET https://api.semanticscholar.org/graph/v1/paper/search/bulk
```

**参数：**
- `query` - 搜索关键词（必填）
- `limit` - 结果数量（1-100，默认 10）
- `offset` - 偏移量（默认 0）
- `fields` - 返回字段（逗号分隔）
- `year` - 年份筛选
- `minCitations` - 最低被引数

**示例：**
```bash
curl "https://api.semanticscholar.org/graph/v1/paper/search/bulk?query=deep+learning&limit=10&fields=title,authors,year,citationCount,abstract"
```

**返回字段：**
- `paperId` - 论文 ID
- `title` - 标题
- `authors` - 作者列表
- `year` - 发表年份
- `citationCount` - 被引次数
- `abstract` - 摘要
- `venue` - 发表 venue
- `journal` - 期刊信息
- `openAccessPdf` - 开放获取 PDF 链接

---

## arXiv API

### 搜索论文
```
GET http://export.arxiv.org/api/query
```

**参数：**
- `search_query` - 搜索查询（如 `all:deep learning`）
- `start` - 起始位置（默认 0）
- `max_results` - 结果数量（1-50）
- `sortBy` - 排序方式（relevance/lastUpdatedDate/submittedDate）
- `sortOrder` - 排序顺序（ascending/descending）

**示例：**
```bash
curl "http://export.arxiv.org/api/query?search_query=all:deep+learning&start=0&max_results=10&sortBy=relevance&sortOrder=descending"
```

**返回格式：** Atom XML

---

## Crossref API

### 搜索论文
```
GET https://api.crossref.org/works
```

**参数：**
- `query` - 搜索关键词
- `rows` - 结果数量（1-100）
- `sort` - 排序方式（relevance/score/updated）
- `order` - 排序顺序（asc/desc）

**示例：**
```bash
curl "https://api.crossref.org/works?query=deep+learning&rows=10&sort=relevance"
```

---

## 使用限制

| API | 速率限制 | 认证 |
|-----|----------|------|
| Semantic Scholar | 无严格限制 | 不需要 |
| arXiv | 无严格限制 | 不需要 |
| Crossref | 无严格限制 | 不需要 |

**建议：**
- 批量搜索时添加适当延迟（100-500ms）
- 缓存搜索结果避免重复请求
- 大批量搜索时分页获取
