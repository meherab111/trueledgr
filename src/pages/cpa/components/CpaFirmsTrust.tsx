import trustedFirmsInfos from '../../../apis/cpa/cpaFirmsTrust/trustedFirmsInfos.json';

const CpaFirmsTrust = () => {
	return (
		<section className="bg-white pt-[22px] pb-[18px] md:pb-[44px] md:py-[46px] lg:py-[64px] max-2xl:px-[20px]">
			<div className="custom-container mx-auto">
				<div className="text-left md:text-center">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-black mb-[6px] md:mb-[10px]">
						Why Top CPA Firms Trust Trueledger as Their Offshore Extension?
					</h1>
					<p className="text-body-text text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[24px] md:mb-[50px]">
						We deliver the best offshore bookkeeping & accounting for CPA firms. More than an outsourcing
						vendor, we’re a secure,
						<br /> compliant, and high-performance extension of your accounting practice.
					</p>
				</div>

				<div className="flex flex-col text-left items-start lg:items-start">
					{trustedFirmsInfos.map((feature, index) => {
						return (
							<div
								key={index}
								className="bg-[#F5F5F5] rounded-lg grid grid-cols-1 md:grid-cols-[1fr_2fr] justify-center items-center gap-[10px] mb-[16px] md:mb-[18px] h-auto lg:h-[310px] px-[22px] lg:px-0 py-[30px] lg:py-0"
							>
								<div>
									<img
										src={feature.imgSrc}
										alt="Industries we serve"
										className="mx-auto w-auto h-auto object-contain mb-[18px] md:mb-0"
									/>
								</div>
								<div className="md:mr-[80px]">
									<p className="text-black text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat font-semibold mb-[4px] md:mb-[12px]">
										{feature.title}
									</p>
									<p className="text-body-text text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[8px]">
										{feature.line1}
									</p>
									<p className="text-body-text text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal">
										{feature.line2}
									</p>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default CpaFirmsTrust;
