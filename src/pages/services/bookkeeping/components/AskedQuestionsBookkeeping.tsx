import questionAnswerBookkeeping from '../../../../apis/services/bookkeeping/askedQuestionsBookkeeping/questionAnswerBookkeeping.json';
import AskedQuestionsSection from '../../../../components/shared/sections/cpa/AskedQuestionsSection.tsx';

const AskedQuestionsBookkeeping = () => {
	return <AskedQuestionsSection infos={questionAnswerBookkeeping} />;
};

export default AskedQuestionsBookkeeping;
