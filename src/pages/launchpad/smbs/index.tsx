import SmbsHome from './components/SmbsHome.tsx';
import FoundersRegretSmbs from './components/FoundersRegretSmbs.tsx';
import EasiestWaySmbs from './components/EasiestWaySmbs.tsx';
import LaunchpadFinanceSmbs from './components/LaunchpadFinanceSmbs.tsx';
import FoundersTrust from '../startup/components/FoundersTrust.tsx';
import WhatYouGet from '../startup/components/WhatYouGet.tsx';
import LeastOfProblems from '../startup/components/LeastOfProblems.tsx';
import AskedQuestionsSmbs from './components/AskedQuestionsSmbs.tsx';
import StartupWorks from '../startup/components/StartupWorks.tsx';
import TestimonialsSection from '../../../components/shared/sections/home/TestimonialsSection.tsx';
import SoftwareExpertiseSection from '../../../components/shared/sections/home/SoftwareExpertiseSection.tsx';
import StopWorryingSection from '../../../components/shared/sections/home/StopWorryingSection.tsx';
import LatestBlogSection from '../../../components/shared/sections/about/LatestBlogSection.tsx';
import PricingSmbs from './components/PricingSmbs.tsx';

const LaunchpadSmbs = () => {
	return (
		<>
			<SmbsHome />
			<FoundersRegretSmbs />
			<EasiestWaySmbs />
			<LaunchpadFinanceSmbs />
			<FoundersTrust />
			<WhatYouGet />
			<PricingSmbs />
			<LeastOfProblems />
			<SoftwareExpertiseSection />
			<StartupWorks />
			<TestimonialsSection />
			<StopWorryingSection />
			<LatestBlogSection />
			<AskedQuestionsSmbs />
		</>
	);
};

export default LaunchpadSmbs;
