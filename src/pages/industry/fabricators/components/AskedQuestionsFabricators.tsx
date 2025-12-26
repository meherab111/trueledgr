import questionAnswerFabricators from '../../../../apis/industry/fabricators/askedQuestionsFabricators/questionAnswerFabricators.json';
import AskedQuestionsSection from '../../../../components/shared/sections/cpa/AskedQuestionsSection.tsx';

const AskedQuestionsFabricators = () => {
	return <AskedQuestionsSection infos={questionAnswerFabricators} />;
};

export default AskedQuestionsFabricators;
