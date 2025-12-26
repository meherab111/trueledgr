import IndustryWorksSection from '../../../../components/shared/sections/industry/IndustryWorksSection.tsx';
import workingInfos from '../../../../apis/industry/distributors/howItWorks/workingInfos.json';

const DistributorsWorks = () => {
	return (
		<IndustryWorksSection
			subtitle="From initial setup to ongoing support, we tailor bookkkeeping solutions for stone distributors & suppliers at
			every stage to fit your business and keep your finances in order."
			infos={workingInfos}
		/>
	);
};

export default DistributorsWorks;
