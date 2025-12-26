import outsourcedInfos from '../../../../apis/services/receivableAndPayable/outsourceAccount/outsourcedInfos.json';
import OutsourcedServicesSection from '../../../../components/shared/sections/services/OutsourcedServicesSection.tsx';

const OutsourceAccounts = () => {
	return (
		<OutsourcedServicesSection
			title="Why Choose to Outsource AR/AP Management?"
			subtitle1="Managing accounts receivable and payable isn’t just about keeping vendors and customers happy — it’s about"
			subtitle2="making sure your cash comes in on time and bills go out without stress. But most small businesses don’t have the time or the right systems to stay on top of it."
			para1="Before you know it, payments fall through the cracks, credits get missed, and you're making important decisions without a clear picture of what’s owed or due. Hiring someone in-house takes weeks of onboarding and still leaves you managing the mess yourself — with no real guarantee it’ll get fixed."
			para2=""
			para3="That’s why outsourcing receivables and payable management to a proven finance partner is smarter, faster, and more profitable."
			infos={outsourcedInfos}
		/>
	);
};

export default OutsourceAccounts;
