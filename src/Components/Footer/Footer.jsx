import { Link } from "react-router-dom"
import { TiSocialFacebook, TiSocialLinkedin, TiSocialTwitter } from "react-icons/ti";
import { FaXTwitter } from "react-icons/fa6";
import LOGO from "../../assets/SIteLogo/AgesLogo.png";
import {HeroData} from "../../SiteData/HeroData"





const Footer = () => {

	const pages = [
		{ label: "Home", path: "/" },
		{ label: "About", path: "/about" },
		{ label: "Services", path: "/services" },
		{ label: "Projects", path: "/projects" },
		{ label: "Contact", path: "/contact" },
	];

	return (
		<footer >
			<section className='flex flex-col gap-1 border-t border-gray-300'>

				<div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
					<div className="md:col-span-2 flex flex-col gap-4">
						<img src={LOGO} alt="Consultants AGES" className="w-42" />

						<p className="text-sm font-medium border-l-4 pl-2 text-gray-700 border-gray-700">
							AGES Consultants is a professional registered engineering firm staffed
							and organized to provide multi-disciplinary engineering consulting
							services. The name AGES is an abbreviation for “Al-Kasib Group of
							Engineering Services”.
						</p>
					</div>

					<div className="md:col-span-1 border-l border-gray-300 flex flex-col gap-1 items-center text-center">
						<h3 className="text-md font-semibold tracking-wide">Site Pages</h3>
						<ul className="space-y-1 text-sm text-gray-700">
							{pages.map((page) => (
								<li key={page.path}>
									<Link
										to={page.path}
										className="hover:text-[#0e2a5c] hover:underline underline-offset-4 transition-colors"
									>
										{page.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div className="md:col-span-1 border-l border-gray-300 flex flex-col gap-1 items-center text-center">
						<h3 className="text-md font-semibold tracking-wide">Site Pages</h3>
						<ul className="space-y-2.5 text-sm text-gray-700">
							{HeroData.map((project, index) => (
								<li key={project.id ?? index}>
									<Link
										to={
											project.id
												? `/project/${project.id}`
												: "/projects"
										}
										className="hover:text-[#0e2a5c] hover:underline underline-offset-4 transition-colors"
									>
										{project.heading}
									</Link>
								</li>
							))}
						</ul>

					</div>

				</div>


				<div className="grid grid-cols-3 items-center justify-center px-6 py-3 border-t border-gray-300">
					<div className="flex items-center justify-start gap-2 text-sm font-semibold tracking-wide text-gray-800">
						<Link>Terms & Conditions</Link>
						<Link>Privacy Policy</Link>
					</div>
					<p className="text-center text-sm font-bold tracking-wide text-gray-800">© 1999-2026 AGES Consultants.</p>

					<div className="flex items-center justify-end gap-3">
						<TiSocialFacebook className="text-2xl rounded-full border p-0.5" />
						<TiSocialLinkedin className="text-2xl rounded-full border p-0.5" />
						<FaXTwitter className="text-2xl rounded-full border p-0.5" />
					</div>

				</div>
			</section>
		</footer>
	)
}

export default Footer
