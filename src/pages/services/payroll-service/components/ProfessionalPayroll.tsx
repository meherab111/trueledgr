import ServicesHomeSection from '../../../../components/shared/sections/services/ServicesHomeSection.tsx';

const ProfessionalPayroll = () => {
	return (
		<ServicesHomeSection
			prefixTitle="Professional"
			highlightTitle="Payroll"
			suffixTitle="Services in the USA"
			para1="Tired of payroll errors, delayed filings , or IRS fines ? Or struggling with messy timesheets and unclear work hours?"
			para2="Trueledgr gives you clean, compliant payroll services with accurate time tracking, proper classifications, and on-time payments every cycle."
			buttonText="Book a Free Payroll Consultation"
			imgElement1={
				<img
					src="/images/services/payroll-service/professional-payroll/payroll-img.svg"
					alt="First Year Finance"
					className="w-full max-w-[350px] lg:max-w-[375px] 2xl:max-w-[434px] h-auto 2xl:max-h-[392px] object-contain mt-[40px] xl:mt-[84px] ml-[40px] xl:ml-[52px] 2xl:ml-[132px]"
				/>
			}
			imgElement2={
				<img
					src="/images/services/payroll-service/professional-payroll/payroll-img.svg"
					alt="First Year Finance"
					className="w-[182px] h-[165px] object-contain mb-[24px] md:my-[40px] mx-auto"
				/>
			}
		/>
	);
};

export default ProfessionalPayroll;
