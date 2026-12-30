import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";






const ProjectCard = ({ item, catLabel = "See All Projects" }) => {
	const { id, heading, text, tags = [], link = "./project", image } = item;



	return (
		<article className="w-full h-110 rounded-lg border border-gray-300 p-2.5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
			<div className="lg:col-span-5 flex flex-col justify-between gap-6">
				<div className="space-y-3">
					<span className="block text-sm font-semibold tracking-wider opacity-70">
						{id}
					</span>

					<h3 className="text-4xl font-bold leading-tight text-gray-800">
						{heading}
					</h3>
					<p className="text-sm font-semibold tracking-wide text-gray-600">
						{text}
					</p>
					<div className="flex flex-wrap gap-2.5 pt-1">
						{tags.slice(0, 3).map((tag, index) => (
							<span
								key={`${id}-tag-${index}`}
								className="px-4 py-1 rounded-full text-sm font-semibold tracking-wide bg-gray-300 text-gray-900"
							>
								{tag}
							</span>

						))}
					</div>
				</div>

				<div className="pt-2">
					<Link
						to={link}
						className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-gray-400 font-semibold text-sm md:text-base transition-opacity hover:opacity-75"	
					>
					<span>{catLabel}</span> <FaArrowRight className="text-sm" />
					</Link>
				</div>
			</div>


			<div className="lg:col-span-7  rounded-lg overflow-hidden shadow-lg shadow-gray-400 border border-gray-400">
				<img 
					src={image} 
					alt={heading}
					className="w-full h-full object-cover"
				/>
			</div>
		</article>
	)
}

export default ProjectCard
