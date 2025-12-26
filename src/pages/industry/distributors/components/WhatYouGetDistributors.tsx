import questionAnswerInfos from '../../../../apis/industry/distributors/whatYouGetDistributors/questionAnswerInfos.json';
import WhatYouGetSection from '../../../../components/shared/sections/industry/WhatYouGetSection.tsx';

const WhatYouGetDistributors = () => {
	return (
		<WhatYouGetSection infos={questionAnswerInfos} />
	);
};

export default WhatYouGetDistributors;
