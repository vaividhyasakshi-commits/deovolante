import { useEffect, useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { pageMeta } from '../data/pages'

export default function MainLayout() {
  const { pathname, hash, search } = useLocation()
  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, search])
  useEffect(() => {
    const { title, description } = pageMeta(pathname)
    document.title = title
    document.querySelector('meta[name="description"]').content = description
    document.querySelector('meta[property="og:title"]').content = title
    document.querySelector('meta[property="og:description"]').content = description
  }, [pathname])
  return (
    <div id="top" className={pathname === '/' ? 'home-layout' : 'page-layout'}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
