import Link from 'next/link'
import kebabCase from 'src/modules/mdx/utils/kebabCase'

const Tag = ({ text }) => {
  return (
    <Link href={`/tags/${kebabCase(text)}`}>
      <a className="mr-3 text-sm font-medium font-sans text-highlight uppercase hover:text-red-600 dark:hover:text-red-400">
        {text.split(' ').join('-')}
      </a>
    </Link>
  )
}

export default Tag
