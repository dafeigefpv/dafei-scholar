#!/usr/bin/env bun
/**
 * Semantic Scholar 搜索
 */

import { $ } from "bun";

interface Paper {
  title: string;
  authors: string[];
  year: number;
  citations: number;
  venue: string;
  abstract?: string;
  pdf?: string;
}

async function searchSemanticScholar(query: string, limit: number = 100): Promise<Paper[]> {
  const url = `https://api.semanticscholar.org/graph/v1/paper/search`;
  const params = new URLSearchParams({
    query: query,
    limit: limit.toString(),
    fields: "title,authors,year,citationCount,venue,abstract,isOpenAccess,openAccessPdf"
  });

  try {
    const response = await fetch(`${url}?${params}`);
    const data = await response.json();
    
    return data.data.map((paper: any) => ({
      title: paper.title,
      authors: paper.authors.map((a: any) => a.name),
      year: paper.year,
      citations: paper.citationCount || 0,
      venue: paper.venue || "Unknown",
      abstract: paper.abstract,
      pdf: paper.openAccessPdf?.url
    }));
  } catch (error) {
    console.error("Semantic Scholar 搜索失败:", error);
    return [];
  }
}

// CLI 入口
if (import.meta.main) {
  const args = process.argv.slice(2);
  const queryIndex = args.indexOf("--query");
  const query = queryIndex >= 0 ? args[queryIndex + 1] : "";
  
  if (!query) {
    console.error("Usage: bun search-semantic.ts --query 'your query' --limit 100");
    process.exit(1);
  }

  const limitIndex = args.indexOf("--limit");
  const limit = limitIndex >= 0 ? parseInt(args[limitIndex + 1]) : 100;

  console.log(`🔍 Searching Semantic Scholar for: ${query}`);
  const papers = await searchSemanticScholar(query, limit);
  console.log(`✅ Found ${papers.length} papers`);
  
  // 输出前 10 篇
  papers.slice(0, 10).forEach((paper, i) => {
    console.log(`\n[${i + 1}] ${paper.title}`);
    console.log(`    Authors: ${paper.authors.join(", ")}`);
    console.log(`    Year: ${paper.year} | Citations: ${paper.citations}`);
    console.log(`    Venue: ${paper.venue}`);
  });
}

export { searchSemanticScholar };
