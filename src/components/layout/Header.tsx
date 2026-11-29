import { Link, NavLink } from 'react-router'

const NAV_ITEMS = [
  { to: '/', label: '도서 검색' },
  { to: '/wishlist', label: '내가 찜한 책' },
]

function Header() {
  return (
    <header className="flex flex-col items-center gap-4 bg-white px-4 py-4 md:grid md:h-20 md:grid-cols-[1fr_auto_1fr] md:gap-0 md:px-10 md:py-0 xl:px-40">
      <Link
        to="/"
        className="text-title3 text-text-primary md:justify-self-start md:text-title1"
      >
        CERTICOS BOOKS
      </Link>

      <nav>
        <ul className="flex gap-8 md:gap-14">
          {NAV_ITEMS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                className={({ isActive }) =>
                  `block border-b pb-1 text-caption text-text-primary md:text-body1 ${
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
