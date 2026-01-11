import { Methodology } from './methodology'
import { Focus } from './focus'
import { Technologies } from './technologies'
// import { ResponseTime } from './response-time' // Removed
// import { Contact } from './contact'             // Removed
import { Services } from './services'

export function AboutUs() {
  return (
    <section 
      id="about-us" 
      className="py-32 px-6 md:px-12 lg:px-16"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* The grid is 1 column, then 2 columns, then 3 columns */}
        <div className="grid grid-cols-1 min-[907px]:grid-cols-2 min-[1390px]:grid-cols-3 gap-6 auto-rows-fr">
          
          {/* Methodology: Needs to be the 3rd item overall */}
          {/* Changed min-[1390px]:col-span-1 to min-[1390px]:col-start-1 on large screens to center the next two divs */}
          <div className="bento-square order-3 min-[1390px]:col-start-1"> 
            <Methodology />
          </div>
          
          {/* Focus: Needs to be the 4th item overall */}
          {/* Added min-[1390px]:col-span-2 on large screens to center the last two divs */}
          <div className="order-4 min-[1390px]:col-span-2"> 
            <Focus />
          </div>
          
          {/* Technologies: Needs to be the 2nd item overall (but 3rd in the row visually) */}
          <div className="bento-square order-2">
            <Technologies />
          </div>

          {/* Response Time + Contact: REMOVED */}
          {/* The section below has been removed to reduce clutter and the number of columns */}
          {/*
          <div className="flex flex-col gap-6 order-5">
            <div>
              <ResponseTime />
            </div>
            <div className="bento-square">
              <Contact />
            </div>
          </div>
          */}

          {/* Services: Needs to be the 1st item overall, and span 2 columns on larger screens */}
          <div className="bento-square min-[907px]:col-span-2 min-[1390px]:col-span-2 order-1">
            <Services />
          </div>
        </div>
      </div>
    </section>
  )
}