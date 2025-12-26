import addOnInfos from '../../../../apis/services/bookkeeping/addOnsBookkeeping/addOnInfos.json';
import AddOnsSection from '../../../../components/shared/sections/services/AddOnsSection.tsx';

const AddOnsBookkeeping = () => {
	return <AddOnsSection infos={addOnInfos} />;
};

export default AddOnsBookkeeping;
