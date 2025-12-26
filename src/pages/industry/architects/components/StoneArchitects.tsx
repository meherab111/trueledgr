import IndustryHomeSection from '../../../../components/shared/sections/industry/IndustryHomeSection.tsx';

const StoneArchitects = () => {
	return (
		<IndustryHomeSection
			heading="Clean Books, Project-Level Clarity, Confident Growth"
			title="Architects & Designers Bookkeeping & accounting Services in USA"
			para1="Trueledgr is a specialised bookkeeping service for architects and designers, handling bookkeeping, receivables, payables, payroll, and customised financial reports."
			imgElement1={
				<img
					src="/images/industry/architects/stone-architects/stone-architects.svg"
					alt="First Year Finance"
					className="w-full md:max-w-[650px] 2xl:max-w-[700px] h-auto md:max-h-[500px] 2xl:max-h-[550px] object-contain mt-[30px] ml-[40px] md:ml-[110px] 2xl:ml-[160px]"
				/>
			}
			imgElement2={
				<img
					src="/images/industry/architects/stone-architects/stone-architects.svg"
					alt="First Year Finance"
					className="w-full xs:max-w-[390px] h-auto object-contain mx-auto md:mb-[12px]"
				/>
			}
		/>
	);
};

export default StoneArchitects;
