import { Methodology } from '../about-us/methodology'
import { Focus } from '../about-us/focus'
import { Technologies } from '../about-us/technologies'
import { ServicesMobile } from './services-mobile'

export function AboutUsMobile() {
  return (
    <section 
      id="about-us-mobile" 
      className="w-full px-2.5 mt-12 py-32"
    >
      <div className="bento-square w-full">
        <ServicesMobile />
      </div>
      
      <div className="w-full mt-6">
        <Focus />
      </div>
      
      <div className="bento-square w-full mt-6">
        <Technologies />
      </div>

      <div className="bento-square w-full mt-6">
        <Methodology />
      </div>  

    </section>
  )
}