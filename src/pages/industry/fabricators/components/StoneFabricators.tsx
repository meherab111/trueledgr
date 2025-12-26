import IndustryHomeSection from '../../../../components/shared/sections/industry/IndustryHomeSection.tsx';

const StoneFabricators = () => {
	return (
		<IndustryHomeSection
			heading="Clean Books, Job-Wise Clarity, Stronger Margins"
			title="Stone Fabricators Bookkeeping & Accounting Services in USA"
			para1="Trueledgr expertly handles bookkeeping, receivables, payables, payroll, and tailored financial reporting as a specialised bookkeeping service for stone fabricators."
			imgElement1={
				<img
					src="/images/industry/fabricators/stone-fabricators/fabricators-img.svg"
					alt="First Year Finance"
					className="w-full max-w-[450px] md:max-w-[550px] 2xl:max-w-[650px] h-auto max-h-[362px] object-cover mt-[70px] ml-[40px] md:ml-[110px] 2xl:ml-[160px]"
				/>
			}
			imgElement2={
				<img
					src="/images/industry/fabricators/stone-fabricators/fabricators-img.svg"
					alt="First Year Finance"
					className="w-full xs:max-w-[370px] h-auto object-contain mx-auto mt-[30px] mb-[40px] md:mb-[12px]"
				/>
			}
		/>
	);
};

export default StoneFabricators;
