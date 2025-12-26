import CleanBooksSection from '../../../../components/shared/sections/industry/CleanBooksSection.tsx';
import cleanBooksInfos from '../../../../apis/industry/architects/cleanBooksArchitects/cleanBooksInfos.json';

const CleanBooksArchitects = () => {
	return (
		<CleanBooksSection
			title="Clean Books. Job-Level Clarity. Confident Growth."
			subtitle="Track budgets, time, and cash flow - and know every project’s true profit with bookkeeping built for architects & designers."
			para1="You’re managing projects, tracking milestones, coordinating with consultants, and juggling client demands across multiple timelines."
			para2="But when your books fall behind, everything slips. Your cash flow dries up, invoices go missing, and job profitability becomes a mystery. This leads to overservicing without charging, missing time entries, budget overruns, and last-minute scrambling at tax time with no clean reports or real visibility."
			infos={cleanBooksInfos}
			para3="Trueledgr was built to fix exactly this."
			para4="We go beyond bookkeeping giving you clean financials, clear project profitability, and decision-ready reports all tailored to how your design business works."
		/>
	);
};

export default CleanBooksArchitects;
