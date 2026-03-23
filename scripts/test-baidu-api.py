#!/usr/bin/env python3
"""
百度学术 API 测试脚本
"""

import requests
import os
import sys

def test_baidu_api():
    """测试百度学术 API 连接"""
    
    api_key = os.getenv('BAIDU_API_KEY')
    if not api_key:
        print("❌ 错误：BAIDU_API_KEY 未设置")
        print("请设置环境变量：export BAIDU_API_KEY=your_key")
        return False
    
    url = "https://aip.baidubce.com/rpc/2.0/ai_custom/v1/baidu_academic/search"
    params = {'access_token': api_key}
    data = {
        'query': '深度学习',
        'page': 0,
        'page_size': 5
    }
    
    try:
        response = requests.post(url, params=params, json=data, timeout=30)
        result = response.json()
        
        if result.get('error_code'):
            print(f"❌ API 错误：{result.get('error_msg')}")
            return False
        
        papers = result.get('result', {}).get('papers', [])
        print(f"✅ API 连接成功！找到 {len(papers)} 篇论文")
        
        for i, paper in enumerate(papers, 1):
            print(f"\n[{i}] {paper.get('title', '')}")
            print(f"    作者：{', '.join(paper.get('authors', []))}")
            print(f"    年份：{paper.get('publish_year')}")
        
        return True
    except Exception as e:
        print(f"❌ 测试失败：{e}")
        return False

if __name__ == "__main__":
    success = test_baidu_api()
    sys.exit(0 if success else 1)
