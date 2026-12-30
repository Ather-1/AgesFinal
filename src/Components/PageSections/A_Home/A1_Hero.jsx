import { useState, useEffect } from 'react'
import { HeroData } from "../../../SiteData/HeroData.js"




import IMG1 from '../../../assets/HomeImages/DS3.jpg'

const A1_Hero = () => {
	const [activeIndex, setActiveIndex] = useState(0);
	useEffect(() => {
		const interval = setInterval(() => {
			setActiveIndex((prev) => (prev + 1) % HeroData.length);
		}, 5000);
		return () => clearInterval(interval);
	}, []);
	const CurrentData = HeroData[activeIndex];

	return (
		<section className='w-full h-[70vh]'>
			<main className='relative w-full h-full'>
				
				<div className='w-full h-full overflow-hidden'>
					<img src={CurrentData.image} alt={CurrentData.heading} className='w-full h-full object-cover' />
				</div>

				<div className='absolute inset-0 z-10 bg-black/30'></div>


				<div className='absolute left-0 bottom-0 z-20 p-2.5 bg-gray-400/50 border border-gray-600 rounded-[0_6px_0_0]'>
					<h1 className='text-3xl md:text-3xl font-bold tracking-wide text-gray-900'>
						{CurrentData.heading} | <span className='text-org'>{CurrentData.Scale}</span>
					</h1>
				</div>

			</main>
		</section>
	)
}

export default A1_Hero
