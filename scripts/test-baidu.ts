#!/usr/bin/env bun
/**
 * 百度学术搜索测试
 */

import { searchBaiduDirect } from "./search-baidu-direct";

async function testBaiduSearch() {
  const query = "深度学习";
  console.log(`🧪 测试百度搜索：${query}`);
  
  const results = await searchBaiduDirect(query, 0);
  console.log(`✅ 测试结果：找到 ${results.length} 条结果`);
  
  return results.length > 0;
}

testBaiduSearch().catch(console.error);
