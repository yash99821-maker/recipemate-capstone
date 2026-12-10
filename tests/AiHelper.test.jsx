import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AiHelper from '../app/ai/page'

function mockFetch(ok, body) {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok, json: async () => body }))
}

async function submit(text) {
  const user = userEvent.setup()
  render(<AiHelper />)
  await user.type(screen.getByLabelText('Ingredients'), text)
  await user.click(screen.getByRole('button', { name: 'Suggest' }))
}

afterEach(() => vi.unstubAllGlobals())

describe('AI helper page', () => {
  it('shows AI recipes', async () => {
    mockFetch(true, { source: 'ai', recipes: [{ name: 'Chicken Rice', why: 'Simple', missing: ['salt'], steps: ['Cook rice'] }] })
    await submit('chicken, rice')
    expect(await screen.findByText('Chicken Rice')).toBeInTheDocument()
    expect(screen.getByText(/salt/)).toBeInTheDocument()
  })

  it('shows a clear message when AI is unavailable and falls back', async () => {
    mockFetch(true, { source: 'fallback', recipes: [{ id: '9', name: 'Fallback Stew', thumb: 'f.jpg' }] })
    await submit('beef')
    expect(await screen.findByText(/AI is unavailable/i)).toBeInTheDocument()
    expect(screen.getByText('Fallback Stew')).toBeInTheDocument()
  })

  it('shows an error alert when the request fails', async () => {
    mockFetch(false, { error: 'Something went wrong. Please try again.' })
    await submit('egg')
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong')
  })
})
