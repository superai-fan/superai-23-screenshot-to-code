import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('SuperAI SnapCode Studio', () => {
  it('toggles 中文 / EN copy', () => {
    render(<App />)
    expect(screen.getByText('输入素材')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '中文 / EN' }))
    expect(screen.getByText('INPUT ASSET')).toBeInTheDocument()
  })
  it('switches workbench views', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: '源代码' }))
    expect(screen.getByText('可编辑 HTML + Tailwind')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '分屏对比' }))
    expect(screen.getByText('REFERENCE MOCKUP')).toBeInTheDocument()
  })
  it('submits and runs a demo job', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: '生成代码' }))
    expect(screen.getByText('正在生成你的界面…')).toBeInTheDocument()
    await waitFor(() => expect(screen.getByText('生成完成')).toBeInTheDocument(), { timeout: 2500 })
  })
  it('opens settings with every credential field empty and closes on Escape', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: '设置' }))
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByLabelText('上游 Base URL')).toHaveValue('')
    expect(screen.getByLabelText('LLM Base URL')).toHaveValue('')
    expect(screen.getByLabelText('LLM API Key')).toHaveValue('')
    expect(screen.getByLabelText('模型名称')).toHaveValue('')
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
  it('supports mobile viewport selection and exposes stable landmarks', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: '移动' }))
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getAllByRole('complementary')).toHaveLength(2)
    expect(screen.getByRole('button', { name: '移动' })).toHaveClass('active')
  })
  it('translates core controls back to Chinese after an English toggle', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: '中文 / EN' }))
    expect(screen.getByRole('button', { name: 'Settings' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '中文 / EN' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '中文 / EN' }))
    expect(screen.getByRole('button', { name: '设置' })).toBeInTheDocument()
  })
})
