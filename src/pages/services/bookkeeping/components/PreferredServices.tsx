import preferredServices from '../../../../apis/services/bookkeeping/preferredServices/preferredServices.json';
import PreferredServicesSection from '../../../../components/shared/sections/services/PreferredServicesSection.tsx';

const PreferredServices = () => {
	return (
		<PreferredServicesSection
			title="What makes us a Preferred Partner For Outsourced Bookkeeping Services"
			infos={preferredServices}
		/>
	);
};

export default PreferredServices;
