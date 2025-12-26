import AddOnsSection from '../../../../components/shared/sections/services/AddOnsSection.tsx';
import addOnInfos from '../../../../apis/services/catchupBookkeeping/addOnsCatchup/addOnInfos.json';

const AddOnsCatchup = () => {
	return <AddOnsSection infos={addOnInfos} />;
};

export default AddOnsCatchup;
