import ServicesHomeSection from '../../../../components/shared/sections/services/ServicesHomeSection.tsx';

const ProfessionalAccounts = () => {
	return (
		<ServicesHomeSection
			prefixTitle="Accounts"
			highlightTitle="Receivable & Payable"
			suffixTitle="Services in the USA"
			para1="Struggling with unpaid invoices or vendor payment delays?"
			para2="Trueledgr gives you full control of your cash cycle with expert accounts receivable and accounts payable services - so you get paid faster, pay vendors on time, and keep your cash flow smooth and predictable."
			buttonText="Book a Free AR/AP Consultation"
			imgElement1={
				<img
					src="/images/services/receivable-payable/professional-accounts/account-img.svg"
					alt="First Year Finance"
					className="w-full max-w-[350px] lg:max-w-[375px] 2xl:max-w-[480px] h-auto 2xl:max-h-[380px] object-contain mt-[40px] xl:mt-[84px] ml-[40px] xl:ml-[82px] 2xl:ml-[142px]"
				/>
			}
			imgElement2={
				<img
					src="/images/services/receivable-payable/professional-accounts/account-img.svg"
					alt="First Year Finance"
					className="w-[208px] h-[165px] object-contain mb-[24px] md:my-[40px] mx-auto"
				/>
			}
		/>
	);
};

export default ProfessionalAccounts;
