import React, { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import { HeroSkeleton } from './components/Skeleton.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const Movies = lazy(() => import('./pages/Movies.jsx'))
const MovieDetail = lazy(() => import('./pages/MovieDetail.jsx'))
const Theaters = lazy(() => import('./pages/Theaters.jsx'))
const SeatSelection = lazy(() => import('./pages/SeatSelection.jsx'))
const HallPhotos = lazy(() => import('./pages/HallPhotos.jsx'))
const Community = lazy(() => import('./pages/Community.jsx'))

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 mx-auto mb-4 border-2 border-gb-red-200 border-t-gb-red-600 rounded-full animate-spin" />
        <p className="text-gb-dark-400 font-body">Loading...</p>
      </div>
    </div>
  )
}

function NotFound() {
  const { t } = require('./context/LanguageContext.jsx').useLang()
  const { Link } = require('react-router-dom')
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-6xl font-bold text-gb-dark-900 mb-4">404</h1>
        <p className="text-gb-dark-400 mb-6">{t('not_found') || 'Page not found'}</p>
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          {t('go_home') || 'Go Home'}
        </Link>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={
            <Suspense fallback={<HeroSkeleton />}>
              <Home />
            </Suspense>
          } />
          <Route path="/movies" element={
            <Suspense fallback={<PageLoader />}>
              <Movies />
            </Suspense>
          } />
          <Route path="/movie/:id" element={
            <Suspense fallback={<PageLoader />}>
              <MovieDetail />
            </Suspense>
          } />
          <Route path="/theaters" element={
            <Suspense fallback={<PageLoader />}>
              <Theaters />
            </Suspense>
          } />
          <Route path="/theater/:theaterId/hall/:hallId/seats" element={
            <Suspense fallback={<PageLoader />}>
              <SeatSelection />
            </Suspense>
          } />
          <Route path="/theater/:theaterId/hall/:hallId/photos" element={
            <Suspense fallback={<PageLoader />}>
              <HallPhotos />
            </Suspense>
          } />
          <Route path="/community" element={
            <Suspense fallback={<PageLoader />}>
              <Community />
            </Suspense>
          } />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  )
}
