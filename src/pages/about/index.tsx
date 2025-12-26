import AboutImage from './components/AboutImage.tsx';
import OurValues from './components/OurValues.tsx';
import OurTeam from './components/OurTeam.tsx';
import OurCompany from './components/OurCompany.tsx';
import Capabilities from './components/Capabilities.tsx';
import FoundingTeam from './components/FoundingTeam.tsx';
import TestimonialsSection from '../../components/shared/sections/home/TestimonialsSection.tsx';
import SoftwareExpertiseSection from '../../components/shared/sections/home/SoftwareExpertiseSection.tsx';
import StopWorryingSection from '../../components/shared/sections/home/StopWorryingSection.tsx';
import LatestBlogSection from '../../components/shared/sections/about/LatestBlogSection.tsx';

const About = () => {
	return (
		<>
			<AboutImage />
			<OurCompany />
			<OurValues />
			<OurTeam />
			<Capabilities />
			<FoundingTeam />
			<SoftwareExpertiseSection />
			<TestimonialsSection />
			<StopWorryingSection />
			<LatestBlogSection />
		</>
	);
};

export default About;
