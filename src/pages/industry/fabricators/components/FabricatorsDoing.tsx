import bookkeepingInfos from '../../../../apis/industry/fabricators/fabricatorsDoing/bookkeepingInfos.json';
import payrollInfos from '../../../../apis/industry/fabricators/fabricatorsDoing/payrollInfos.json';
import arInfos from '../../../../apis/industry/fabricators/fabricatorsDoing/arInfos.json';
import apInfos from '../../../../apis/industry/fabricators/fabricatorsDoing/apInfos.json';
import monthEndInfos from '../../../../apis/industry/fabricators/fabricatorsDoing/monthEndInfos.json';
import WhatWeDoSection from '../../../../components/shared/sections/industry/WhatWeDoSection.tsx';

const FabricatorsDoing = () => {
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

export default FabricatorsDoing;
