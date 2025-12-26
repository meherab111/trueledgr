import AddOnsSection from '../../../../components/shared/sections/services/AddOnsSection.tsx';
import addOnInfos from '../../../../apis/services/receivableAndPayable/addOnsRecPay/addOnInfos.json';

const AddOnsRecPay = () => {
	return <AddOnsSection infos={addOnInfos} />;
};

export default AddOnsRecPay;
