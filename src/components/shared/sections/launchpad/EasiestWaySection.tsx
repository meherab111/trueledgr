import Button from '../../button';
import React from 'react';

interface EasiestWaySectionProps {
	para1: string;
	para2: string;
	para3: string;
	buttonText: string;
}

const EasiestWaySection: React.FC<EasiestWaySectionProps> = ({ para1, para2, para3, buttonText }) => {
	return (
		<section className="relative w-full max-2xl:px-[20px]">
			<div className="absolute top-[-58px] md:top-[-166px] left-0 w-full z-[-1]">
				<img
					src="/images/launchpad/startups/easiest-way/launchpad-smart-bg.png"
					alt="banner"
					className="w-full h-[172px] md:h-[465px] object-cover"
				/>
			</div>

			<div className="custom-container mx-auto bg-white mt-[58px] md:mt-[166px] card-shadow pt-[14px] md:pt-[44px] pb-[18px] md:pb-[46px] px-[16px] md:px-[66px] w-full xs:max-w-[470px] xs-340px:max-w-[780px] md:max-w-[1330px] h-auto grid grid-cols-1 xl:grid-cols-[0.7fr_1fr] justify-center items-center rounded-sm md:rounded-2xl">
				<img
					src="/images/launchpad/startups/easiest-way/launchpad-img.svg"
					alt="Industries we serve"
					className="w-full max-w-[196px] mx-auto md:max-w-[300px] lg:max-w-[400px] 2xl:max-w-[448px] h-auto max-h-[176px] md:max-h-[332px] xl:max-h-[432px] object-contain xl:mb-[44px]"
				/>

				<div className="w-full text-left">
					<div>
						<h1 className="text-[18px] md:text-[24px] 2xl:text-[28px] capitalize font-montserrat font-bold text-black mb-[6px] xl:mb-[12px] max-sm:max-w-[410px] xl:leading-[42px]">
							The Easiest Way to Stay Compliant, and in Control - Without Hiring a Full Team
						</h1>
						<p className="text-body-text text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[10px] xl:mb-[16px]">
							{para1}
						</p>
						<p className="text-body-text text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[10px] xl:mb-[16px]">
							That’s where we come in.
						</p>
						<p className="text-body-text text-[13px] md:text-[14px] 2l:text-[16px] font-open-sans font-normal mb-[8px] xl:mb-[16px]">
							{para2}
						</p>
						<p className="text-body-text text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[8px] xl:mb-[16px]">
							No more messy spreadsheets and missed deadlines. Just a reliable partner who keeps your
							books clean and your cash flow clear.
						</p>
						<p className="text-body-text text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[18px] xl:mb-[44px]">
							{para3}
						</p>
					</div>

					<div className="flex justify-center md:justify-start">
						<Button
							type="secondary"
							size="medium"
							className="xs:w-[400px] md:w-[542px] h-auto md:h-[51px] !px-[20px] mb-[18px] md:mb-[26px]"
						>
							{buttonText}
						</Button>
					</div>

					<p className="text-black text-center md:text-left font-open-sans text-[12px] md:text-[13px] 2xl:text-[14px] italic font-semibold mb-[8px]">
						Limited LaunchPad slots available.
					</p>
				</div>
			</div>
		</section>
	);
};

export default EasiestWaySection;
