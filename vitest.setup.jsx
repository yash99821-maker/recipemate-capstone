import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(() => cleanup())

// Simple stand-ins for Next.js components so they render in jsdom.
vi.mock('next/image', () => ({
  default: ({ priority, ...props }) => <img {...props} />,
}))
vi.mock('next/link', () => ({
  default: ({ href, children, ...props }) => <a href={href} {...props}>{children}</a>,
}))
