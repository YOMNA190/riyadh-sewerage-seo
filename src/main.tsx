import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import { TRPCProvider } from "@/providers/trpc"
import App from './App.tsx'
import { trackPhoneClick, trackWhatsAppClick } from './lib/googleAdsTracking'

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target.closest('a') : null
  if (!target) return

  const href = target.getAttribute('href') ?? ''
  if (href.startsWith('tel:')) {
    trackPhoneClick(event, href)
  } else if (href.includes('wa.me/')) {
    trackWhatsAppClick()
  }
})

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <TRPCProvider>
      <App />
    </TRPCProvider>
  </BrowserRouter>
)
