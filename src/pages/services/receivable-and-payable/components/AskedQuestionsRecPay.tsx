import questionAnswerRecPay from '../../../../apis/services/receivableAndPayable/askedQuestionsRecPay/questionAnswerRecPay.json';
import AskedQuestionsSection from '../../../../components/shared/sections/cpa/AskedQuestionsSection.tsx';

const AskedQuestionsRecPay = () => {
	return <AskedQuestionsSection infos={questionAnswerRecPay} />;
};

export default AskedQuestionsRecPay;
