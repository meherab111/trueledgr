import StoneArchitects from './components/StoneArchitects.tsx';
import CleanBooksArchitects from './components/CleanBooksArchitects.tsx';
import ArchitectsDoing from './components/ArchitectsDoing.tsx';
import BetterWayArchitects from './components/BetterWayArchitects.tsx';
import WhatYouGetArchitects from './components/WhatYouGetArchitects.tsx';
import PricingSection from '../../../components/shared/sections/industry/PricingSection.tsx';
import OutsourceArchitects from './components/OutsourceArchitects.tsx';
import FinancialNeedsSection from '../../../components/shared/sections/industry/FinancialNeedsSection.tsx';
import AskedQuestionsArchitects from './components/AskedQuestionsArchitects.tsx';
import ArchitectsWorks from './components/ArchitectsWork.tsx';
import TestimonialsSection from '../../../components/shared/sections/home/TestimonialsSection.tsx';
import SoftwareExpertiseSection from '../../../components/shared/sections/home/SoftwareExpertiseSection.tsx';
import StopWorryingSection from '../../../components/shared/sections/home/StopWorryingSection.tsx';
import LatestBlogSection from '../../../components/shared/sections/about/LatestBlogSection.tsx';

const Architects = () => {
	return (
		<>
			<StoneArchitects />
			<CleanBooksArchitects />
			<ArchitectsDoing />
			<BetterWayArchitects />
			<WhatYouGetArchitects />
			<PricingSection />
			<ArchitectsWorks />
			<OutsourceArchitects />
			<FinancialNeedsSection />
			<SoftwareExpertiseSection />
			<TestimonialsSection />
			<StopWorryingSection />
			<LatestBlogSection />
			<AskedQuestionsArchitects />
		</>
	)
}

export default Architects