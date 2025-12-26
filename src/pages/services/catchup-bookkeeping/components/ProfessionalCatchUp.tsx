import ServicesHomeSection from '../../../../components/shared/sections/services/ServicesHomeSection.tsx';

const ProfessionalCatchUp = () => {
	return (
		<ServicesHomeSection
			prefixTitle=""
			highlightTitle="Catch-Up Bookkeeping "
			suffixTitle="Services in the USA"
			para1="Falling behind on your books? Whether it's 3 months or 3 years."
			para2="Trueledgr offers expert catch-up bookkeeping services to clean up your records, fix past errors, and deliver CPA and tax-ready financials fast."
			buttonText="Book a Free Catch-Up Consultation"
			imgElement1={
				<img
					src="/images/services/catchup-bookkeeping/professional-catchup/hero-banner.svg"
					alt="First Year Finance"
					className="w-[350px] lg:w-[455px] 2xl:w-[517px] h-auto 2xl:h-[360px] object-cover mt-[40px] xl:mt-[84px] ml-[40px] xl:ml-[52px] 2xl:ml-[132px]"
				/>
			}
			imgElement2={
				<img
					src="/images/services/catchup-bookkeeping/professional-catchup/hero-banner.svg"
					alt="First Year Finance"
					className="w-[237px] h-[165px] object-cover mb-[24px] md:my-[40px] mx-auto"
				/>
			}
		/>
	);
};

export default ProfessionalCatchUp;
