import StoneDistributors from './components/StoneDistributors.tsx';
import DistributorsDoing from './components/DistributorsDoing.tsx';
import BetterWayDistributors from './components/BetterWayDistributors.tsx';
import WhatYouGetDistributors from './components/WhatYouGetDistributors.tsx';
import DistributorsWorks from './components/DistributorsWorks.tsx';
import CleanBooksDistributors from './components/CleanBooksDistributors.tsx';
import OutsourceDistributors from './components/OutsourceDistributors.tsx';
import AskedQuestionsDistributors from './components/AskedQuestionsDistributors.tsx';
import PricingSection from '../../../components/shared/sections/industry/PricingSection.tsx';
import FinancialNeedsSection from '../../../components/shared/sections/industry/FinancialNeedsSection.tsx';
import TestimonialsSection from '../../../components/shared/sections/home/TestimonialsSection.tsx';
import SoftwareExpertiseSection from '../../../components/shared/sections/home/SoftwareExpertiseSection.tsx';
import StopWorryingSection from '../../../components/shared/sections/home/StopWorryingSection.tsx';
import LatestBlogSection from '../../../components/shared/sections/about/LatestBlogSection.tsx';

const Distributors = () => {
	return (
		<>
			<StoneDistributors />
			<CleanBooksDistributors />
			<DistributorsDoing />
			<BetterWayDistributors />
			<WhatYouGetDistributors />
			<PricingSection />
			<DistributorsWorks />
			<OutsourceDistributors	/>
			<FinancialNeedsSection />
			<SoftwareExpertiseSection />
			<TestimonialsSection />
			<StopWorryingSection />
			<LatestBlogSection />
			<AskedQuestionsDistributors />
		</>
	);
};

export default Distributors;
