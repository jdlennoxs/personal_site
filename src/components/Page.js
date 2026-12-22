import Footer from '@/common/components/footer/Footer'
import NavBar from '@/common/components/header/NavBar'

const Page = ({ children }) => {
  return (
    <div className="flex flex-col justify-between h-screen">
      <NavBar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

export default Page
