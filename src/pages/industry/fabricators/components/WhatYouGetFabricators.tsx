import questionAnswerInfos from '../../../../apis/industry/fabricators/whatYouGetFabricators/questionAnswerInfos.json';
import WhatYouGetSection from '../../../../components/shared/sections/industry/WhatYouGetSection.tsx';

const WhatYouGetFabricators = () => {
	return <WhatYouGetSection infos={questionAnswerInfos} />;
};

export default WhatYouGetFabricators;
