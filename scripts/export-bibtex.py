#!/usr/bin/env python3
"""
导出搜索结果到 BibTeX 格式
"""

import sys
import argparse
import json

def generate_bibtex_key(paper: dict) -> str:
    """生成 BibTeX 引用键"""
    authors = paper.get('authors', [])
    year = paper.get('year', 'n.d.')
    
    if authors:
        # 取第一作者的姓氏
        last_name = authors[0].split()[-1].lower() if authors[0] else 'unknown'
        # 移除标点符号
        last_name = ''.join(c for c in last_name if c.isalnum())
        return f"{last_name}{year}"
    else:
        return f"unknown{year}"

def escape_bibtex(text: str) -> str:
    """转义 BibTeX 特殊字符"""
    if not text:
        return ""
    # 转义特殊字符
    text = text.replace('{', '\\{')
    text = text.replace('}', '\\}')
    text = text.replace('_', '\\_')
    text = text.replace('&', '\\&')
    text = text.replace('%', '\\%')
    text = text.replace('$', '\\$')
    text = text.replace('#', '\\#')
    return text

def export_to_bibtex(papers: list, output_path: str, style: str = 'gbt7714'):
    """导出为 BibTeX 格式"""
    
    with open(output_path, 'w', encoding='utf-8') as f:
        for i, paper in enumerate(papers, 1):
            key = generate_bibtex_key(paper)
            
            # 确定文献类型
            entry_type = 'article' if paper.get('venue') else 'misc'
            
            f.write(f"@{entry_type}{{{key},\n")
            f.write(f"  title = {{{escape_bibtex(paper.get('title', ''))}}},\n")
            
            # 作者
            authors = paper.get('authors', [])
            if authors:
                f.write(f"  author = {{{' and '.join(authors)}}},\n")
            
            # 年份
            if paper.get('year'):
                f.write(f"  year = {{{paper['year']}}},\n")
            
            # 期刊/会议
            if paper.get('venue'):
                f.write(f"  journal = {{{escape_bibtex(paper['venue'])}}},\n")
            
            # 引用数（自定义字段）
            if paper.get('citations'):
                f.write(f"  note = {{Cited by {paper['citations']}}},\n")
            
            # URL/PDF
            if paper.get('pdf_url'):
                f.write(f"  url = {{{paper['pdf_url']}}},\n")
            elif paper.get('url'):
                f.write(f"  url = {{{paper['url']}}},\n")
            
            # 摘要
            if paper.get('abstract'):
                f.write(f"  abstract = {{{escape_bibtex(paper['abstract'])}}},\n")
            
            f.write("}\n\n")
    
    print(f"✅ 已导出 {len(papers)} 篇论文到 {output_path}")

def main():
    parser = argparse.ArgumentParser(description='导出 BibTeX')
    parser.add_argument('--input', required=True, help='输入 JSON 文件')
    parser.add_argument('--output', required=True, help='输出 BibTeX 文件')
    parser.add_argument('--style', default='gbt7714', help='引用格式 (default: gbt7714)')
    args = parser.parse_args()
    
    try:
        with open(args.input, 'r', encoding='utf-8') as f:
            papers = json.load(f)
        
        export_to_bibtex(papers, args.output, args.style)
    except Exception as e:
        print(f"导出失败：{e}", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    main()
