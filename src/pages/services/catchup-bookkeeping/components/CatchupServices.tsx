import dataInfos from '../../../../apis/services/catchupBookkeeping/catchUpServices/dataInfos.json';
import IncludedServicesSection from '../../../../components/shared/sections/services/IncludedServicesSection.tsx';

const CatchupServices = () => {
	return <IncludedServicesSection title="What is Included in Catch-Up Bookkeeping Services:" infos={dataInfos} />;
};

export default CatchupServices;
