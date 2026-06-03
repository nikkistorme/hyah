// Entry point for Storybook/dev only — not the library entry
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div>HYAH dev sandbox</div>
  </StrictMode>
)
