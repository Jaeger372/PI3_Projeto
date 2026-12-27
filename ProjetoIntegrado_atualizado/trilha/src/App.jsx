import { Routes, Route } from 'react-router-dom'
import { ToastProvider } from './components/Toast.jsx'
import Landing from './pages/Landing.jsx'
import Plan from './pages/Plan.jsx'
import MyPlans from './pages/MyPlans.jsx'

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/planos" element={<MyPlans />} />
        <Route path="/plano/:id" element={<Plan />} />
        <Route path="*" element={<Landing />} />
      </Routes>
    </ToastProvider>
  )
}
