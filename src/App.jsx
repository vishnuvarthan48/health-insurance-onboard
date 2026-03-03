import { Routes, Route, BrowserRouter } from 'react-router-dom'
import LandingPageScreening from './pages/landing-page/LandingPageScreening'





function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<LandingPageScreening />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App