import Image from 'next/image'
import tw, { styled, theme } from 'twin.macro'
import Link from '@/components/Link'

const Card = ({ title, description, imgSrc, href }) => {
  return (
    <div className="w-10/12 md:w-6/12 lg:w-4/12 px-12 md:px-4 mr-auto ml-auto -mt-32">
      <Link href={href} aria-label={`Link to ${title}`}>
        <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded-lg bg-white">
          <Image alt="..." src={imgSrc} class="w-full align-middle rounded-t-lg" />
          <blockquote className="relative p-8 mb-4">
            <svg
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 583 95"
              className="absolute left-0 w-full block"
              style={{ height: '95px', top: '-94px' }}
            >
              <polygon points="-30,95 583,95 583,65" className="text-white fill-current"></polygon>
            </svg>
            <h4 className="text-xl font-bold">{title}</h4>
            <p className="text-md font-serif font-light mt-2">{description}</p>
          </blockquote>
        </div>
      </Link>
    </div>
  )
}

export default Card
