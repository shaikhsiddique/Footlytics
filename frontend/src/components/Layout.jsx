import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="fixed inset-0 -z-20 bg-stadium-night bg-cover bg-center bg-no-repeat" aria-hidden="true" />
      <div
        className="fixed inset-0 -z-10 bg-gradient-to-b from-paper/92 via-paper/88 to-paper-deep/95"
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 -z-10 bg-gradient-to-tr from-pitch/10 via-transparent to-stamp/8 pointer-events-none"
        aria-hidden="true"
      />

      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}
