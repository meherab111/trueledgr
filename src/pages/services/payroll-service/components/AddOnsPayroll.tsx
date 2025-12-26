import AddOnsSection from '../../../../components/shared/sections/services/AddOnsSection.tsx';
import addOnInfos from '../../../../apis/services/payrollService/addOnsPayroll/addOnInfos.json';

const AddOnsPayroll = () => {
	return <AddOnsSection infos={addOnInfos} />;
};

export default AddOnsPayroll;
