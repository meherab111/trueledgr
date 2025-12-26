import preferredServices from '../../../../apis/services/payrollService/preferredPartner/preferredServices.json';
import PreferredServicesSection from '../../../../components/shared/sections/services/PreferredServicesSection.tsx';

const PreferredPartner = () => {
	return (
		<PreferredServicesSection
			title="What Makes Us the Preferred Partner For Outsourced Payroll Services"
			infos={preferredServices}
		/>
	);
};

export default PreferredPartner;
