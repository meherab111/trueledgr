import questionAnswerStartup from '../../../../apis/launchpad/startups/askedQuestionsStartup/questionAnswerStartup.json';
import AskedQuestionsSection from '../../../../components/shared/sections/cpa/AskedQuestionsSection.tsx';

const AskedQuestionsStartup = () => {
	return <AskedQuestionsSection infos={questionAnswerStartup} />;
};

export default AskedQuestionsStartup;
