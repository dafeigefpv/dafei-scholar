#!/usr/bin/env bun
/**
 * 导出搜索结果到 CSV
 */

import { BunFile } from "bun";

interface Paper {
  title: string;
  authors: string[];
  year: number;
  citations: number;
  venue: string;
  source: string;
  pdf?: string;
}

function exportToCSV(papers: Paper[], outputPath: string) {
  const headers = ["Title", "Authors", "Year", "Citations", "Venue", "Source", "PDF URL"];
  
  const csvLines = [headers.join(",")];
  
  for (const paper of papers) {
    const row = [
      `"${paper.title.replace(/"/g, '""')}"`,
      `"${paper.authors.join("; ").replace(/"/g, '""')}"`,
      paper.year.toString(),
      paper.citations.toString(),
      `"${paper.venue.replace(/"/g, '""')}"`,
      paper.source,
      paper.pdf || ""
    ];
    csvLines.push(row.join(","));
  }
  
  Bun.write(outputPath, csvLines.join("\n"));
  console.log(`✅ 已导出 ${papers.length} 篇论文到 ${outputPath}`);
}

// CLI 入口
if (import.meta.main) {
  const args = process.argv.slice(2);
  const inputIndex = args.indexOf("--input");
  const outputIndex = args.indexOf("--output");
  
  if (inputIndex < 0 || outputIndex < 0) {
    console.error("Usage: bun export-csv.ts --input <input.json> --output <output.csv>");
    process.exit(1);
  }
  
  const inputFile = args[inputIndex + 1];
  const outputFile = args[outputIndex + 1];
  
  try {
    const papers = JSON.parse(Bun.file(inputFile).text());
    exportToCSV(papers, outputFile);
  } catch (error) {
    console.error("导出失败:", error);
    process.exit(1);
  }
}

export { exportToCSV };
