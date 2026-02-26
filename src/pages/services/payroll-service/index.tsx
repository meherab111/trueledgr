import ProfessionalPayroll from './components/ProfessionalPayroll.tsx';
import OutsourcePayroll from './components/OutsourcePayroll.tsx';
import PreferredPartner from './components/PreferredPartner.tsx';
import HowPayrollWorks from './components/HowPayrollWorks.tsx';
import AskedQuestionsPayroll from './components/AskedQuestionsPayroll.tsx';
import PayrollServices from './components/PayrollServices.tsx';
import TestimonialsSection from '../../../components/shared/sections/home/TestimonialsSection.tsx';
import TrustedByPayroll from './components/TrustedByPayroll.tsx';
import ReadyCtaPayroll from './components/ReadyCtaPayroll.tsx';
import PricingPayroll from './components/PricingPayroll.tsx';
import FinancialNeedsSection from '../../../components/shared/sections/industry/FinancialNeedsSection.tsx';
import SoftwareExpertiseSection from '../../../components/shared/sections/home/SoftwareExpertiseSection.tsx';
import IndustryFocusedSection from '../../../components/shared/sections/services/IndustryFocusedSection.tsx';
import AddOnsPayroll from './components/AddOnsPayroll.tsx';
import PayrollConsultation from './components/PayrollConsultation.tsx';

const PayrollService = () => {
	return (
		<>
			<ProfessionalPayroll />
			<TrustedByPayroll />
			<OutsourcePayroll />
			<PreferredPartner />
			<ReadyCtaPayroll />
			<PayrollServices />
			<PricingPayroll />
			<FinancialNeedsSection />
			<SoftwareExpertiseSection />
			<HowPayrollWorks />
			<IndustryFocusedSection />
			<AddOnsPayroll />
			<TestimonialsSection />
			<PayrollConsultation />
			<AskedQuestionsPayroll />
		</>
	);
};

export default PayrollService;
