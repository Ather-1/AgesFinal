import { useState } from "react";
import { TestimonialsData } from "../../../SiteData/TestimonialData.js";
import TestimonialCard from "../../BlurPrints/TeamCard.jsx";
import TestimonialNavCard from "../../BlurPrints/TeamNav.jsx";

const A6_Testimonial = () => {
	const [activeIndex, setActiveIndex] = useState(0);
	const current = TestimonialsData[activeIndex];

	return (
		<section className="LRP flex flex-col gap-2">

			<div className="flex items-center gap-6 w-full">
				<h2 className="text-4xl font-bold text-gray-800 border-l-4 border-org pl-2">Founding Members</h2>
				<div className="flex-1 h-px bg-current opacity-25" />
			</div>


			<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
				{/* Part 1: Active Testimonial Display */}
				<div className="lg:col-span-9">
					<TestimonialCard
						image={current.image}
						quote={current.quote}
						name={current.name}
						role={current.role}
						link={`/founding-Member/${current.id}`}
						ctaLabel="READ MORE"
					/>
				</div>

				{/* Part 2: Scrollable Side-Nav List (7 Members) */}
				<div className="lg:col-span-3 max-h-[520px] overflow-y-auto border-t border-b border-gray-300">
					{TestimonialsData.map((person, index) => (
						<TestimonialNavCard
							key={person.id}
							item={person}
							isActive={index === activeIndex}
							onClick={() => setActiveIndex(index)}
						/>
					))}
				</div>
			</div>
		</section>
	);
};

export default A6_Testimonial;