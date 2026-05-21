import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import MintPage from './pages/MintPage'
import GalleryPage from './pages/GalleryPage'
import HowItWorksPage from './pages/HowItWorksPage'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/collect' element={<MintPage />} />
        <Route path='/gallery' element={<GalleryPage />} />
        <Route path='/how-it-works' element={<HowItWorksPage />} />
      </Routes>
    </BrowserRouter>
  )
}
