import OffshorePartner from './components/OffshorePartner.tsx';
import MoreCpaFirms from './components/MoreCpaFirms.tsx';
import CpaFirmsTrust from './components/CpaFirmsTrust.tsx';
import FinancialSupport from './components/FinancialSupport.tsx';
import OffshoreWorks from './components/OffshoreWorks.tsx';
import OurTalentsCpa from './components/OurTalentsCpa.tsx';
import DataSecurityCpa from './components/DataSecurityCpa.tsx';
import ReadyToScale from './components/ReadyToScale.tsx';
import AskedQuestionsCpa from './components/AskedQuestionsCpa.tsx';
import TestimonialsSection from '../../components/shared/sections/home/TestimonialsSection.tsx';
import SoftwareExpertiseSection from '../../components/shared/sections/home/SoftwareExpertiseSection.tsx';
import LatestBlogSection from '../../components/shared/sections/about/LatestBlogSection.tsx';

const Cpa = () => {
	return (
		<>
			<OffshorePartner />
			<MoreCpaFirms />
			<CpaFirmsTrust />
			<FinancialSupport />
			<OffshoreWorks />
			<OurTalentsCpa />
			<DataSecurityCpa />
			<SoftwareExpertiseSection />
			<TestimonialsSection />
			<ReadyToScale />
			<LatestBlogSection />
			<AskedQuestionsCpa />
		</>
	);
};

export default Cpa;
