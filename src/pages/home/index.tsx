import TrustedOffshore from './components/TrustedOffshore.tsx';
import StrugglingWith from './components/StrugglingWith.tsx';
import WhatWeDo from './components/WhatWeDo.tsx';
import LaunchPad from './components/LaunchPad.tsx';
import WhyUs from './components/WhyUs.tsx';
import IndustryWeServe from './components/IndustryWeServe.tsx';
import DataSecurityHome from './components/DataSecurityHome.tsx';
import OurTalentsHome from './components/OurTalentsHome.tsx';
import TrustedByHome from './components/TrustedByHome.tsx';
import TestimonialsSection from '../../components/shared/sections/home/TestimonialsSection.tsx';
import StopWorryingSection from '../../components/shared/sections/home/StopWorryingSection.tsx';
import SoftwareExpertiseSection from '../../components/shared/sections/home/SoftwareExpertiseSection.tsx';
import HowOffshoreWorks from './components/HowOffshoreWorks.tsx';
import LatestBlogSection from '../../components/shared/sections/about/LatestBlogSection.tsx';
import FreeCallCtaSection from '../../components/shared/sections/home/FreeCallCtaSection.tsx';

const Home = () => {
	return (
		<>
			<TrustedOffshore />
			<TrustedByHome />
			<StrugglingWith />
			<WhatWeDo />
			<LaunchPad />
			<WhyUs />
			<FreeCallCtaSection />
			<OurTalentsHome />
			<DataSecurityHome />
			<IndustryWeServe />
			<HowOffshoreWorks />
			<SoftwareExpertiseSection />
			<TestimonialsSection />
			<StopWorryingSection />
			<LatestBlogSection />
		</>
	);
};

export default Home;
