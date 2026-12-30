import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import { FaQuoteLeft } from "react-icons/fa";

const TeamCard = ({ image, quote, name, role, link = "/about", ctaLabel = "READ MORE" }) => {
	return (
		<article className="w-full max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
			{/* Left Column: Portrait Image */}
			<div className="md:col-span-5 flex justify-center md:justify-end">
				<div className="w-full max-w-sm aspect-4/5 overflow-hidden">
					<img
						src={image}
						alt={name}
						className="w-full h-full object-cover object-top grayscale"
					/>
				</div>
			</div>

			{/* Right Column: Quote, Author Details & Link */}
			<div className="md:col-span-7 flex flex-col justify-center gap-6">
				<FaQuoteLeft className="text-4xl md:text-5xl opacity-80 text-amberr" />

				<blockquote className="text-2xl md:text-3xl lg:text-4xl leading-snug font-serif text-gray-800">
					{quote}”
				</blockquote>

				<div className="space-y-1 pt-2">
					<h3 className="text-sm md:text-base font-bold">{name}</h3>
					<p className="text-xs md:text-sm opacity-75">{role}</p>
				</div>

				<div className="pt-1">
					<Link
						to={link}
						className="group inline-flex items-center gap-2 text-xs md:text-sm font-bold tracking-wider uppercase hover:opacity-70 transition-opacity"
					>
						<span>{ctaLabel}</span>
						<FaArrowRight className="text-sm text-amber-500 transition-transform duration-200 group-hover:translate-x-1" />
					</Link>
				</div>
			</div>
		</article>
	)
}
export default TeamCard
