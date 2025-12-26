import Button from '../../../components/shared/button';
import launchPadFeatures from '../../../apis/home/launchPad/launchPadFeatures.json';

const LaunchPad = () => {
	return (
		<section className="bg-white pt-[22px] pb-[44px] md:py-[46px] lg:py-[86px] max-2xl:px-[20px]">
			<div className="custom-container mx-auto">
				<div className="text-left md:text-center lg:text-left">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-black max-w-[940px] mb-[6px] md:mb-[10px]">
						Trueledgr LaunchPad: a simpler way to manage all your financial needs
					</h1>
					<p className="text-black text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-medium mb-[10px] md:mb-[16px]">
						You've seen what we do — now imagine getting it all, effortlessly handled In one place.
					</p>
					<p className="text-black text-[13px] md:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[14px]">
						If you're in your first year of business, this is the smartest time to set up your finances
						right - before the
						<br /> spreadsheets pile up, vendors multiply, or you lose sight of your cash flow.
					</p>

					<p className="text-black text-[13px] md:text-[16px] font-open-sans font-normal mb-0 md:mb-[28px]">
						<span className="font-bold text-[13px] md:text-[16px] 2xl:text-[18px]">
							Trueledgr LaunchPad
						</span>{' '}
						isn’t just monthly bookkeeping - it’s your complete finance system:
						<br />
						bookkeeping, AR/AP, payroll, and reporting, all handled by a dedicated finance pod that works
						like your internal team.
					</p>

					<div className="flex lg:hidden justify-center mb-[10px] md:mb-0">
						<img
							src="/images/home/launch-pad/launchpad-img.svg"
							alt="Industries we serve"
							className="w-full max-w-[347px] h-auto object-cover"
						/>
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-[4px] md:gap-[30px]">
					<div className="flex flex-col text-left md:items-center lg:items-start">
						<p className="text-body-text font-open-sans text-[14px] md:text-[16px] font-bold mb-[22px]">
							LaunchPad Features at a Glance:
						</p>

						{launchPadFeatures.map((feature, index) => {
							return (
								<div key={index} className="flex items-start gap-[10px] mb-[20px] md:mb-[24px]">
									<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-1 text-[18px] md:text-[22px]" />
									<div>
										<p className="text-black text-[14px] md:text-[16px] font-montserrat md:font-open-sans font-bold mb-[2px]">
											{feature.title}
										</p>
										<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal">
											{feature.description}
										</p>
									</div>
								</div>
							);
						})}

						<p className="text-body-text font-open-sans text-[13px] md:text-[16px] font-normal mt-[4px] mb-[4px] md:mb-[12px]">
							Ready to simplify your finances and grow with confidence?
						</p>

						<p className="text-body-text font-open-sans text-[13px] md:text-[16px] font-semibold italic md:mb-[8px]">
							Limited spots available — don’t miss out.
						</p>
					</div>

					<div className="relative flex flex-col justify-end items-center">
						<div className="hidden lg:block">
							<img
								src="/images/home/launch-pad/launchpad-img.svg"
								alt="Industries we serve"
								className="absolute top-[-38px] right-[110px] 2xl:right-[70px] w-full max-w-[400px] 2xl:max-w-[480px] h-auto max-h-[480px] object-cover"
							/>
						</div>
						<p className="text-body-text font-open-sans text-[13px] md:text-[16px] font-bold md:font-normal mb-[24px] md:mb-[18px]">
							Choose your business type below to see the tailored LaunchPad details:
						</p>
						<div className="flex flex-col xs:flex-row gap-[14px] xs:gap-[18px] md:gap-[30px]">
							<Button
								type="primary"
								size="medium"
								className="w-[156px] md:w-[239px] md:h-[55px] md:!px-0"
							>
								Startup founders
							</Button>
							<Button
								type="secondary"
								size="medium"
								className="w-[156px] md:w-[239px] md:h-[55px] md:!px-0"
							>
								Smbs
							</Button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default LaunchPad;
