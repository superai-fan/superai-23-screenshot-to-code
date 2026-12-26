import type { Language } from './types'

export const copy = {
  zh: {
    studio: '截屏造站', subtitle: 'AI 设计工作台', demo: '演示', live: '实时', settings: '设置',
    input: '输入素材', upload: '拖入截图或线框图', uploadHint: 'PNG / JPG · 最大 10MB', url: '或粘贴网页 URL', capture: '捕获页面',
    designSystem: '设计系统', palette: '霓虹夜色', variants: '生成变体', instructions: '迭代指令', instructionPlaceholder: '例如：把主按钮改成赛博青色…',
    generate: '生成代码', preview: '实时预览', code: '源代码', split: '分屏对比', desktop: '桌面', tablet: '平板', mobile: '移动',
    queue: '任务队列', activeRun: '当前运行', stage: '阶段', analyze: '分析布局', tokens: '提取设计令牌', stream: '代码流', verify: '校验标记', completed: '已完成',
    ready: '就绪，可以开始', running: '正在生成你的界面…', success: '生成完成', export: '导出项目', copyCode: '复制代码', variant: '变体',
    landing: 'SaaS 营销页', mobileCard: '移动端商品卡', dashboard: '数据仪表盘', sourceCode: '可编辑 HTML + Tailwind',
    settingsTitle: '工作台设置', upstream: '上游 Base URL', llmBase: 'LLM Base URL', apiKey: 'LLM API Key', model: '模型名称', localUrl: '本地 Bridge URL',
    save: '保存设置', cancel: '取消', emptyHint: '留空以使用默认连接', close: '关闭', language: '中文 / EN',
    attribution: 'Powered by screenshot-to-code (MIT) · SuperAI Studio', targetStack: '目标技术栈',
  },
  en: {
    studio: 'SnapCode Studio', subtitle: 'AI DESIGN WORKBENCH', demo: 'DEMO', live: 'LIVE', settings: 'Settings',
    input: 'INPUT ASSET', upload: 'Drop screenshot or wireframe', uploadHint: 'PNG / JPG · MAX 10MB', url: 'or paste a webpage URL', capture: 'Capture page',
    designSystem: 'DESIGN SYSTEM', palette: 'Neon Night', variants: 'GENERATE VARIANTS', instructions: 'ITERATION PROMPT', instructionPlaceholder: 'e.g. Make the primary CTA cyber cyan…',
    generate: 'Generate code', preview: 'Live Preview', code: 'Source Code', split: 'Split View', desktop: 'Desktop', tablet: 'Tablet', mobile: 'Mobile',
    queue: 'TASK QUEUE', activeRun: 'ACTIVE RUN', stage: 'STAGE', analyze: 'Analyze layout', tokens: 'Extract tokens', stream: 'Code stream', verify: 'Verify markup', completed: 'Completed',
    ready: 'Ready to generate', running: 'Generating your interface…', success: 'Generation complete', export: 'Export project', copyCode: 'Copy code', variant: 'Variant',
    landing: 'SaaS landing page', mobileCard: 'Mobile commerce card', dashboard: 'Analytics dashboard', sourceCode: 'Editable HTML + Tailwind',
    settingsTitle: 'Workbench Settings', upstream: 'Upstream Base URL', llmBase: 'LLM Base URL', apiKey: 'LLM API Key', model: 'Model name', localUrl: 'Local Bridge URL',
    save: 'Save settings', cancel: 'Cancel', emptyHint: 'Leave blank to use default connection', close: 'Close', language: '中文 / EN',
    attribution: 'Powered by screenshot-to-code (MIT) · SuperAI Studio', targetStack: 'TARGET STACK',
  },
} as const

export type Copy = (typeof copy)[Language]
export function t(language: Language): Copy { return copy[language] }
