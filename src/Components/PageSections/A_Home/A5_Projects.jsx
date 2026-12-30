import { PrjData } from '../../../SiteData/ProjectsData.js'
import PrjCARD from '../../BlurPrints/ProjectCard.jsx'
import { useState } from 'react'

const A5_Projects = () => {
	const [activeIndex, setActiveIndex] = useState(0);

	return (
		<section className='LRP'>
			<div className='space-y-5'>
				<div className="flex flex-col gap-1 p-2">
					<h2 className="text-4xl font-bold text-gray-800 border-l-4 border-org pl-2">Our Projects</h2>
					<p className="text-sm font-semibold tracking-wide text-gray-500">comprehensive engineering consultancy through expert planning, innovative design, and reliable project management and construction supervision for projects of every scale.</p>
				</div>

				<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3'>
					{PrjData.map((item, index) => {
						const isActive = index === activeIndex;
						return (
							<button
								key={item.id}
								type='button'
								onClick={() => setActiveIndex(index)}
								className={`px-4 py-3 rounded-lg border text-sm font-semibold transition-all duration-300 cursor-pointer bg-white ${isActive
									? "border-current opacity-100 scale-[1.01]"
									: "border-gray-300 opacity-65 hover:opacity-100"
									}`}
							>
								{item.btn}
							</button>
						);
					})}
				</div>

				<div className="hidden lg:flex gap-3 items-stretch min-h-[440px]">
					{PrjData.map((item, index) => {
						const isActive = index === activeIndex;

						if (isActive) {
							return (
								<div
									key={item.id}
									className="flex-1 min-w-0 transition-all duration-500 flex"
								>
									<PrjCARD item={item} catLabel='View All Projects' />
								</div>
							)
						}

						return (
							<button key={item.id}
								type='button'
								onClick={() => setActiveIndex(index)}
								aria-label={`View ${item.btn}`}
								className="w-19 shrink-0 rounded-lg border border-gray-300 overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:w-23 opacity-80 hover:opacity-100"
							>
								<span className="py-3 text-center text-md font-semibold tracking-wider text-black">
									{item.id}
								</span>

								<div className="flex-1 w-full overflow-hidden">
									<img
										src={item.image}
										alt={item.btn}
										className="w-full h-full object-cover"
									/>
								</div>

							</button>
						)
					})}
				</div>

				<div className="block lg:hidden">
					<PrjCARD
						item={PrjData[activeIndex]}
						ctaLabel="Get in Touch"
					/>
				</div>

			</div>
		</section>
	)
}

export default A5_Projects
