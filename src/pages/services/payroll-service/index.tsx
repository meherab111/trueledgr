import { Helmet } from 'react-helmet';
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
			<Helmet>
				<title>Payroll Services for USA Businesses, Book a Call Now</title>
				<meta
					name="description"
					content="Looking for payroll services in the USA? Trueledgr
					delivers expert payroll processing to help your
					business stay compliant, efficient, and
					cost-effective."
				/>
				<meta
					name="keywords"
					content="payroll services, outsourced payroll services, payroll
					services in usa, professional payroll services, payroll
					solutions, best payroll services"
				/>
			</Helmet>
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
