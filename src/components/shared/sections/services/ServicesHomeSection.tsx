import Button from '../../../../components/shared/button';
import userInfos from '../../../../apis/home/testimonials/userInfos.json';
import React from 'react';

interface ServicesHomeSectionProps {
	prefixTitle: string;
	highlightTitle: string;
	suffixTitle: string;
	para1: string;
	para2: string;
	buttonText: string;
	imgElement1: React.ReactNode;
	imgElement2: React.ReactNode;
}

const ServicesHomeSection: React.FC<ServicesHomeSectionProps> = ({
	prefixTitle,
	highlightTitle,
	suffixTitle,
	para1,
	para2,
	buttonText,
	imgElement1,
	imgElement2
}) => {
	const starArr = Array(5).fill(null);

	return (
		<section className="w-full h-auto min-h-[560px] md:min-h-[773px] bg-[url(/images/services/bookkeeping/leading-services/banner-bg-mobile.png)] sm:bg-[url(/images/services/bookkeeping/leading-services/banner-bg.png)] bg-no-repeat bg-cover bg-center z-[1] max-2xl:px-[20px] max-2xl:pb-[20px] pt-[48px] md:pt-[54px]">
			<div className="custom-container mx-auto grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] items-center justify-between pt-[20px] xl:pt-[134px]">
				<div className="block xl:hidden">{imgElement2}</div>
				<div className="rounded-sm md:rounded-lg text-left bg-white mx-auto px-[18px] md:px-[46px] pt-[12px] pb-[26px] md:pt-[38px] md:pb-[42px] w-full max-w-[390px] md:max-w-[690px] 2xl:max-w-[800px]">
					<h1 className="text-[20px] md:text-[40px] 2xl:text-[48px] font-bold font-montserrat text-black mb-[6px] md:mb-[20px] w-full max-sm:max-w-[340px] md:leading-[58px]">
						{prefixTitle} <span className="text-btn-blue">{highlightTitle}</span> {suffixTitle}
					</h1>
					<p className="subtitle text-[13px] md:text-[16px] text-body-text font-open-sans font-normal mb-[18px] md:mb-[22px]">
						{para1} <br />
						{para2}
					</p>

					<div className="flex flex-row items-center gap-3 md:gap-6 mb-[18px] md:mb-[34px]">
						<div className="flex items-center -space-x-2 md:-space-x-3">
							{userInfos.map((img, index) => {
								return (
									<img
										key={index}
										src={img.imgSrc}
										alt="User 1"
										className="w-[25px] md:w-[44px] h-[25px] md:h-[44px] rounded-full bg-white border-[0.5px] border-white"
									/>
								);
							})}
						</div>
						<div className="flex flex-col items-start text-center md:text-left gap-0 md:gap-[4px]">
							<div className="flex items-center">
								{starArr.map((_, index) => (
									<i
										key={index}
										className="fa-solid fa-star text-[#FBBC05] text-[10px] md:text-[18px] mr-[2px] pt-[2px]"
									></i>
								))}
							</div>
							<p className="text-[10px] md:text-[16px] text-body-text font-open-sans font-bold md:font-normal capitalize pt-[2px] mb-0">
								From 1k+ review
							</p>
						</div>
					</div>

					<Button size={'medium'} type={'secondary'} className="max-sm:bg-btn-green">
						{buttonText}
					</Button>
				</div>

				<div className="hidden xl:block">{imgElement1}</div>
			</div>
		</section>
	);
};

export default ServicesHomeSection;
