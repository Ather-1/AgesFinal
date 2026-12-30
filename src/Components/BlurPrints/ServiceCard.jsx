import { Link } from "react-router-dom";

const ServiceCard = ({ id, Heading, list = [], to = "/services" }) => {
	const ServicesList = list.slice(0, 7);


	return (
		<article className="bg-white border border-gray-300 shadow-lg hover:shadow-2xl rounded-xl overflow-hidden">
			<div className="flex flex-col items-start gap-3 mb-3">
				<div className="w-full bg-gray-950 text-white p-3">
					<h3 className="w-full text-xl font-semibold tracking-wide border-l-3 border-org pl-3 " >{Heading}</h3>
				</div>

				
				<ul className="flex flex-col gap-1 p-2 ">
					{ServicesList.map((item, index) => (
						<li className="flex items-center gap-2 text-sm font-semibold tracking-wide"
							key={`${id}-${index}`}><span className="text-sm font-bold text-org">&#10004;</span> {item}</li>
					))}
				</ul>
			</div>

			<div className="text-center bg-gray-950 p-3 text-md font-semibold tracking-wide text-white m-2 rounded-md hover:bg-org hover:text-black">
				<Link to={to} className="">View Detail</Link>
			</div>
		</article>
	)
}

export default ServiceCard
