import ProfessionalAccounts from './components/ProfessionalAccounts.tsx';
import OutsourceAccounts from './components/OutsourceAccounts.tsx';
import ArApPartner from './components/ArApPartner.tsx';
import ReceivableServices from './components/ReceivableServices.tsx';
import HowArApWorks from './components/HowArApWorks.tsx';
import PayableServices from './components/PayableServices.tsx';
import TestimonialsSection from '../../../components/shared/sections/home/TestimonialsSection.tsx';
import TrustedByRecPay from './components/TrustedByRecPay.tsx';
import ReadyCtaRecPay from './components/ReadyCtaRecPay.tsx';
import PricingRecPay from './components/PricingRecPay.tsx';
import FinancialNeedsSection from '../../../components/shared/sections/industry/FinancialNeedsSection.tsx';
import SoftwareExpertiseSection from '../../../components/shared/sections/home/SoftwareExpertiseSection.tsx';
import IndustryFocusedSection from '../../../components/shared/sections/services/IndustryFocusedSection.tsx';
import AddOnsRecPay from './components/AddOnsRecPay.tsx';
import RecPayConsultation from './components/RecPayConsultation.tsx';
import AskedQuestionsRecPay from './components/AskedQuestionsRecPay.tsx';

const ReceivableAndPayable = () => {
	return (
		<>
			<ProfessionalAccounts />
			<TrustedByRecPay />
			<OutsourceAccounts />
			<ArApPartner />
			<ReadyCtaRecPay />
			<ReceivableServices />
			<PayableServices />
			<PricingRecPay />
			<FinancialNeedsSection />
			<SoftwareExpertiseSection />
			<HowArApWorks />
			<IndustryFocusedSection />
			<AddOnsRecPay />
			<TestimonialsSection />
			<RecPayConsultation />
			<AskedQuestionsRecPay />
		</>
	);
};

export default ReceivableAndPayable;
