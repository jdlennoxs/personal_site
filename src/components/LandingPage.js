import Title from 'src/ui/Title'

export default function Footer() {
  return (
    <div className="container mx-auto items-center pt-16 flex flex-wrap">
      <div className="w-full md:w-8/12 ">
        <div className="py-16 sm:pt-0">
          <Title>Creative web developer</Title>
          <p className="mt-4 leading-relaxed">
            Tailwind Starter Kit is Free and Open Source. It does not change or add any CSS to the
            already one from{' '}
            <a
              href="https://tailwindcss.com/?ref=creativetim"
              className="text-highlight"
              target="_blank"
              rel="noreferrer"
            >
              TailwindCSS
            </a>
            . It features multiple HTML elements and it comes with dynamic components for ReactJS,
            Vue and Angular.
          </p>
        </div>
      </div>
    </div>
  )
}
