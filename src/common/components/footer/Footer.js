import Link from '@/common/components/link/Link'
import siteMetadata from '@/data/siteMetadata'
import SocialIcons from '@/common/components/social-icons/SocialIcons'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white to-gray-100 w-full dark:bg-gradient-to-b dark:from-dark dark:to-dark">
      <div className="flex flex-col items-center mt-10">
        <SocialIcons />
        <div className="flex mb-2 space-x-2 text-xs text-dark dark:text-gray-400">
          <div>{siteMetadata.author}</div>
          <div className="text-highlight">{` • `}</div>
          <div>{`© ${new Date().getFullYear()}`}</div>
          <div className="text-highlight">{` • `}</div>
          <Link href="/">{siteMetadata.title}</Link>
        </div>
        <div className="mb-8 text-xs text-dark dark:text-gray-400">
          <Link href="https://github.com/timlrx/tailwind-nextjs-starter-blog">
            Built with Tailwind Nextjs Starter
          </Link>
        </div>
      </div>
    </footer>
  )
}
