const OurCompany = () => {
	return (
		<section>
			<div className="custom-container mx-auto grid grid-cols-1 xl:grid-cols-2 items-center py-[30px] md:py-[100px] gap-[24px] md:gap-[50px] max-2xl:px-[20px]">
				<div className="text-left w-full order-2 xl:order-1">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-black mb-[6px] md:mb-[10px]">
						Our Company
					</h1>
					<p className="text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[20px] text-body-text">
						At Trueledgr, we believe finance should never be chaos - it should be clarity and control. Our
						values center on building systems that empower founders, SMBs, and CPA firms with accuracy,
						security, and growth-focused insights.
					</p>
					<p className="text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[20px] text-body-text">
						With a strong presence in the USA and a delivery hub in India, we partner with businesses across
						industries - from stone distributors and fabricators to startups, architects, and CPA firms. Our
						commitment is simple: clean books, smarter decisions, and scalable systems that help clients
						grow with confidence.
					</p>
					<p className="text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[20px] text-body-text">
						We aren’t just an outsourcing vendor. We operate as a true extension of your finance team
						blending proactive service, CPA-level accuracy, and enterprise-grade security.
					</p>
				</div>
				<div className="order-1 xl:order-2">
					<img
						src="/images/about/our-company/company-workers.svg"
						alt="Our Company"
						className="w-full max-w-[350px] md:max-w-[450px] 2xl:max-w-[600px] h-auto md:max-h-[300px] 2xl:max-h-[365px] mx-auto"
					/>
				</div>
			</div>
		</section>
	);
};

export default OurCompany;
