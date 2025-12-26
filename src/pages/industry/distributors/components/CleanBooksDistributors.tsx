import CleanBooksSection from '../../../../components/shared/sections/industry/CleanBooksSection.tsx';
import cleanBooksInfos from '../../../../apis/industry/distributors/cleanBooksDistributors/cleanBooksInfos.json';

const CleanBooksDistributors = () => {
	return (
		<CleanBooksSection
			title="Clean Books. Accurate Costs. Stronger Margins."
			subtitle="Track landed costs, control inventory, and stop margin leaks with expert bookkeeping for stone
						distributors & suppliers."
			para1="You’re importing containers, chasing reps, managing holds, and trying to track slabs across
						Stone Profit Systems."
			para2="But when bookkeeping falls behind, everything slips. Your costs become inaccurate, your margins
						shrink, and cash continues to leak without warning. This leads to reordering blindly, overpaying
						on low-margin sales, and scrambling at tax time with no clear reports or real visibility."
			infos={cleanBooksInfos}
			para3="Trueledgr was built to fix exactly this."
			para4="We go beyond bookkeeping giving you financial control, real-time visibility, and clean decision-making reports built for how stone distribution works."
		/>
	);
};

export default CleanBooksDistributors;
