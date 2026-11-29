import { Outlet } from 'react-router'
import Header from './Header'

function Layout() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-240 px-4 py-20">
        <Outlet />
      </main>
    </>
  )
}

export default Layout
