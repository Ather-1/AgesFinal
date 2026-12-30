import Hero from '../Components/PageSections/A_Home/A1_Hero'
import Sectors from '../Components/PageSections/A_Home/A2_Sectors'
import AboutSection from '../Components/PageSections/A_Home/A3_About'
import SrvSection from '../Components/PageSections/A_Home/A4_Services'
import PrjSection from '../Components/PageSections/A_Home/A5_Projects'
import TestimonialSection from "../Components/PageSections/A_Home/A6_Testimonial"

const Home = () => {
  return (
	<div>
		<Hero />
		<AboutSection />
		<Sectors />
		<SrvSection />
		<PrjSection />
		<TestimonialSection />

	</div>
  )
}

export default Home
