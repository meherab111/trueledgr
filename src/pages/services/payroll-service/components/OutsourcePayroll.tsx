import outsourcedInfos from '../../../../apis/services/payrollService/outsourcePayroll/outsourcedInfos.json';
import OutsourcedServicesSection from '../../../../components/shared/sections/services/OutsourcedServicesSection.tsx';

const OutsourcePayroll = () => {
	return (
		<OutsourcedServicesSection
			title="Why choose to Outsource Payroll Services?"
			subtitle1="Payroll isn’t just about writing checks - it’s about trust, compliance, and keeping your team happy without the stress."
			subtitle2="However, for mostbusinesses, it becomes a mess of spreadsheets, missed hours, bonus errors, and tax confusion, while your team waits, confused and frustrated."
			para1="Try doing it yourself, and you’ll lose hours each month calculating payments, fixing mistakes, and stressing over deadlines."
			para2="Hire someone full-time, and now you’re stuck managing yet another person, with no guarantee it’ll be accurate or compliant."
			para3="That’s why outsourcing payroll to a real partner is smarter, simpler, and stress-free."
			infos={outsourcedInfos}
		/>
	);
};

export default OutsourcePayroll;
