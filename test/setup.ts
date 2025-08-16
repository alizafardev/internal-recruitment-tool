import '@testing-library/jest-dom'
import { vi, beforeEach } from 'vitest'

// Mock Next.js router
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/',
}))

// Mock Next.js image
vi.mock('next/image', () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  default: (props: any) => {
    // Return a simple object instead of JSX
    return {
      type: 'img',
      props: {
        src: props.src,
        alt: props.alt,
        ...props,
      },
    }
  },
}))

// Global test setup
beforeEach(() => {
  // Reset mocks before each test
  vi.clearAllMocks()
})

