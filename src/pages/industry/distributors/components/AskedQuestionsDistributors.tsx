import questionAnswerDistributors from '../../../../apis/industry/distributors/askedQuestionsDistributors/questionAnswerDistributors.json';
import AskedQuestionsSection from '../../../../components/shared/sections/cpa/AskedQuestionsSection.tsx';

const AskedQuestionsDistributors = () => {
	return <AskedQuestionsSection infos={questionAnswerDistributors} />;
};

export default AskedQuestionsDistributors;
