#!/usr/bin/env python3
"""
百度学术搜索（使用百度千帆 API）
"""

import requests
import sys
import argparse
import os

def search_baidu(query: str, page: int = 0, include_abstract: bool = False) -> list:
    """
    使用百度千帆 API 搜索学术文献
    
    需要设置环境变量：BAIDU_API_KEY
    """
    api_key = os.getenv('BAIDU_API_KEY')
    if not api_key:
        print("❌ 错误：请设置环境变量 BAIDU_API_KEY", file=sys.stderr)
        print("获取方式：https://cloud.baidu.com/", file=sys.stderr)
        return []
    
    url = "https://aip.baidubce.com/rpc/2.0/ai_custom/v1/baidu_academic/search"
    params = {
        'access_token': api_key
    }
    
    data = {
        'query': query,
        'page': page,
        'page_size': 10,
        'include_abstract': include_abstract
    }
    
    try:
        response = requests.post(url, params=params, json=data, timeout=30)
        response.raise_for_status()
        result = response.json()
        
        if result.get('error_code'):
            print(f"API 错误：{result.get('error_msg')}", file=sys.stderr)
            return []
        
        papers = []
        for item in result.get('result', {}).get('papers', []):
            paper = {
                'title': item.get('title', ''),
                'authors': item.get('authors', []),
                'year': item.get('publish_year'),
                'citations': item.get('cited_num', 0),
                'venue': item.get('publish_venue', ''),
                'abstract': item.get('abstract', ''),
                'pdf_url': item.get('pdf_url'),
                'source': '百度学术'
            }
            papers.append(paper)
        
        return papers
    except Exception as e:
        print(f"百度学术搜索失败：{e}", file=sys.stderr)
        return []

def main():
    parser = argparse.ArgumentParser(description='百度学术搜索')
    parser.add_argument('--query', required=True, help='搜索关键词')
    parser.add_argument('--page', type=int, default=0, help='页码')
    parser.add_argument('--include_abstract', action='store_true', help='是否包含摘要')
    args = parser.parse_args()
    
    print(f"🔍 正在搜索百度学术：{args.query}")
    papers = search_baidu(args.query, args.page, args.include_abstract)
    print(f"✅ 找到 {len(papers)} 篇论文")
    
    # 显示结果
    for i, paper in enumerate(papers, 1):
        print(f"\n[{i}] {paper['title']}")
        print(f"    作者：{', '.join(paper['authors'][:3])}{'...' if len(paper['authors']) > 3 else ''}")
        print(f"    年份：{paper['year']} | 引用：{paper['citations']}")
        print(f"    期刊：{paper['venue']}")
        if paper.get('abstract'):
            print(f"    摘要：{paper['abstract'][:100]}...")
        if paper.get('pdf_url'):
            print(f"    PDF: {paper['pdf_url']}")

if __name__ == "__main__":
    main()
