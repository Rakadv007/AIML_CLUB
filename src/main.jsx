import { createRoot } from 'react-dom/client'
import App from './App'
import { startAdaptiveGrid } from './lib/scroll'
import './styles.css'

startAdaptiveGrid()
createRoot(document.getElementById('root')).render(<App />)
