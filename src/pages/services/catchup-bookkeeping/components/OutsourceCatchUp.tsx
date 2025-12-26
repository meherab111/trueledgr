import outsourcedInfos from '../../../../apis/services/catchupBookkeeping/outsourceCatchUp/outsourcedInfos.json';
import OutsourcedServicesSection from '../../../../components/shared/sections/services/OutsourcedServicesSection.tsx';

const OutsourceCatchUp = () => {
	return (
		<OutsourcedServicesSection
			title="Why Choose to Outsource Catch-up Bookkeeping Services?"
			subtitle1="Catch-up bookkeeping isn’t just about fixing old numbers. It’s how you take back control, reduce stress, and make confident, informed"
			subtitle2="decisions. When your books are behind, you're not just delayed - you’re flying blind. You don’t know what’s coming in, what’s going out, or what’s really going wrong. And that makes every business decision riskier than it should be."
			para1="Maybe it's been a few months. Maybe longer. But trying to fix it all yourself? That’s hours of chasing old statements, fixing miscodes, and second-guessing every number."
			para2="Hire in-house, and now you’re training someone to clean up a mess they didn’t create - with no guarantee they’ll get it right."
			para3="That’s why outsourcing catch-up bookkeeping to a real partner is smarter, faster, and wiser choice."
			infos={outsourcedInfos}
		/>
	);
};

export default OutsourceCatchUp;
