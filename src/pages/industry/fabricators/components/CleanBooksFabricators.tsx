import CleanBooksSection from '../../../../components/shared/sections/industry/CleanBooksSection.tsx';
import cleanBooksInfos from '../../../../apis/industry/fabricators/cleanBooksFabricators/cleanBooksInfos.json';

const CleanBooksFabricators = () => {
	return (
		<CleanBooksSection
			title="Clean Books. Job-Level Clarity. Stronger Cash Flow."
			subtitle="Track slabs, control costs, and know every job’s profit with expert bookkeeping for stone fabricators."
			para1="You’re juggling in-house installations, slab holds, sales team commissions, contractor payments, and new installs. At the same time, you need to track slabs in SPS and keep every job on schedule. When your books fall behind, everything gets harder."
			para2="Costs get out of sync. Margins shrink. Materials go unbilled. Payroll stacks up. Cash keeps getting stuck in accounts receivable. Instead of knowing your numbers, you scramble at month-end with no clear reports or job-level profit."
			infos={cleanBooksInfos}
			para3="Trueledgr was made to solve these problems."
			para4="We go beyond bookkeeping giving you financial control, real-time insight, and clear reports designed for the way stone fabrication works."
		/>
	);
};

export default CleanBooksFabricators;
