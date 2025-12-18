
import { createRoot } from 'react-dom/client'
import { Theme } from './components/Theme.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <Theme.Provider value={{theme:"teal"}}>
    <App />
  </Theme.Provider>,
)
