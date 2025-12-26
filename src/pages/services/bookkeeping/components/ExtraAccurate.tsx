import dataInfos from '../../../../apis/services/bookkeeping/extraAccurate/dataInfos.json';
import IncludedServicesSection from '../../../../components/shared/sections/services/IncludedServicesSection.tsx';

const ExtraAccurate = () => {
	return <IncludedServicesSection title="What is included in the Bookkeeping Services:" infos={dataInfos} />;
};

export default ExtraAccurate;
