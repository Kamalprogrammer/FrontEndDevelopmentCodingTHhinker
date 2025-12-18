import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Theme } from './components/Theme.jsx'
import ThemeContextProvider from './contexts/ThemeContext.jsx'
import AuthContextProvider from './contexts/AuthContext.jsx'
import BioContextProvider from './contexts/BioContext.jsx'
// exposing the context 

createRoot(document.getElementById('root')).render(
  <BioContextProvider>
  {/* <AuthContextProvider> */}
 {/* <ThemeContextProvider> */}
      <App />
{/* </ThemeContextProvider> */}
  {/* </AuthContextProvider> */}
  </BioContextProvider>
)
