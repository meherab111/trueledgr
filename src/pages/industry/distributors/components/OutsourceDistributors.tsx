import sourceInfos from '../../../../apis/industry/distributors/outsourceDistributors/sourceInfos.json';
import OutsourceBookSection from '../../../../components/shared/sections/industry/OutsourceBookSection.tsx';

const OutsourceDistributors = () => {
	return (
		<OutsourceBookSection
			subtitle="We bring years of stone industry finance experience into your workflow, helping you buy
							smarter, sell faster, and grow stronger with every financial decision."
			para1="We’ve seen what holds distributors back, and we fix it fast, with precision and clarity.
							Here’s what sets us apart and makes us the best choice for outsourced bookkeeping services
							for stone distributors & suppliers:"
			infos={sourceInfos}
		/>
	);
};

export default OutsourceDistributors;
