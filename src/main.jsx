import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import OnboardingQuestions from './Onbaeding.jsx'
import JSX from './JSX.jsx'
import Decison from './Decison.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Decison />
  </StrictMode>,
)
