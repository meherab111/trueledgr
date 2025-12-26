import IndustryWorksSection from '../../../../components/shared/sections/industry/IndustryWorksSection.tsx';
import workingInfos from '../../../../apis/industry/architects/howItWorks/workingInfos.json';

const ArchitectsWorks = () => {
	return (
		<IndustryWorksSection
			subtitle="From initial setup to ongoing support, we tailor bookkeeping solutions for architects & designers at every
			stage to fit your business and keep your finances in order."
			infos={workingInfos}
		/>
	);
};

export default ArchitectsWorks;
