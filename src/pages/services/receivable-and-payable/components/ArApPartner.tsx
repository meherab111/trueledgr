import preferredServices from '../../../../apis/services/receivableAndPayable/arApPartner/preferredServices.json';
import PreferredServicesSection from '../../../../components/shared/sections/services/PreferredServicesSection.tsx';

const ArApPartner = () => {
	return (
		<PreferredServicesSection
			title="What Makes Us the Preferred Partner for Outsourced AR/AP Management"
			infos={preferredServices}
		/>
	);
};

export default ArApPartner;
