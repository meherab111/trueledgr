import outsourcedInfos from '../../../../apis/services/bookkeeping/outsourcedServices/outsourcedInfos.json';
import OutsourcedServicesSection from '../../../../components/shared/sections/services/OutsourcedServicesSection.tsx';

const OutsourcedServices = () => {
	return (
		<OutsourcedServicesSection
			title="Why Choose to Outsource Bookkeeping Services?"
			subtitle1="Bookkeeping isn’t just record-keeping - it’s the foundation of smart business decisions. Without clean, timely"
			subtitle2="books, you’re flying blind unable to track cash flow, monitor P&L, or stay compliant at tax time."
			para1="You didn’t start your business to chase invoices, fix spreadsheets, or stay up late reconciling accounts  yet most founders end up doing just that, without ever gaining a clear picture of their financials."
			para2="Hiring an in-house bookkeeper means weeks of onboarding, training, and management, with no guarantee they’ll catch past mistakes or build the systems you’ll need as you grow."
			para3="That’s why outsourcing full-service bookkeeping to a real partner is smarter, faster, and way less stressful."
			infos={outsourcedInfos}
		/>
	);
};

export default OutsourcedServices;
