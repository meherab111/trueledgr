import questionAnswerCpa from '../../../apis/cpa/askedQuestionsCpa/questionAnswerCpa.json';
import AskedQuestionsSection from '../../../components/shared/sections/cpa/AskedQuestionsSection.tsx';

const AskedQuestionsCpa = () => {
	return <AskedQuestionsSection infos={questionAnswerCpa} />;
};

export default AskedQuestionsCpa;
