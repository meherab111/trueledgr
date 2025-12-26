import questionAnswerSmbs from '../../../../apis/launchpad/smbs/askedQuestionsSmbs/questionAnswerSmbs.json';
import AskedQuestionsSection from '../../../../components/shared/sections/cpa/AskedQuestionsSection.tsx';

const AskedQuestionsSmbs = () => {
	return <AskedQuestionsSection infos={questionAnswerSmbs} />;
};

export default AskedQuestionsSmbs;
