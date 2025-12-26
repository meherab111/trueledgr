import Button from '../../button';
import priceInfos from '../../apis/industry/pricing/pricingInfos.json';

const PricingSection = () => {
	return (
		<section className="custom-container mx-auto pb-[34px] md:pb-[100px] pt-[28px] md:pt-[40px] max-2xl:px-[20px]">
			<div className="w-full flex flex-col items-center bg-btn-blue rounded-lg pt-[28px] lg:pt-[62px] pb-[2px]">
				<div className="text-center px-[20px]">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-white mb-[10px] xl:mb-[14px] leading-[22px] md:leading-[42px]">
						Transparent Pricing. Built Around You.
					</h1>
					<p className="text-white text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[16px] xl:mb-[32px] md:leading-[32px] w-full md:max-w-[1050px]">
						We charge based on the level of expertise and work your business actually needs. Every role is
						mapped to a real workload, so you only pay for what’s valuable.
					</p>
				</div>

				<div className="grid grid-cols-1 xl:grid-cols-2 text-center gap-[10px] md:gap-[30px] px-[10px]">
					<div className="bg-white mx-auto w-full xs:max-w-[460px] lg:max-w-[596px] xl:max-w-[576px] h-auto rounded-lg pt-[22px] pb-[34px] px-[20px]">
						<h2 className="text-[22px] md:text-[34px] 2xl:text-[46px] capitalize font-montserrat font-bold text-btn-blue mt-[10px] xs:mt-0 mb-[10px]">
							$15/
							<span className="text-btn-blue text-[16px] md:text-[18px] 2xl:text-[20px] font-open-sans font-normal">
								hour
							</span>
							<img
								src="/images/industry/distributors/pricing/price-underline.png"
								alt="underline"
								className="mx-auto"
							/>
						</h2>
						<p className="text-black font-montserrat font-semibold text-[16px] md:text-[20px] 2xl:text-[22px] mb-[4px]">
							Bookkeeper
						</p>
						<p className="text-[13px] md:text-[16px] font-open-sans font-normal text-body-text">
							Handles daily transaction entries, bank/credit card reconciliations, expense categorization,
							and delivers clean monthly P&L and Balance Sheet.
						</p>
					</div>
					<div className="bg-white mx-auto w-full xs:max-w-[460px] lg:max-w-[596px] xl:max-w-[576px] h-auto rounded-lg pt-[22px] pb-[34px] px-[20px]">
						<h2 className="text-[22px] md:text-[34px] 2xl:text-[46px] capitalize font-montserrat font-bold text-btn-blue mt-[10px] xs:mt-0 mb-[10px]">
							$25/
							<span className="text-btn-blue text-[16px] md:text-[18px] 2xl:text-[20px] font-open-sans font-normal">
								hour
							</span>
							<img
								src="/images/industry/distributors/pricing/price-underline.png"
								alt="underline"
								className="mx-auto"
							/>
						</h2>
						<p className="text-black font-montserrat font-semibold text-[16px] md:text-[20px] 2xl:text-[22px] mb-[4px]">
							Reporting Analyst (Mgt Accountant)
						</p>
						<p className="text-[13px] md:text-[16px] font-open-sans font-normal text-body-text">
							Handles monthly close, prepares custom reports & KPI dashboards, provides inventory & sales
							rep insights, plus cash flow forecasting, budgeting, and financial planning.
						</p>
					</div>
				</div>

				<div className="flex flex-col xl:flex-row xl:items-end gap-[20px] md:gap-[30px] 2xl:gap-[160px] px-[20px]">
					<div className="mb-0 md:mb-[34px]">
						<p className="text-[16px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mt-[24px] md:mt-[32px] mb-[16px] md:mb-[10px] text-white">
							What you get:
						</p>
						{priceInfos.map((info, index) => {
							return (
								<div key={index} className="flex items-start gap-[16px] md:gap-[16px]">
									<div>
										<img
											src={info.imgSrc}
											alt="icon"
											className="w-[22px] h-auto object-cover md:mt-[2px]"
										/>
									</div>

									<p className="text-white text-[13px] md:text-[16px] font-open-sans font-normal mb-[8px] md:mb-[18px] w-full max-sm:max-w-[330px]">
										{info.title}
									</p>
								</div>
							);
						})}
					</div>
					<div className="flex flex-col items-center">
						<Button
							type="primary"
							size="medium"
							className="w-[212px] md:w-[300px] xl:w-[355px] xl:h-[69px] md:!px-[0px]"
						>
							Book a free discovery call
						</Button>
						<p className="text-[#FBBC05] font-open-sans text-[12px] md:text-[14px] 2xl:text-[16px] text-center md:text-left font-semibold italic mt-[16px] md:mt-[22px] mb-[20px] md:mb-[40px]">
							We’ll estimate it for you, no guesswork needed.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
};

export default PricingSection;
