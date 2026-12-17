
import {useState} from 'react'
import Banner from '../components/Banner'
import Contact from '../sections/ContactSection'

export default function ContactPage(){

  const [industry,setIndustry] = useState('')

  return (
    <>
      <Banner
        photo="riverside"
        tag="Contact"
        title="What would you like to grow?"
      />

      <div data-aos="fade-up">
        <Contact
          industry={industry}
          setIndustry={setIndustry}
        />
      </div>

    </>
  )
}
