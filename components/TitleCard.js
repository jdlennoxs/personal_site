import tw, { styled, theme } from 'twin.macro'
import Link from '@/components/Link'

const CardLink = styled(Link)(() => [
  `&:hover {
      ${TextContainer}:before{
      transition-duration: .2s;
      transform: scaleX(1);
      background: ${theme`colors.gray.300`};
      }
    }`,
])

const TextContainer = styled.div(() => [
  tw`relative flex flex-col min-w-0 break-words w-full mb-6 shadow rounded-b-lg dark:bg-gray-700`,
  `
  &:before {
  display: block;
  content: "";
  left: 0;
  right: 0;
  top: -30px;
  height: 2px;
  background: ${theme`colors.gray.300`};
  transform: scaleX(0);
  transform-origin: 0 0;
  transition: all .4s;
  }
  
  `,
])

const TitleCard = ({ title, description, href }) => {
  return (
    <div className="w-10/12 md:w-6/12 lg:w-4/12 md:px-4 mx-auto">
      <CardLink href={href} aria-label={`Link to ${title}`}>
        {/* <div class="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow rounded-lg bg-white"> */}
        <TextContainer>
          <blockquote className="relative p-4">
            <h4 className="text-lg font-bold">{title}</h4>
            <p className="text-md font-serif font-light mt-2">{description}</p>
          </blockquote>
        </TextContainer>
        {/* </div> */}
      </CardLink>
    </div>
  )
}

export default TitleCard
