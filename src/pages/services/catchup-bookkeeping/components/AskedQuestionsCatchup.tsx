import questionAnswerCatchup from '../../../../apis/services/catchupBookkeeping/askedQuestionsCatchup/questionAnswerCatchup.json';
import AskedQuestionsSection from '../../../../components/shared/sections/cpa/AskedQuestionsSection.tsx';

const AskedQuestionsCatchup = () => {
	return <AskedQuestionsSection infos={questionAnswerCatchup} />;
};

export default AskedQuestionsCatchup;
