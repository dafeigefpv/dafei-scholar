#!/usr/bin/env bun
/**
 * 百度学术直接搜索测试
 */

import { searchBaiduDirect } from "./search-baidu-direct";

async function testBaiduDirect() {
  const query = "人工智能";
  console.log(`🧪 测试百度直接搜索：${query}`);
  
  const results = await searchBaiduDirect(query, 0);
  console.log(`✅ 测试结果：找到 ${results.length} 条结果`);
}

testBaiduDirect().catch(console.error);
