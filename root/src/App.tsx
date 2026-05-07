import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'

import { Overview } from './pages/Overview'
import { SingleBlogPage } from './pages/SingleBlogPage'

function App() {


  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Overview />} />
          <Route path="/blog/:slug" element={<SingleBlogPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
