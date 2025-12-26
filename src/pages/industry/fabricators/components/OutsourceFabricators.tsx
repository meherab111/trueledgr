import sourceInfos from '../../../../apis/industry/fabricators/outsourceFabricators/sourceInfos.json';
import OutsourceBookSection from '../../../../components/shared/sections/industry/OutsourceBookSection.tsx';

const OutsourceFabricators = () => {
	return (
		<OutsourceBookSection
			subtitle="With years of handling stone industry finances, we fit right into your workflow. We help you make smarter purchases, speed up sales, and grow your business with every decision."
			para1="We solve problems quickly for stone fabricators and get you back on track. Here’s why our outsourced bookkeeping services for stone fabricators stand out:"
			infos={sourceInfos}
		/>
	);
};

export default OutsourceFabricators;
