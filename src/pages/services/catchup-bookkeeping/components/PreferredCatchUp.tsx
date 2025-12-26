import preferredServices from '../../../../apis/services/catchupBookkeeping/preferredCatchUp/preferredServices.json';
import PreferredServicesSection from '../../../../components/shared/sections/services/PreferredServicesSection.tsx';

const PreferredCatchUp = () => {
	return (
		<PreferredServicesSection
			title="What makes us a Preferred Partner for Outsourced Catch-Up Bookkeeping Services "
			infos={preferredServices}
		/>
	);
};

export default PreferredCatchUp;
