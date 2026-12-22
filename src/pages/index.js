import Link from 'src/common/components/link/Link'
import { PageSeo } from '@/common/components/seo/SEO'
import Tag from 'src/components/Tag'
import LandingPage from 'src/components/LandingPage'
import Title from 'src/ui/Title'
import siteMetadata from '@/data/siteMetadata'
import { getAllFilesFrontMatter } from 'src/modules/mdx/mdx'

import projectsData from '@/data/projectsData'

import tw, { styled } from 'twin.macro'
import Card from 'src/components/Card'
import SectionContainer from 'src/components/SectionContainer'

const MAX_DISPLAY = 5
const postDateTemplate = { year: 'numeric', month: 'long', day: 'numeric' }
const Divider = styled.div(() => [tw`divide-y divide-gray-700 dark:divide-gray-700`])
const Header = styled.div(() => [tw`pt-6 pb-8 space-y-2 md:space-y-5`])
const Label = styled.h2(() => [tw`text-red-400 text-xl`])

const Description = styled.p(() => [
  tw`text-xl font-serif leading-7 text-gray-500 dark:text-gray-400`,
])

const Circle = styled.div(() => [
  tw`absolute rounded-full bg-red-400 m-auto h-60 w-60 mix-blend-color-dodge`,
])

export async function getStaticProps() {
  const posts = await getAllFilesFrontMatter('blog')

  return { props: { posts } }
}

export default function Home({ posts }) {
  return (
    <>
      <PageSeo
        title={siteMetadata.title}
        description={siteMetadata.description}
        url={siteMetadata.siteUrl}
      />
      <SectionContainer>
        <LandingPage />
      </SectionContainer>

      <SectionContainer>
        <div className="flex flex-wrap lg:space-x-8">
          <div className="flex flex-col lg:w-5/12 xl:w-4/12 mb-20 ">
            {/* <div className="w-8/12 md:w-5/12 xl:w-3/12 pb-20"> */}
            <Title>Latest</Title>
            <ul className="inline-grid md:grid-cols-2 lg:grid-cols-1 gap-4">
              {!posts.length && 'No posts found.'}
              {posts.slice(0, MAX_DISPLAY).map((frontMatter) => {
                const { slug, date, title, summary, tags } = frontMatter
                return (
                  <li key={slug}>
                    <div>
                      <Card title={title} href={slug} />
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="flex-1 mb-20">
            <Title>Projects</Title>
            <div className="grid xl:grid-cols-2 gap-4">
              {projectsData.map((d) => (
                <Card
                  key={d.title}
                  title={d.title}
                  description={d.description}
                  imgSrc={d.imgSrc}
                  href={d.href}
                />
              ))}
            </div>
          </div>
        </div>
      </SectionContainer>

      {/* <SectionContainer>
        <Title>Library</Title>
      </SectionContainer> */}
    </>
  )
}
