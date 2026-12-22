import Icon from './icons'
import siteMetadata from '@/data/siteMetadata'

const SocialIcons = () => (
  <div className="flex m-3 space-x-4">
    <Icon kind="github" href={siteMetadata.github} size="6" />
    <Icon kind="linkedin" href={siteMetadata.linkedin} size="6" />
  </div>
)

export default SocialIcons
