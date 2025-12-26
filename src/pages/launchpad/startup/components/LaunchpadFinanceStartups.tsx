import financeInfos from '../../../../apis/launchpad/startups/launchpadFinance/financeInfos.json';
import LaunchpadFinanceSection from '../../../../components/shared/sections/launchpad/LaunchpadFinanceSection.tsx';

const LaunchpadFinanceStartups = () => {
	return <LaunchpadFinanceSection infos={financeInfos} />;
};

export default LaunchpadFinanceStartups;
