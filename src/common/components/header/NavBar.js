import { useRouter } from 'next/router'
import search from '@iconify/icons-la/search'
import { Icon } from '@iconify/react'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'

import Link from '../link/Link'
import MobileNav from './MobileNav'
import ThemeSwitch from '../../../components/ThemeSwitch'

const NavBar = () => {
  const router = useRouter()
  return (
    <header className="py-8 border-gray-200">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between">
          <div>
            <Link href="/" aria-label="Tailwind CSS Blog">
              <div className="flex items-center justify-between">
                {typeof siteMetadata.headerTitle === 'string' ? (
                  <div className="hidden h-6 font-sans text-dark sm:block">
                    {siteMetadata.headerTitle}
                  </div>
                ) : (
                  siteMetadata.headerTitle
                )}
              </div>
            </Link>
          </div>
          <div className="flex items-center text-base leading-5">
            <div className="flex-1 flex items-center justify-center sm:items-stretch sm:justify-start">
              <div className="hidden sm:block">
                {headerNavLinks.map((link) => (
                  <>
                    <Link
                      className="p-1 text-dark sm:p-2 dark:text-gray-100 tracking-wide transition-all duration-300`,
  tw`hover:(text-highlight) transition duration-500 ease-in-out"
                      key={link.title}
                      href={link.href}
                    >
                      {link.title}
                    </Link>
                  </>
                ))}
              </div>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
              <button className="p-1 mr-1 rounded-full text-gray-700 hover:text-gray-800 border focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
                <span className="sr-only">Search</span>
                <Icon icon={search} height="1em" />
              </button>
            </div>
            <ThemeSwitch />
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  )
}

export default NavBar
