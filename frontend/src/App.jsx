import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Companion from './pages/Companion'
import Rewrite from './pages/Rewrite'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="companion" element={<Companion />} />
          <Route path="rewrite" element={<Rewrite />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
