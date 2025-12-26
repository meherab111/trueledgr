import workingInfos from '../../../../apis/services/bookkeeping/howBookkeepingWorks/workingInfos.json';
import ServicesWorkSection from '../../../../components/shared/sections/services/ServicesWorkSection.tsx';

const HowBookkeepingWorks = () => {
	return <ServicesWorkSection title="How do our Bookkeeping Solutions Work" infos={workingInfos} />;
};

export default HowBookkeepingWorks;
