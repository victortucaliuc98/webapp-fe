import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import AboutPage from './pages/AboutPage'
import BlogPage from './pages/BlogPage'
import HomePage from './pages/HomePage'
import NotFound from './pages/NotFound'
import SinglePostPage from './pages/SinglePostPage'
import NewPostPage from './pages/NewPostPage'
import UpdatePostPage from './pages/UpdatePostPage'
import LoginPage from './pages/LoginPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<AppLayout/>}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<SinglePostPage />} />
        <Route path="/new-post" element={<NewPostPage />} />
        <Route path="/update-post/:id" element={<UpdatePostPage />} />
        <Route path="/login" element={<LoginPage />} /> //piu difficile è il link meglio è
//tutto sopra il notfound altrimenti non viene trovato e quindi non viene renderizzato
        <Route path="*" element={<NotFound />} />

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
