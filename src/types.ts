export type Language = 'zh' | 'en'
export type WorkbenchView = 'preview' | 'code' | 'split'
export type Stack = 'html_tailwind' | 'react_tailwind' | 'vue_tailwind' | 'bootstrap'
export type JobStatus = 'idle' | 'running' | 'completed'

export interface Settings {
  upstreamBaseUrl: string
  llmBaseUrl: string
  llmApiKey: string
  llmModel: string
  baiduTtsApiKey: string
  baiduTtsSecretKey: string
  bytedanceVideoApiKey: string
  ocrApiKey: string
}

export interface DemoJob {
  status: JobStatus
  progress: number
  stage: number
}
