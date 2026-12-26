import React from 'react'

import Home from '../rCUV5F49j9U4zvoV99vXHu.screen'

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export const args = {
  theme: 'light',
}

export const argTypes = {
  theme: { control: 'radio', options: ['light', 'dark'] },
}

type Props = Partial<typeof args> & { start?: string }

export default function DeveloperPortfolio(props: Props) {
  const { theme } = { ...args, ...props }
  return <Home theme={theme} />
}
