import bookkeepingInfos from '../../../../apis/industry/architects/architectsDoing/bookkeepingInfos.json';
import payrollInfos from '../../../../apis/industry/architects/architectsDoing/payrollInfos.json';
import arInfos from '../../../../apis/industry/architects/architectsDoing/arInfos.json';
import apInfos from '../../../../apis/industry/architects/architectsDoing/apInfos.json';
import monthEndInfos from '../../../../apis/industry/architects/architectsDoing/monthEndInfos.json';
import WhatWeDoSection from '../../../../components/shared/sections/industry/WhatWeDoSection.tsx';

const ArchitectsDoing = () => {
	return (
		<WhatWeDoSection
			title="What we do for Stone Fabricators"
			info1={bookkeepingInfos}
			info2={payrollInfos}
			info3={arInfos}
			info4={apInfos}
			info5={monthEndInfos}
		/>
	);
};

export default ArchitectsDoing;
