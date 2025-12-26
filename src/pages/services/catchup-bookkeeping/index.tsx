import { Helmet } from 'react-helmet';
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
			<Helmet>
				<title>Catch Up Bookkeeping Services in USA, Book a Call Now</title>
				<meta
					name="description"
					content="Catch-Up Bookkeeping Services by Trueledgr help
					you get back on track. We clean your books,
					reconcile accounts, and prepare you for tax season
					with ease."
				/>
				<meta
					name="keywords"
					content="catch up bookkeeping services, outsourced catch up
					bookkeeping services, professional catch up
					bookkeeping services, catch up bookkeeping
					solutions, best catch up bookkeeping services"
				/>
			</Helmet>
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
