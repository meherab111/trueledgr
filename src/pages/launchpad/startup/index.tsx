import FoundersRegretStartups from './components/FoundersRegretStartups.tsx';
import EasiestWayStartups from './components/EasiestWayStartups.tsx';
import LaunchpadFinanceStartups from './components/LaunchpadFinanceStartups.tsx';
import FoundersTrust from './components/FoundersTrust.tsx';
import WhatYouGet from './components/WhatYouGet.tsx';
import LeastOfProblems from './components/LeastOfProblems.tsx';
import StartupsHome from './components/StartupsHome.tsx';
import AskedQuestionsStartup from './components/AskedQuestionsStartup.tsx';
import StartupWorks from './components/StartupWorks.tsx';
import TestimonialsSection from '../../../components/shared/sections/home/TestimonialsSection.tsx';
import SoftwareExpertiseSection from '../../../components/shared/sections/home/SoftwareExpertiseSection.tsx';
import StopWorryingSection from '../../../components/shared/sections/home/StopWorryingSection.tsx';
import LatestBlogSection from '../../../components/shared/sections/about/LatestBlogSection.tsx';
import PricingStartup from './components/PricingStartup.tsx';

const LaunchpadStartup = () => {
	return (
		<>
			<StartupsHome />
			<FoundersRegretStartups />
			<EasiestWayStartups />
			<LaunchpadFinanceStartups />
			<FoundersTrust />
			<WhatYouGet />
			<PricingStartup />
			<LeastOfProblems />
			<SoftwareExpertiseSection />
			<StartupWorks />
			<TestimonialsSection />
			<StopWorryingSection />
			<LatestBlogSection />
			<AskedQuestionsStartup />
		</>
	);
};

export default LaunchpadStartup;
