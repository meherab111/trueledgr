import IndustryWorksSection from '../../../../components/shared/sections/industry/IndustryWorksSection.tsx';
import workingInfos from '../../../../apis/industry/distributors/howItWorks/workingInfos.json';

const FabricatorsWorks = () => {
	return (
		<IndustryWorksSection
			subtitle="From initial setup to ongoing support, we tailor bookkeeping solutions for stone fabricators. at every stage
			to fit your business and keep your finances in order."
			infos={workingInfos}
		/>
	);
};

export default FabricatorsWorks;
