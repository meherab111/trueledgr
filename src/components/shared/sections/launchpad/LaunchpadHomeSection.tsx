import userInfos from '../../apis/home/testimonials/userInfos.json';
import Button from '../../button';
import React from 'react';

interface LaunchpadHomeSectionProps {
	title: string;
	para1: string;
	buttonText: string;
	para2: string;
}

const LaunchpadHomeSection: React.FC<LaunchpadHomeSectionProps> = ({ title, para1, buttonText, para2 }) => {
	const starArr = Array(5).fill(null);

	return (
		<section className="relative h-auto md:min-h-[750px] 2xl:h-[773px] bg-[url(/images/home/trusted-offshore/banner-bg-mobile.png)] md:bg-[url(/images/launchpad/startups/startups-home/banner-bg.png)] bg-no-repeat bg-cover bg-center z-[1] max-2xl:px-[20px] max-2xl:pb-[20px] pt-[48px] md:pt-[54px]">
			<div className="custom-container mx-auto grid grid-cols-1 xl:grid-cols-[1.1fr_1fr] items-center justify-between md:gap-0 pt-0 lg:pt-[20px] xl:pt-[74px]">
				<div className="md:flex xl:block flex-col md:text-center xl:text-left items-center">
					<p className="subtitle text-[12px] xs:text-[14px] md:text-[20px] 2xl:text-[22px] text-white font-montserrat font-semibold mt-[20px] md:mt-[30px] mb-[6px] xs:mb-[10px]">
						Built for Founders. Designed to Scale.
					</p>
					<h1 className="text-[18px] md:text-[40px] 2xl:text-[48px] font-bold font-montserrat text-bold text-white mt-[4px] md:mt-[8px] mb-[10px] md:mb-[22px] w-full max-w-[300px] sm:min-w-[790px] leading-[22px] sm:leading-[48px] 2xl:leading-[58px]">
						{title}
					</h1>
					<p className="subtitle text-[12px] xs:text-[13px] md:text-[14px] 2xl:text-[16px] text-white font-open-sans font-normal mb-[10px] md:mb-[14px]">
						{para1}
					</p>
					<p className="subtitle text-[12px] xs:text-[13px] md:text-[14px] 2xl:text-[16px] text-white font-open-sans font-normal pb-0 xs:pb-[18px] md:pb-[20px]">
						No long contracts. Transparent pricing starting at just $15/hour.
						<br />
						Try us completely risk-free - <span className="font-bold">15 days free trial</span> with no
						obligation.
					</p>

					<div className="block xl:hidden">
						<img
							src="/images/launchpad/startups/startups-home/startups-img.svg"
							alt="First Year Finance"
							className="w-full max-w-[350px] h-auto xs:max-h-[237px] object-contain mx-auto mb-[22px] xs:mb-[52px] md:mb-[12px]"
						/>
					</div>

					<div className="flex flex-row justify-center md:justify-start items-center gap-3 md:gap-6 mb-[26px] md:mb-[40px]">
						<div className="flex items-center -space-x-2 md:-space-x-3">
							{userInfos.map((img, index) => {
								return (
									<img
										key={index}
										src={img.imgSrc}
										alt="User 1"
										className="w-[25px] xl:w-[44px] h-[25px] xl:h-[44px] rounded-full bg-white border-[0.5px] border-white"
									/>
								);
							})}
						</div>
						<div className="flex flex-col items-start text-center md:text-left gap-0 md:gap-[4px]">
							<div className="flex items-center">
								{starArr.map((_, index) => (
									<i
										key={index}
										className="fa-solid fa-star text-[#FBBC05] text-[10px] md:text-[16px] 2xl:text-[18px] mr-[2px] pt-[2px]"
									></i>
								))}
							</div>
							<p className="text-[10px] sm:text-[12px] md:text-[14px] 2xl:text-[16px] text-white font-open-sans font-bold md:font-normal capitalize pt-[2px] mb-0">
								From 1k+ review
							</p>
						</div>
					</div>
					<div className="flex justify-center md:justify-start">
						<Button size={'medium'} type={'secondary'} className="max-sm:bg-btn-green max-xl:!text-[12px]">
							{buttonText}
						</Button>
					</div>
					<p className="text-[#FBBC05] font-open-sans text-[12px] md:text-[14px] 2xl:text-[16px] text-center md:text-left font-semibold italic mt-[22px] mb-[20px] md:mb-[4px]">
						{para2}
					</p>
				</div>

				<div className="hidden xl:block relative">
					<img
						src="/images/launchpad/startups/startups-home/startups-img.svg"
						alt="First Year Finance"
						className="w-full max-w-[450px] md:max-w-[490px] 2xl:max-w-[650px] h-auto object-contain mt-[60px] ml-[40px] md:ml-[60px] 2xl:ml-[120px]"
					/>
					<img
						src="/images/launchpad/startups/startups-home/star-img-1.png"
						alt="First Year Finance"
						className="absolute top-[70px] left-[170px] z-[-1]"
					/>
					<img
						src="/images/launchpad/startups/startups-home/star-img-2.png"
						alt="First Year Finance"
						className="absolute bottom-[-20px] right-[-90px] z-[-1]"
					/>
				</div>
			</div>
		</section>
	);
};

export default LaunchpadHomeSection;
