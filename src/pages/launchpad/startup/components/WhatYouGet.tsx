import Button from '../../../../components/shared/button';
import leftInfos from '../../../../apis/launchpad/startups/whatYouGet/leftInfos.json';
import rightInfos from '../../../../apis/launchpad/startups/whatYouGet/rightInfos.json';

const WhatYouGet = () => {
	return (
		<div className="custom-container mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] items-center pt-[20px] mb-[10px] md:mb-[40px] max-2xl:px-[20px]">
			<div>
				<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-bold font-montserrat text-black mb-[8px] md:mb-[10px]">
					What You Get And For How Much
				</h1>
				<p className="text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[8px] md:mb-[6px] text-body-text">
					A Full Finance Pod. Just $15/hour.
				</p>
				<p className="text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[20px] text-body-text">
					We built LaunchPad for ambitious founders who need a complete finance team, not just a bookkeeper.
				</p>

				<div className="mb-[8px] md:mb-[34px] pr-0 md:pr-[200px]">
					<p className="text-[16px] font-open-sans font-semibold mb-[22px] md:mb-[30px] text-body-text">
						What you get in a full finance pod:
					</p>
					{leftInfos.map((info, index) => {
						return (
							<div
								key={index}
								className="flex items-start gap-[16px] md:gap-[10px] mb-[16px] md:mb-[18px] border-b-[1px] border-[#E2E2E2]"
							>
								<div>
									<img
										src={info.imgSrc}
										alt="icon"
										className="w-[22px] h-auto object-cover md:mt-[2px]"
									/>
								</div>

								<p className="text-black text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat font-semibold mb-[24px] md:mb-[18px] w-full max-sm:max-w-[240px]">
									{info.title}
								</p>
							</div>
						);
					})}
				</div>

				<div className="hidden xl:block">
					<p className="text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[16px] w-full max-w-[700px] text-body-text">
						Your plan covers up to 100 hours/month, is valid for 12 full months, and starts with a 15-day
						free trial - so you can experience the impact before committing.
					</p>
					<p className="text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-nromal mb-[4px] md:mb-[34px] text-body-text">
						No hidden fees. No long contracts. Just clean execution
					</p>
					<Button type="secondary" size="medium">
						Book Your Free Consultation
					</Button>
					<p className="text-[16px] mt-[14px] italic text-body-text font-semibold text-open-sans">
						Limited Slots Availability.
					</p>
				</div>
			</div>

			<div className="bg-[#e3f2fd] px-[12px] md:px-[40px] pt-[20px] md:pt-[30px] pb-[22px] md:pb-[54px] rounded-md">
				<p className="text-[14px] md:text-[18px] 2xl:text-[20px] font-semibold font-open-sans text-black mb-[16px] md:mb-[28px]">
					What’s you get in LaunchPad:
				</p>
				<ul className="space-y-[12px] md:space-y-[34px]">
					{rightInfos.map((point, i) => (
						<li
							key={i}
							className="flex items-start gap-[12px] text-body-text text-[13px] md:text-[16px] font-montserrat font-medium"
						>
							<i className="fa-solid fa-circle-check text-btn-blue rounded-full md:mt-1 text-[18px]" />
							{point}
						</li>
					))}
				</ul>
			</div>

			<div className="flex flex-col items-center lg:items-start xl:hidden pt-[30px]">
				<Button type="secondary" size="medium">
					Book Your Free Consultation
				</Button>
				<p className="text-[12px] mt-[18px] italic text-body-text font-semibold text-open-sans">
					Limited Slots Availability.
				</p>
			</div>
		</div>
	);
};

export default WhatYouGet;
