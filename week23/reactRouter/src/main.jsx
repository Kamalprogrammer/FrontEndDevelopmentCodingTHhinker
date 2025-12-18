// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' //importing and rapping  app from BrouwserRouter 
import './index.css'
import App from './App.jsx'
import AuthContextProvider from './context/AuthContext.jsx'
// consuming the context 

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthContextProvider>
      <App />
    </AuthContextProvider>
  </BrowserRouter>,
)
