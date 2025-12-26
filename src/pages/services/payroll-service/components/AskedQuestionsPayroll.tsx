import questionAnswerPayroll from '../../../../apis/services/payrollService/askedQuestionsPayroll/questionAnswerPayroll.json';

import AskedQuestionsSection from '../../../../components/shared/sections/cpa/AskedQuestionsSection.tsx';

const AskedQuestionsPayroll = () => {
	return <AskedQuestionsSection infos={questionAnswerPayroll} />;
};

export default AskedQuestionsPayroll;
