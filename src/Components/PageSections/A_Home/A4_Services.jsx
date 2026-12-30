import { ServicesData } from "../../../SiteData/ServicesData"
import ServiceCard from "../../BlurPrints/ServiceCard"


const A4_Services = () => {
  return (
	<section className="LRP flex flex-col gap-6">
		<div className="flex flex-col gap-1 p-2">
			<h2 className="text-4xl font-bold text-gray-800 border-l-4 border-org pl-2">Our Services</h2>
			<p className="text-sm font-semibold tracking-wide text-gray-500">comprehensive engineering consultancy through expert planning, innovative design, and reliable project management and construction supervision for projects of every scale.</p>
		</div>
		<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
			{ServicesData.map((services) => (
				<ServiceCard 
					key={services.id}
					id={services.id}
					Heading={services.Heading}
					list={services.list} />
			))}
		</div>
	</section>
  )
}

export default A4_Services
