import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PostContextProvider } from './components/PostContext/PostContext.jsx' // استدعاء الكونتكست
import { TokenContextProvider } from './Context/TokenContext.jsx'
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById('root')).render(
  <TokenContextProvider>
    <StrictMode>
    <PostContextProvider>
      <App />
    </PostContextProvider>
    <Toaster position="top-center" reverseOrder={false}/>
    </StrictMode>
  </TokenContextProvider>
)