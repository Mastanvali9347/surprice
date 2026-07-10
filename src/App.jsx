import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import CustomCursor from './components/CustomCursor'

// Pages — lazy loaded for performance
const SplashScreen   = lazy(() => import('./pages/SplashScreen'))
const HeartUnlock    = lazy(() => import('./pages/HeartUnlock'))
const LandingPage    = lazy(() => import('./pages/LandingPage'))
const GiftDashboard  = lazy(() => import('./pages/GiftDashboard'))
const GrandFinale    = lazy(() => import('./pages/GrandFinale'))

// Gift pages
const Gift1  = lazy(() => import('./pages/gifts/Gift1'))
const Gift2  = lazy(() => import('./pages/gifts/Gift2'))
const Gift3  = lazy(() => import('./pages/gifts/Gift3'))
const Gift4  = lazy(() => import('./pages/gifts/Gift4'))
const Gift5  = lazy(() => import('./pages/gifts/Gift5'))
const Gift6  = lazy(() => import('./pages/gifts/Gift6'))
const Gift7  = lazy(() => import('./pages/gifts/Gift7'))
const Gift8  = lazy(() => import('./pages/gifts/Gift8'))
const Gift9  = lazy(() => import('./pages/gifts/Gift9'))
const Gift10 = lazy(() => import('./pages/gifts/Gift10'))
const Gift11 = lazy(() => import('./pages/gifts/Gift11'))
const Gift12 = lazy(() => import('./pages/gifts/Gift12'))
const Gift13 = lazy(() => import('./pages/gifts/Gift13'))
const Gift14 = lazy(() => import('./pages/gifts/Gift14'))
const Gift15 = lazy(() => import('./pages/gifts/Gift15'))
const Gift16 = lazy(() => import('./pages/gifts/Gift16'))
const Gift17 = lazy(() => import('./pages/gifts/Gift17'))
const Gift18 = lazy(() => import('./pages/gifts/Gift18'))
const Gift19 = lazy(() => import('./pages/gifts/Gift19'))
const Gift20 = lazy(() => import('./pages/gifts/Gift20'))
const Gift21 = lazy(() => import('./pages/gifts/Gift21'))
const Gift22 = lazy(() => import('./pages/gifts/Gift22'))

const GIFT_MAP = { 1:Gift1, 2:Gift2, 3:Gift3, 4:Gift4, 5:Gift5, 6:Gift6, 7:Gift7, 8:Gift8, 9:Gift9, 10:Gift10, 11:Gift11, 12:Gift12, 13:Gift13, 14:Gift14, 15:Gift15, 16:Gift16, 17:Gift17, 18:Gift18, 19:Gift19, 20:Gift20, 21:Gift21, 22:Gift22 }

// Page Loading fallback
function PageLoader() {
  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#050816' }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontSize:48, marginBottom:16, filter:'drop-shadow(0 0 20px #FF4DA6)' }}
          className="heartbeat">❤️</div>
        <p style={{ fontFamily:"'Cinzel',serif", fontSize:12, letterSpacing:'0.3em', color:'rgba(255,255,255,0.4)' }}>LOADING...</p>
      </div>
    </div>
  )
}

function GiftRouter({ id }) {
  const Component = GIFT_MAP[Number(id)]
  return Component ? <Component /> : null
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/"         element={<SplashScreen />} />
          <Route path="/heart"    element={<HeartUnlock />} />
          <Route path="/home"     element={<LandingPage />} />
          <Route path="/gifts"    element={<GiftDashboard />} />
          <Route path="/gift/:id" element={<GiftRoute />} />
          <Route path="/finale"   element={<GrandFinale />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}

function GiftRoute() {
  const { id } = useParams()
  return <GiftRouter id={id} />
}

import { useParams } from 'react-router-dom'

export default function App() {
  return (
    <BrowserRouter>
      <CustomCursor />
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
