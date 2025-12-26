import Button from '../../button';
import withoutLaunchpadInfos from '../../../../apis/launchpad/startups/whyFoundersRegret/withoutLaunchpadInfos.json';
import withLaunchpadInfos from '../../../../apis/launchpad/startups/whyFoundersRegret/withLaunchpadInfos.json';
import React from 'react';

interface WhyFoundersRegretSectionProps {
	subtitle: string;
	para1: string;
	para2: string;
	para3: string;
}

const WhyFoundersRegretSection: React.FC<WhyFoundersRegretSectionProps> = ({ subtitle, para1, para2, para3 }) => {
	return (
		<section className="w-full mt-0 md:mt-[10px] pt-[26px] md:pt-[80px] pb-[6px] md:pb-[48px] lg:pb-[82px] bg-[url(/images/services/bookkeeping/outsourced-service/outsourced-bg.png)] bg-no-repeat bg-cover bg-center max-2xl:px-[20px]">
			<div className="custom-container mx-auto">
				<div className="text-left sm:text-center xl:text-left w-full">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] max-xl:mx-auto font-montserrat capitalize font-bold text-black mb-[6px] md:mb-[12px] w-full md:max-w-[1000px]">
						Why Most Founders Regret Delaying Their Finance Setup And What You Can Do Differently
					</h1>
					<p className="text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[10px] md:mb-[16px] text-body-text">
						{subtitle}
					</p>
				</div>

				<div className="grid grid-cols-1 xl:grid-cols-2 text-center gap-[10px]">
					<div>
						<div className="text-left sm:text-center xl:text-left w-full">
							<p className="text-[13px] md:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[18px] text-body-text w-full md:min-w-[700px]">
								You left the comfort zone behind to build something bigger. Starting a business is the
								hardest step, and you’ve already done it. But most founders wait too long to fix their
								finances, and by then, it’s already cost them time, cash flow chaos and investor trust.
							</p>
							<p className="text-[13px] md:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[16px] text-body-text">
								Now let us walk beside you.
							</p>
							<p className="text-[13px] md:text-[16px] font-open-sans font-medium text-body-text mb-[4px] md:mb-[16px] w-full md:min-w-[700px]">
								{para1}
							</p>

							<div className="block lg:hidden">
								<img
									src="/images/launchpad/startups/why-founders-regret/regret-img-mobile.png"
									alt="Industries we serve"
									className="w-full xs:w-[390px] h-auto xs:h-[314px] object-cover mx-auto my-[20px]"
								/>
							</div>
						</div>
						<div className="flex flex-col justify-center border-b-[1px] border-[#E2E2E2]">
							<p className="text-left sm:text-center xl:text-left font-open-sans text-[14px] md:text-[18px] 2xl:text-[20px] font-semibold mb-[22px] text-body-text">
								Here’s why fixing your finances early matters:
							</p>
							{withoutLaunchpadInfos.map((info, index) => {
								return (
									<div
										key={index}
										className="flex text-left sm:text-center sm:justify-center xl:justify-start xl:text-left mr-[130px] w-full"
									>
										<i className="fa-solid fa-circle-xmark text-[#CD080B] rounded-full mr-[16px] text-[18px] md:mt-1" />
										<p className="text-[13px] md:text-[16px] font-open-sans font-normal mb-[14px] 2xl:mb-[16px] text-body-text">
											{info.title}
										</p>
									</div>
								);
							})}
							<p className="text-left sm:text-center xl:text-left text-[13px] md:text-[16px] font-open-sans font-normal mb-[24px] md:mb-[22px] text-body-text">
								{para2}
							</p>
						</div>

						<div className="flex flex-col justify-center border-b-[1px] border-[#E2E2E2]">
							<p className="text-[14px] md:text-[20px] text-left sm:text-center xl:text-left font-semibold font-open-sans mt-[24px] md:mt-[22px] mb-[16px] md:my-[22px] text-body-text">
								What LaunchPad for Startups Gives You:
							</p>
							{withLaunchpadInfos.map((info, index) => {
								return (
									<li
										key={index}
										className="flex text-left sm:text-center xl:text-left sm:justify-center xl:justify-start mb-[12px] md:mb-[22px]"
									>
										<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-1 mr-[16px] text-[18px]" />

										<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-semibold">
											{info.title} <span className="font-normal">{info.description}</span>
										</p>
									</li>
								);
							})}
						</div>

						<div className="flex justify-center lg:hidden mt-[18px] md:mt-[40px]">
							<Button size={'medium'} type={'secondary'}>
								Start Smart - Get Your Finance Setup Today
							</Button>
						</div>
						<p className="text-btn-blue font-open-sans sm:text-center xl:text-left text-[12px] md:text-[14px] 2xl:text-[16px] font-semibold italic mt-[14px] mb-[18px]">
							{para3}
						</p>
					</div>
					<div className="hidden xl:block relative">
						<img
							src="/images/launchpad/startups/why-founders-regret/launchpad-img.png"
							alt="check-icon"
							className="absolute top-[30px] left-[10%] md:left-[90px] 2xl:left-[126px] w-full max-w-[480px] 2xl:max-w-[580px] h-auto 2xl:max-h-[587px] object-contain rounded-xl"
						/>

						<Button
							size={'medium'}
							type={'secondary'}
							className="absolute bottom-[84px] left-[10%] 2xl:left-[154px] w-full max-w-[560px] !px-[20px]"
						>
							Start Smart — Book Your Free Finance Consultation No
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
};

export default WhyFoundersRegretSection;
