import { HashRouter, Routes, Route } from 'react-router-dom'
import Header from './Components/Header'
import About from './pages/About'
import Work from './pages/Work'
import Resume from './pages/Resume'

function App() {
  return (
    <HashRouter>
      <Header />
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/work" element={<Work />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </HashRouter>
  )
}

export default App