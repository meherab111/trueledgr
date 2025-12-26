import Button from '../../button';
import financialInfos from '../../apis/industry/financialNeeds/financialInfos.json';

const FinancialNeedsSection = () => {
	return (
		<section className="bg-dark-blue py-[24px] md:py-[46px] max-2xl:px-[20px]">
			<div className="relative custom-container mx-auto">
				<div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr]">
					<div className="w-full text-left order-1">
						<div>
							<p className="text-white text-[13px] md:text-[18px] 2xl:text-[20px] font-montserrat font-semibold mb-[10px] md:mb-[12px]">
								Explore Trueledgr Launchpad - $15/ Hour, All Inclusive
							</p>
							<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-white mb-[10px] md:mb-[28px] leading-[22px] md:leading-[36px] 2xl:leading-[42px]">
								Looking for a simpler way to manage all your financial needs?
							</h1>
							<p className="text-white text-[13px] md:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[14px]">
								If you're in your first year of business, this is the smartest time to set up your
								finances right - before the spreadsheets pile up, vendors multiply, or you lose sight of
								your cash flow.
							</p>
							<p className="text-white text-[13px] md:text-[16px] font-open-sans font-normal mb-[14px]">
								<span className="font-bold text-[13px] md:text-[16px] 2xl:text-[18px]">
									Trueledgr LaunchPad
								</span>{' '}
								isn’t just monthly bookkeeping - it’s your complete finance system:
								<br /> bookkeeping, AR/AP, payroll, and reporting, all handled by a dedicated finance
								pod that works like your internal team.
							</p>
						</div>

						<div className="block lg:hidden order-2 mb-[22px]">
							<img
								src="/images/industry/architects/financial-needs/financial-img.svg"
								alt="Industries we serve"
								className="w-full max-w-[320px] md:max-w-[380px] mx-auto h-auto object-contain"
							/>
						</div>

						<div className="mb-[8px] md:mb-[44px]">
							<p className="text-[16px] md:text-[20px] font-open-sans font-semibold mt-[12px] mb-[14px] md:mb-[10px] text-white">
								From day one, we’ll help you:
							</p>
							{financialInfos.map((info, index) => {
								return (
									<div
										key={index}
										className="flex items-start gap-[16px] md:gap-[16px] space-y-[18px]"
									>
										<img
											src={info.imgSrc}
											alt="icon"
											className="w-[22px] h-auto object-cover mt-[2px]"
										/>

										<p className="text-white text-[13px] md:text-[16px] font-open-sans font-normal">
											{info.title}
										</p>
									</div>
								);
							})}
							<p className="text-[13px] md:text-[16px] font-open-sans font-semibold mt-0 md:mt-[6px] mb-[26px] md:mb-[10px] text-white">
								For first-year founders only - includes a 15-day free trial.
							</p>
						</div>

						<div className="order-3 flex flex-col items-center lg:items-start gap-[12px]">
							<div className="flex flex-col xs:flex-row gap-[20px] pb-[4px] md:pb-[12px]">
								<Button
									type="primary"
									size="medium"
									className="w-[156px] md:w-[279px] h-[36px] md:h-[55px]"
								>
									Startup founders
								</Button>
								<Button
									type="secondary"
									size="medium"
									className="w-[156px] md:w-[279px] h-[36px] md:h-[55px]"
								>
									SMBs
								</Button>
							</div>
							<p className="text-[#FFDD00] text-center md:text-left font-open-sans text-[14px] italic mb-[8px]">
								Limited spots available - don’t miss out.
							</p>
						</div>
					</div>

					<div className="hidden xl:block absolute top-0 right-0 2xl:right-[-7%]">
						<img
							src="/images/industry/architects/financial-needs/financial-img.svg"
							alt="Industries we serve"
							className="w-full max-w-[400px] 2xl:max-w-[480px] h-auto 2xl:max-h-[484px] mt-[100px] object-contain"
						/>
					</div>
				</div>
			</div>
		</section>
	);
};

export default FinancialNeedsSection;
