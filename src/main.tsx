import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { UIProvider } from '@dessn-test-bot/pr1205-ui'
import { theme } from './theme'
import { App } from './App'
import { ErrorBoundary } from './ErrorBoundary'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <UIProvider theme={theme}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </UIProvider>
    </ErrorBoundary>
  </StrictMode>,
)
