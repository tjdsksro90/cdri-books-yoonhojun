import { Outlet } from 'react-router'
import Header from './Header'

function Layout() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-240 px-4 pt-10 pb-20 md:pt-27">
        <Outlet />
      </main>
    </>
  )
}

export default Layout
