import financeInfos from '../../../../apis/launchpad/smbs/launchpadFinance/financeInfos.json';
import LaunchpadFinanceSection from '../../../../components/shared/sections/launchpad/LaunchpadFinanceSection.tsx';

const LaunchpadFinanceSmbs = () => {
	return <LaunchpadFinanceSection infos={financeInfos} />;
};

export default LaunchpadFinanceSmbs;
