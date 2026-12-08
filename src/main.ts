import './css/style.css'
import '@screenly/edge-apps/components'
import { setupErrorHandling, setupSentry } from '@screenly/edge-apps'
import init from './app'

document.addEventListener('DOMContentLoaded', async () => {
  setupSentry('simple-table-app')
  setupErrorHandling()
  await init()
})
