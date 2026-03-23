#!/usr/bin/env python3
"""
OpenAlex API 搜索
"""

import requests
import sys
import argparse

def search_openalex(query: str, max_results: int = 100) -> list:
    """搜索 OpenAlex 学术图谱"""
    url = "https://api.openalex.org/works"
    params = {
        'filter': f'search.search:{query}',
        'per_page': min(max_results, 200),  # OpenAlex 限制每页最多 200 条
        'select': 'title,authorships,publication_year,cited_by_count,host_venue,open_access'
    }
    
    try:
        response = requests.get(url, params=params, timeout=30)
        response.raise_for_status()
        data = response.json()
        
        papers = []
        for item in data.get('results', []):
            paper = {
                'title': item.get('title', ''),
                'authors': [f"{a.get('author', {}).get('display_name', '')}" 
                           for a in item.get('authorships', [])],
                'year': item.get('publication_year'),
                'citations': item.get('cited_by_count', 0),
                'venue': item.get('host_venue', {}).get('display_name') if item.get('host_venue') else 'Unknown',
                'is_oa': item.get('open_access', {}).get('is_oa', False),
                'oa_url': item.get('open_access', {}).get('oa_url')
            }
            papers.append(paper)
        
        return papers
    except Exception as e:
        print(f"OpenAlex 搜索失败：{e}", file=sys.stderr)
        return []

def main():
    parser = argparse.ArgumentParser(description='OpenAlex 学术搜索')
    parser.add_argument('--query', required=True, help='搜索关键词')
    parser.add_argument('--max_results', type=int, default=100, help='返回数量')
    parser.add_argument('--email', help='邮箱地址（可选，提高请求限额）')
    args = parser.parse_args()
    
    headers = {}
    if args.email:
        headers['mailto'] = args.email
    
    print(f"🔍 正在搜索 OpenAlex: {args.query}")
    papers = search_openalex(args.query, args.max_results)
    print(f"✅ 找到 {len(papers)} 篇论文")
    
    # 显示前 10 篇
    for i, paper in enumerate(papers[:10], 1):
        print(f"\n[{i}] {paper['title']}")
        print(f"    作者：{', '.join(paper['authors'][:3])}{'...' if len(paper['authors']) > 3 else ''}")
        print(f"    年份：{paper['year']} | 引用：{paper['citations']}")
        print(f"    期刊：{paper['venue']}")
        if paper['is_oa'] and paper['oa_url']:
            print(f"    OA: {paper['oa_url']}")

if __name__ == "__main__":
    main()
