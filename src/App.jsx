import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Header/Navbar.jsx";
import Footer from "./Components/Footer/Footer.jsx"
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Contact from "./Pages/Contact.jsx";
import Projects from "./Pages/Projects.jsx";
import Services from "./Pages/Services.jsx";
import ProjectPage from "./Pages/ProjectPage.jsx";
import TeamMemberDetail from "./Pages/TeamMemberDetail.jsx"


const App = () => {
	return (
		<BrowserRouter>
			<Navbar />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/about" element={<About />} />
				<Route path="/contact" element={<Contact />} />
				<Route path="/projects" element={<Projects />} />
				<Route path="/services" element={<Services />} />
				<Route path="/project/:id" element={<ProjectPage />} />
				<Route path="/founding-Member/:id" element={<TeamMemberDetail />} />
			</Routes>
			<Footer />
		</BrowserRouter>
	);
};

export default App;
