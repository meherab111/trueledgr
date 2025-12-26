import Button from '../../button';
import React from 'react';

interface PricingSectionProps {
	title: string;
	subtitle: string;
	buttonText: string;
}

const PricingSection: React.FC<PricingSectionProps> = ({ title, subtitle, buttonText }) => {
	return (
		<section className="custom-container mx-auto pt-[28px] md:pt-[40px] pb-[34px] md:pb-[100px] max-2xl:px-[20px]">
			<div className="w-full text-center md:text-left grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] items-center gap-[10px] pl-[12px] md:pl-[20px] xl:pl-[42px] pr-[12px] md:pr-[20px] xl:pr-[30px] py-[22px] xl:py-[66px] bg-btn-blue rounded-lg md:h-[490px] xl:h-[378px]">
				<div>
					<h1 className="text-[18px] md:text-[22px] lg:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-white mb-[10px] xl:mb-[20px] leading-[22px] md:leading-[42px]">
						{title}
					</h1>
					<p className="text-white text-[13px] md:text-[16px] 2xl:text-[18px] font-open-sans font-medium mb-[16px] xl:mb-[12px] md:leading-[32px]">
						{subtitle}
					</p>
				</div>

				<div className="flex flex-col mx-auto justify-center items-center text-center bg-white w-full md:max-w-[596px] xl:max-w-[530px] h-auto min-h-[130px] xs:min-h-[156px] md:min-h-[229px] rounded-lg gap-[16px] md:gap-[36px]">
					<h2 className="text-[22px] md:text-[34px] 2xl:text-[46px] capitalize font-montserrat font-bold text-btn-blue mt-[10px] xs:mt-0">
						$15/
						<span className="text-btn-blue text-[16px] md:text-[18px] 2xl:text-[20px] font-open-sans font-normal">
							hour
						</span>
						<img src="/images/industry/distributors/pricing/price-underline.png" alt="underline" />
					</h2>
					<div className="px-[20px]">
						<Button
							type="primary"
							size="medium"
							className="w-full md:max-w-[460px] xl:max-w-[426px] h-auto xl:min-h-[50px] lg:!px-[10px]"
						>
							{buttonText}
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
};

export default PricingSection;
