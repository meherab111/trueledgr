import bookkeepingInfos from '../../../../apis/industry/distributors/distributorsDoing/bookkeepingInfos.json';
import payrollInfos from '../../../../apis/industry/distributors/distributorsDoing/payrollInfos.json';
import arInfos from '../../../../apis/industry/distributors/distributorsDoing/arInfos.json';
import apInfos from '../../../../apis/industry/distributors/distributorsDoing/apInfos.json';
import monthEndInfos from '../../../../apis/industry/distributors/distributorsDoing/monthEndInfos.json';
import WhatWeDoSection from '../../../../components/shared/sections/industry/WhatWeDoSection.tsx';

const DistributorsDoing = () => {
	return (
		<WhatWeDoSection
			title="What we do for Stone Distributors & Suppliers"
			info1={bookkeepingInfos}
			info2={payrollInfos}
			info3={arInfos}
			info4={apInfos}
			info5={monthEndInfos}
		/>
	);
};

export default DistributorsDoing;
