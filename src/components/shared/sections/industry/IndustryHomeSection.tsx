import userInfos from '../../apis/home/testimonials/userInfos.json';
import Button from '../../button';
import React from 'react';

interface IndustryHomeSectionProps {
	heading: string;
	title: string;
	para1: string;
	imgElement1: React.ReactNode;
	imgElement2: React.ReactNode;
}

const IndustryHomeSection: React.FC<IndustryHomeSectionProps> = ({
	heading,
	title,
	para1,
	imgElement1,
	imgElement2
}) => {
	const starArr = Array(5).fill(null);

	return (
		<section className="relative h-auto md:min-h-[740px] 2xl:min-h-[773px] bg-[url(/images/home/trusted-offshore/banner-bg-mobile.png)] md:bg-[url(/images/industry/distributors/stone-distributors/distributors-banner-bg.png)] bg-no-repeat bg-cover bg-center z-[1] max-2xl:px-[20px] max-2xl:pb-[20px] pt-[48px] md:pt-[54px]">
			<div className="custom-container mx-auto grid grid-cols-1 xl:grid-cols-2 items-center justify-between md:gap-0 pt-[20px] xl:pt-[74px]">
				<div className="md:flex xl:block flex-col md:text-center xl:text-left items-center">
					<p className="subtitle text-[12px] xs:text-[13px] md:text-[20px] 2xl:text-[22px] text-white font-montserrat font-semibold mb-[6px] xs:mb-[10px]">
						{heading}
					</p>
					<h1 className="text-[18px] md:text-[40px] 2xl:text-[48px] font-bold font-montserrat text-bold text-white mt-[4px] md:mt-[8px] mb-[10px] md:mb-[22px] w-full xl:min-w-[790px] leading-[22px] sm:leading-[40px] md:leading-[48px] 2xl:leading-[58px]">
						{title}
					</h1>
					<p className="subtitle text-[12px] xs:text-[13px] lg:text-[14px] 2xl:text-[16px] text-white font-open-sans font-normal mb-[12px] md:mb-[18px]">
						{para1}
					</p>
					<p className="subtitle text-[12px] xs:text-[13px] lg:text-[14px] 2xl:text-[16px] text-white font-open-sans font-normal pb-[4px] xs:pb-[18px] md:pb-[34px]">
						Our industry-specific insights provide financial clarity and control, empowering you to make
						informed decisions, boost profitability, and scale your business with confidence.
					</p>

					<div className="block xl:hidden">{imgElement2}</div>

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
										className="fa-solid fa-star text-[#FBBC05] text-[10px] xl:text-[18px] mr-[2px] pt-[2px]"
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
							Book a Free Finance Strategy Call
						</Button>
					</div>
					<p className="text-[#FBBC05] font-open-sans text-[12px] md:text-[14px] 2xl:text-[16px] text-center md:text-left font-semibold italic mt-[18px] mb-[30px] md:mb-[4px]">
						Transparent pricing with 15 days fee trial
					</p>
				</div>

				<div className="hidden xl:block relative">{imgElement1}</div>
			</div>
		</section>
	);
};

export default IndustryHomeSection;
