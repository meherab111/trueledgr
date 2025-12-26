import workingInfos from '../../../../apis/services/catchupBookkeeping/howCatchUpWorks/workingInfos.json';
import ServicesWorkSection from '../../../../components/shared/sections/services/ServicesWorkSection.tsx';

const HowCatchUpWorks = () => {
	return <ServicesWorkSection title="How Our Catch-Up Bookkeeping Process Works" infos={workingInfos} />;
};

export default HowCatchUpWorks;
