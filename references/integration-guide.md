# 现有技能整合指南

本文档说明如何整合现有的学术搜索技能到 multi-scholar-search。

---

## 📦 现有技能清单

### 1. baidu-scholar-search-skill-1.1.0
- **位置**: `~/.openclaw/skills/baidu-scholar-search-skill-1.1.0/`
- **API**: 百度千帆
- **需要**: `BAIDU_API_KEY`
- **调用方式**: 
  ```bash
  bash baidu_scholar_search.sh "keyword" [page] [include_abstract]
  ```

### 2. crossref-paper-search
- **位置**: `~/.openclaw/skills/crossref-paper-search/`
- **API**: Crossref + 百度学术
- **需要**: `BAIDU_API_KEY` (可选)
- **调用方式**:
  ```bash
  python scripts/search_crossref.py search --query "keyword" --rows 20
  ```

### 3. openalex-search
- **位置**: `~/.openclaw/skills/openalex-search/`
- **API**: OpenAlex (免费)
- **需要**: 无 (可选 `OPENALEX_EMAIL`)
- **调用方式**:
  ```bash
  python scripts/openalex_search.py search "keyword" --max_results 25
  ```

### 4. gs-search (Google Scholar)
- **位置**: `~/.openclaw/skills/gs-search/`
- **方式**: 浏览器 DOM 抓取
- **需要**: Chrome 浏览器
- **调用方式**: 通过 browser 工具控制

### 5. 自研脚本
- `search-semantic.ts` - Semantic Scholar API
- `search-arxiv.ts` - arXiv API

---

## 🔧 整合策略

### 方案 1：直接调用脚本（推荐）⭐

**优点**：
- 复用现有代码
- 维护成本低
- 更新现有技能自动生效

**实现**：
```typescript
// main.ts 中调用 Python 脚本
async function runPythonScript(script: string, args: string[]): Promise<any> {
  const { exec } = await import('child_process');
  const cmd = `python ${script} ${args.join(' ')}`;
  // 执行并解析 JSON 输出
}
```

### 方案 2：导入模块

**优点**：
- 执行效率高
- 类型安全

**缺点**：
- 需要统一语言（TypeScript/Python）
- 路径依赖复杂

### 方案 3：API 调用

**优点**：
- 解耦
- 可分布式部署

**缺点**：
- 需要额外服务
- 网络开销

---

## 📋 整合步骤

### Step 1: 确定技能路径

```typescript
function findSkillPath(skillName: string): string | null {
  const possiblePaths = [
    Path.home() / '.openclaw' / 'skills' / skillName,
    Path('D:/openclaw/openclaw-main/skills') / skillName,
  ];
  
  for (const path of possiblePaths) {
    if (existsSync(path)) return path.toString();
  }
  return null;
}
```

### Step 2: 统一输出格式

所有搜索源返回统一格式：

```typescript
interface Paper {
  title: string;
  authors: string[];
  year?: number;
  venue?: string;
  citationCount?: number;
  url?: string;
  source: string;  // 搜索源标识
  [key: string]: any;
}
```

### Step 3: 合并与去重

```typescript
function mergeResults(results: Array<{ papers: Paper[]; source: string }>): Paper[] {
  const allPapers = results.flatMap(r => 
    r.papers.map(p => ({ ...p, source: r.source }))
  );
  
  // 按被引数排序
  allPapers.sort((a, b) => (b.citationCount || 0) - (a.citationCount || 0));
  
  // 标题去重
  const seen = new Set();
  return allPapers.filter(p => {
    const key = p.title.toLowerCase().trim().replace(/[^a-z0-9]/g, '');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
```

---

## 🐛 常见问题

### Q1: Python 脚本路径问题
**解决**：使用绝对路径或相对于技能目录的路径

### Q2: 编码问题
**解决**：确保 Python 脚本输出 UTF-8：
```python
import sys
import io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
```

### Q3: 依赖冲突
**解决**：各技能使用独立的虚拟环境或统一依赖版本

### Q4: API Key 管理
**解决**：统一从环境变量读取：
```python
import os
api_key = os.environ.get('BAIDU_API_KEY')
```

---

## 📊 性能优化

### 1. 并行搜索
```typescript
const results = await Promise.all(searchPromises);
```

### 2. 结果缓存
```typescript
const cache = new Map<string, any>();
const cacheKey = `${query}_${limit}_${year}`;
if (cache.has(cacheKey)) return cache.get(cacheKey);
```

### 3. 分页加载
```typescript
// 首次加载 10 篇
const firstPage = await search({ limit: 10 });
// 需要时加载更多
const more = await search({ offset: 10, limit: 10 });
```

---

## 🚀 测试清单

- [ ] 百度学术搜索正常
- [ ] Crossref 搜索正常
- [ ] OpenAlex 搜索正常
- [ ] Semantic Scholar 搜索正常
- [ ] arXiv 搜索正常
- [ ] 多源合并正确
- [ ] 去重功能正常
- [ ] 排序功能正常
- [ ] 导出功能正常

---

## 📝 维护建议

1. **定期检查 API 变更**：各搜索源 API 可能更新
2. **监控使用量**：特别是有限额的 API
3. **错误处理**：优雅处理 API 失败情况
4. **日志记录**：便于调试和性能分析
5. **用户反馈**：收集搜索结果质量反馈

---

## 🔄 更新现有技能

当现有技能更新时：
1. 检查接口是否变化
2. 更新适配代码（如有需要）
3. 重新测试整合功能
4. 更新版本文档

---

## 📖 参考链接

- [OpenAlex API](https://docs.openalex.org/)
- [Crossref API](https://github.com/CrossRef/rest-api-doc)
- [Semantic Scholar API](https://api.semanticscholar.org/api-docs/)
- [arXiv API](https://arxiv.org/help/api)
- [百度千帆 API](https://cloud.baidu.com/doc/WENXINWORKSHOP/index.html)
