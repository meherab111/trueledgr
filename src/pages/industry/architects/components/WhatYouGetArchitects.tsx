import questionAnswerInfos from '../../../../apis/industry/architects/whatYouGetArchitects/questionAnswerInfos.json';
import WhatYouGetSection from '../../../../components/shared/sections/industry/WhatYouGetSection.tsx';

const WhatYouGetArchitects = () => {
	return <WhatYouGetSection infos={questionAnswerInfos} />;
};

export default WhatYouGetArchitects;
