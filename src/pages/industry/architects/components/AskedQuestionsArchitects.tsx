import questionAnswerArchitects from '../../../../apis/industry/architects/askedQuestionsArchitects/questionAnswerArchitects.json';
import AskedQuestionsSection from '../../../../components/shared/sections/cpa/AskedQuestionsSection.tsx';

const AskedQuestionsArchitects = () => {
	return <AskedQuestionsSection infos={questionAnswerArchitects} />;
};

export default AskedQuestionsArchitects;
