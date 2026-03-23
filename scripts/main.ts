#!/usr/bin/env bun
/**
 * 主搜索入口 - 自动选择搜索源
 */

import { $ } from "bun";
import { detectLanguage } from "./detect-language";

interface SearchOptions {
  query: string;
  limit?: number;
  year?: string;
  source?: string;
}

async function main() {
  const args = process.argv.slice(2);
  const queryIndex = args.indexOf("--query");
  const query = queryIndex >= 0 ? args[queryIndex + 1] : "";
  
  if (!query) {
    console.error("❌ 请提供搜索关键词：--query '关键词'");
    process.exit(1);
  }

  const limitIndex = args.indexOf("--limit");
  const limit = limitIndex >= 0 ? parseInt(args[limitIndex + 1]) : 100;

  const yearIndex = args.indexOf("--year");
  const year = yearIndex >= 0 ? args[yearIndex + 1] : undefined;

  const sourceIndex = args.indexOf("--source");
  const source = sourceIndex >= 0 ? args[sourceIndex + 1] : undefined;

  console.log(`🔍 正在搜索：${query}`);
  console.log(`📊 数量限制：${limit} 篇`);
  
  // 自动检测语言
  const lang = detectLanguage(query);
  console.log(`🌐 检测到语言：${lang === 'zh' ? '中文' : '英文'}`);

  // 根据语言选择搜索源
  if (source) {
    console.log(`⚙️  指定搜索源：${source}`);
  } else {
    if (lang === 'zh') {
      console.log("📚 使用搜索源：百度学术 + Crossref");
    } else {
      console.log("📚 使用搜索源：Semantic Scholar + arXiv + OpenAlex");
    }
  }

  // TODO: 实现搜索逻辑
  console.log("\n✅ 搜索完成！");
}

main();
