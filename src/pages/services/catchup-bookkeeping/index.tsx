import ProfessionalCatchUp from './components/ProfessionalCatchUp.tsx';
import OutsourceCatchUp from './components/OutsourceCatchUp.tsx';
import PreferredCatchUp from './components/PreferredCatchUp.tsx';
import HowCatchUpWorks from './components/HowCatchUpWorks.tsx';
import AskedQuestionsCatchup from './components/AskedQuestionsCatchup.tsx';
import TrustedByCatchup from './components/TrustedByCatchup.tsx';
import ReadyCtaCatchup from './components/ReadyCtaCatchup.tsx';
import CatchupServices from './components/CatchupServices.tsx';
import PricingCatchup from './components/PricingCatchup.tsx';
import FinancialNeedsSection from '../../../components/shared/sections/industry/FinancialNeedsSection.tsx';
import SoftwareExpertiseSection from '../../../components/shared/sections/home/SoftwareExpertiseSection.tsx';
import IndustryFocusedSection from '../../../components/shared/sections/services/IndustryFocusedSection.tsx';
import AddOnsCatchup from './components/AddOnsCatchup.tsx';
import TestimonialsSection from '../../../components/shared/sections/home/TestimonialsSection.tsx';
import CatchupConsultation from './components/CatchupConsultation.tsx';

const CatchupBookkeeping = () => {
	return (
		<>
			<ProfessionalCatchUp />
			<TrustedByCatchup />
			<OutsourceCatchUp />
			<PreferredCatchUp />
			<ReadyCtaCatchup />
			<CatchupServices />
			<PricingCatchup />
			<FinancialNeedsSection />
			<SoftwareExpertiseSection />
			<HowCatchUpWorks />
			<IndustryFocusedSection />
			<AddOnsCatchup />
			<TestimonialsSection />
			<CatchupConsultation />
			<AskedQuestionsCatchup />
		</>
	);
};

export default CatchupBookkeeping;
