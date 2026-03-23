#!/usr/bin/env bun
/**
 * 摘要翻译脚本
 */

interface Paper {
  title: string;
  abstract?: string;
}

async function translateAbstract(abstract: string, targetLang: string = 'zh'): Promise<string> {
  // 这里可以使用各种翻译 API
  // 简化版本：返回原文
  // 实际使用时可以集成百度翻译、DeepL 等
  
  console.log('⚠️  翻译功能需要配置翻译 API');
  console.log('建议使用：百度翻译、DeepL、Google Translate API');
  
  return abstract; // 暂时返回原文
}

async function translatePapers(papers: Paper[], targetLang: string = 'zh'): Promise<Paper[]> {
  const translated = [];
  
  for (const paper of papers) {
    if (paper.abstract) {
      const translatedAbstract = await translateAbstract(paper.abstract, targetLang);
      translated.push({
        ...paper,
        translatedAbstract
      });
    } else {
      translated.push(paper);
    }
  }
  
  return translated;
}

// CLI 入口
if (import.meta.main) {
  const args = process.argv.slice(2);
  const inputIndex = args.indexOf("--input");
  
  if (inputIndex < 0) {
    console.error("Usage: bun translate-abstracts.ts --input <papers.json>");
    process.exit(1);
  }
  
  const inputFile = args[inputIndex + 1];
  
  try {
    const papers = JSON.parse(Bun.file(inputFile).text());
    console.log(`📖 正在翻译 ${papers.length} 篇论文的摘要...`);
    
    const translated = await translatePapers(papers);
    
    // 输出结果
    const outputFile = inputFile.replace('.json', '-translated.json');
    await Bun.write(outputFile, JSON.stringify(translated, null, 2));
    console.log(`✅ 翻译完成，已保存到 ${outputFile}`);
  } catch (error) {
    console.error("翻译失败:", error);
    process.exit(1);
  }
}

export { translateAbstract, translatePapers };
