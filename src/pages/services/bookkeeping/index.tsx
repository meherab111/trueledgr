import { Helmet } from 'react-helmet';
import LeadingServices from './components/LeadingServices.tsx';
import TrustedByBookkeeping from './components/TrustedByBookkeeping.tsx';
import OutsourcedServices from './components/OutsourcedServices.tsx';
import PreferredServices from './components/PreferredServices.tsx';
import ExtraAccurate from './components/ExtraAccurate.tsx';
import AddOnsBookkeeping from './components/AddOnsBookkeeping.tsx';
import PricingSection from '../../../components/shared/sections/industry/PricingSection.tsx';
import HowBookkeepingWorks from './components/HowBookkeepingWorks.tsx';
import AskedQuestionsBookkeeping from './components/AskedQuestionsBookkeeping.tsx';
import TestimonialsSection from '../../../components/shared/sections/home/TestimonialsSection.tsx';
import SoftwareExpertiseSection from '../../../components/shared/sections/home/SoftwareExpertiseSection.tsx';
import FinancialNeedsSection from '../../../components/shared/sections/industry/FinancialNeedsSection.tsx';
import FreeCallCtaSection from '../../../components/shared/sections/home/FreeCallCtaSection.tsx';
import IndustryFocusedSection from '../../../components/shared/sections/services/IndustryFocusedSection.tsx';
import BookkeepingConsultation from './components/BookkeepingConsultation.tsx';


const Bookkeeping = () => {
	return (
		<>
			<Helmet>
				<title>Monthly Bookkeeping Services in USA, Book a Call Now</title>
				<meta
					name="description"
					content="Looking for monthly bookkeeping services in the
					USA? Trueledgr delivers accurate, reliable support
					Book a call now to keep your financials in perfect
					order!"
				/>
				<meta
					name="keywords"
					content="monthly bookkeeping services, bookkeeping
					services in usa, full service bookkeeping,
					professional bookkeeping service, outsourced
					bookkeeping services in usa"
				/>
			</Helmet>
			<LeadingServices />
			<TrustedByBookkeeping />
			<OutsourcedServices />
			<PreferredServices />
			<FreeCallCtaSection />
			<ExtraAccurate />
			<PricingSection />
			<FinancialNeedsSection />
			<SoftwareExpertiseSection />
			<HowBookkeepingWorks />
			<IndustryFocusedSection />
			<AddOnsBookkeeping />
			<TestimonialsSection />
			<BookkeepingConsultation />
			<AskedQuestionsBookkeeping />
		</>
	);
};

export default Bookkeeping;
