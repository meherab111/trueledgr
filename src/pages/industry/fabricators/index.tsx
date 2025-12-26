import StoneFabricators from './components/StoneFabricators.tsx';
import CleanBooksFabricators from './components/CleanBooksFabricators.tsx';
import FabricatorsDoing from './components/FabricatorsDoing.tsx';
import BetterWayFabricators from './components/BetterWayFabricators.tsx';
import WhatYouGetFabricators from './components/WhatYouGetFabricators.tsx';
import PricingSection from '../../../components/shared/sections/industry/PricingSection.tsx';
import FabricatorsWorks from './components/FabricatorsWork.tsx';
import OutsourceFabricators from './components/OutsourceFabricators.tsx';
import FinancialNeedsSection from '../../../components/shared/sections/industry/FinancialNeedsSection.tsx';
import AskedQuestionsFabricators from './components/AskedQuestionsFabricators.tsx';
import TestimonialsSection from '../../../components/shared/sections/home/TestimonialsSection.tsx';
import SoftwareExpertiseSection from '../../../components/shared/sections/home/SoftwareExpertiseSection.tsx';
import LatestBlogSection from '../../../components/shared/sections/about/LatestBlogSection.tsx';
import StopWorryingSection from '../../../components/shared/sections/home/StopWorryingSection.tsx';

const Fabricators = () => {
	return (
		<>
			<StoneFabricators />
			<CleanBooksFabricators />
			<FabricatorsDoing />
			<BetterWayFabricators />
			<WhatYouGetFabricators />
			<PricingSection />
			<FabricatorsWorks />
			<OutsourceFabricators />
			<FinancialNeedsSection />
			<SoftwareExpertiseSection />
			<TestimonialsSection />
			<StopWorryingSection />
			<LatestBlogSection />
			<AskedQuestionsFabricators />
		</>
	)
}

export default Fabricators