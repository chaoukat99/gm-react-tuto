import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import OnboardingQuestions from './Onbaeding.jsx'
import JSX from './JSX.jsx'
import Decison from './Decison.jsx'
import Shop from './Shop.jsx'
import ListEmails from './ListEmails.jsx'
import Container from './Container.jsx'
import ParentAlert from './ParentAlert.jsx'
import ParentCardProduct from './components/ParentCardProduct.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ParentCardProduct />
  </StrictMode>,
)
