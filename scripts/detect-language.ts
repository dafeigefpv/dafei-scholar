/**
 * 语言检测工具
 */

export function detectLanguage(text: string): 'zh' | 'en' {
  // 简单的中文字符检测
  const chineseRegex = /[\u4e00-\u9fa5]/;
  return chineseRegex.test(text) ? 'zh' : 'en';
}
