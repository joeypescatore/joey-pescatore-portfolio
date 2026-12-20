import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation, useNavigate, useParams } from 'react-router-dom'
import { bind } from 'cuelume'
import { PostPage } from './components/PostPage'
import { EventualPage } from './components/EventualPage'
import { WavformPage } from './components/WavformPage'
import { NotFound } from './components/NotFound'
import { VideoLanding } from './components/VideoLanding'
import { WorkPage, WritingPage, InformationPage } from './components/InnerPages'
import { posts } from './data/posts'
import { trackPageView } from './utils/trackPageView'
import './App.css'

// The whole site: the video home, Work (which opens the case studies),
// Writing (which opens each article) and Information. Nothing else is routed.

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    trackPageView(pathname)
  }, [pathname])
  return null
}

function EventualRoute() {
  const navigate = useNavigate()
  return <EventualPage onBack={() => navigate('/work')} />
}

function WavformRoute() {
  const navigate = useNavigate()
  return <WavformPage onBack={() => navigate('/work')} />
}

function PostRoute() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const post = posts.find((p) => p.slug === slug)
  if (!post) return <NotFound />
  return <PostPage post={post} onBack={() => navigate('/writing')} />
}

function App() {
  useEffect(() => {
    bind()
  }, [])

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<VideoLanding />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/writing" element={<WritingPage />} />
        <Route path="/information" element={<InformationPage />} />
        <Route path="/eventual" element={<EventualRoute />} />
        <Route path="/wavform" element={<WavformRoute />} />
        <Route path="/writing/:slug" element={<PostRoute />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
