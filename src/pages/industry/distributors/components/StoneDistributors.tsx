import IndustryHomeSection from '../../../../components/shared/sections/industry/IndustryHomeSection.tsx';

const StoneDistributors = () => {
	return (
		<IndustryHomeSection
			heading="Clean Books, Smarter Inventory, Stronger Profits"
			title="Stone Distributors & Suppliers Bookkeeping & Accounting Services in USA"
			para1="Trueledgr expertly handles bookkeeping, receivables & payables, payroll, and tailored financial reporting as a specialised bookkeeping service for stone distributors & suppliers."
			imgElement1={
				<img
					src="/images/industry/distributors/stone-distributors/distributors-img.svg"
					alt="First Year Finance"
					className="w-full max-w-[450px] md:max-w-[550px] 2xl:max-w-[650px] h-auto max-h-[506px] object-contain mt-[40px] ml-[40px] md:ml-[110px] 2xl:ml-[140px]"
				/>
			}
			imgElement2={
				<img
					src="/images/industry/distributors/stone-distributors/distributors-img.svg"
					alt="First Year Finance"
					className="w-full xs:max-w-[330px] h-auto xs:max-h-[230px] object-contain mx-auto mb-[40px] md:mb-[12px]"
				/>
			}
		/>
	);
};

export default StoneDistributors;
