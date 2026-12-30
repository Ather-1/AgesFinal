import { SectorData } from "../../../SiteData/SectorData"



const A2_Sectors = () => {
	return (
		<section className="w-full py-8">
		<div className="grid grid-cols-1 md:grid-cols-6">
			
			{SectorData.map((item, index) => {
				const spanClass = index < 2 ? "md:col-span-3" : "md:col-span-2";

				return (
					<div className={`${spanClass} relative h-64 overflow-hidden border border-gray-500`} key={item.id}>
						<img src={item.image} alt={item.Text} className="w-full h-full object-cover" />
						<div className="absolute inset-0 z-10 bg-gray-950/30"></div>
						<div className="absolute inset-0 z-20 flex items-end justify-center py-2">
							<h3 className="text-xl font-medium text-white tracking-wider">{item.Text}</h3>
						</div>
					</div>
				);
			})}

		</div>
		</section>
	);
};
export default A2_Sectors
