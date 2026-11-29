import { Link, NavLink } from 'react-router'

const NAV_ITEMS = [
  { to: '/', label: '도서 검색' },
  { to: '/wishlist', label: '내가 찜한 책' },
]

function Header() {
  return (
    <header className="relative flex h-20 items-center bg-white px-40">
      <Link to="/" className="text-title1 text-text-primary">
        CERTICOS BOOKS
      </Link>

      <nav className="absolute left-1/2 -translate-x-1/2">
        <ul className="flex gap-14">
          {NAV_ITEMS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                className={({ isActive }) =>
                  `block border-b pb-1 text-body1 text-text-primary ${
                    isActive ? 'border-primary' : 'border-transparent'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
