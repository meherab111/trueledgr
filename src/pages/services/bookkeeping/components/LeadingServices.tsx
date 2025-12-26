import ServicesHomeSection from '../../../../components/shared/sections/services/ServicesHomeSection.tsx';

const LeadingServices = () => {
	return (
		<ServicesHomeSection
			prefixTitle="Leading"
			highlightTitle="Bookkeeping"
			suffixTitle="Services in the USA"
			para1="Looking for the best monthly bookkeeping services in the USA?"
			para2="At Trueledgr, we streamline your finances, ensure compliance, and deliver monthly reports with
						CPA coordination all through reliable, tailored bookkeeping solutions built around your
						business."
			buttonText="Book a Free Bookkeeping Consultation"
			imgElement1={
				<img
					src="/images/services/bookkeeping/leading-services/bookkeeping-img.svg"
					alt="First Year Finance"
					className="w-full max-w-[450px] lg:max-w-[475px] 2xl:max-w-[545px] h-auto max-h-[360px] object-contain mt-[40px] xl:mt-[124px] ml-[40px] xl:ml-[52px] 2xl:ml-[82px]"
				/>
			}
			imgElement2={
				<img
					src="/images/services/bookkeeping/leading-services/bookkeeping-img.svg"
					alt="First Year Finance"
					className="w-full max-w-[260px] h-auto max-h-[165px] object-cover mb-[20px] md:my-[40px] mx-auto"
				/>
			}
		/>
	);
};

export default LeadingServices;
