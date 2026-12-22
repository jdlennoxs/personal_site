import siteMetadata from '@/data/siteMetadata'
import SocialIcons from '@/common/components/social-icons/SocialIcons'
import Image from '@/common/components/image/Image'
import { PageSeo } from '@/common/components/seo/SEO'
import Title from 'src/ui/Title'

export default function About() {
  return (
    <>
      <PageSeo
        title={`About - ${siteMetadata.author}`}
        description={`About me - ${siteMetadata.author}`}
        url={`${siteMetadata.siteUrl}/about`}
      />
      <div className="divide-y">
        <div className="pt-6 pb-8 space-y-2 md:space-y-5">
          <Title>About</Title>
        </div>
        <div className="items-start space-y-2 xl:grid xl:grid-cols-3 xl:gap-x-8 xl:space-y-0">
          <div className="flex flex-col items-center pt-8 space-x-2">
            <Image
              src={siteMetadata.image}
              alt="avatar"
              width="192px"
              height="192px"
              className="w-48 h-48 rounded-full"
            />
            <h3 className="pt-4 pb-2 text-2xl font-bold leading-8 tracking-tight">
              {siteMetadata.author}
            </h3>
            <div className="text-gray-500 dark:text-gray-400">Creative web developer</div>
            <div className="text-gray-500 dark:text-gray-400">Moneyhub</div>
            <SocialIcons />
          </div>
          <div className="pt-8 pb-8 prose dark:prose-dark max-w-none xl:col-span-2">
            <p>A product focused web developer.</p>
            <p>I am interested in game development.</p>
            <p>I also do other things.</p>
          </div>
        </div>
      </div>
    </>
  )
}
