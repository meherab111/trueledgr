import Button from '../../button';
import React from 'react';

interface financeInfos {
	imgSrc: string;
	title: string;
	points: string[];
}

interface LaunchpadFinanceSectionProps {
	infos: financeInfos[];
}

const LaunchpadFinanceSection: React.FC<LaunchpadFinanceSectionProps> = ({ infos }) => {
	return (
		<section className="custom-container mx-auto w-full pt-[18px] xs:pt-[26px] md:pt-[76px] lg:pt-[106px] xl:pt-[156px] pb-0 md:pb-[10px] max-2xl:px-[20px]">
			<div className="text-left md:text-center w-full">
				<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-black mb-[8px] md:mb-[12px]">
					What’s Included in Your LaunchPad Finance Pod
				</h1>
				<p className="text-body-text text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[28px] md:mb-[62px]">
					Everything You Need. Nothing You Don’t.
				</p>
			</div>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[16px] xs:gap-[32px] md:gap-[54px]">
				{infos.map((info, index) => (
					<div
						key={index}
						className="text-left flex flex-row sm:flex-col gap-[14px] xs:gap-[30px] md:gap-[10px]"
					>
						<img
							src={info.imgSrc}
							alt="icon"
							className="mb-0 md:mb-[10px] w-[62px] h-[62px] md:w-[72px] md:h-[72px] object-cover"
						/>

						<div>
							<p className="font-montserrat font-semibold text-[14px] md:text-[16px] 2xl:text-[18px] text-black">
								{info.title}
							</p>
							<ul className="flex flex-col gap-[8px] md:gap-[12px] mt-2">
								{info.points.map((point, i) => (
									<li
										key={i}
										className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal flex items-start"
									>
										<img
											src="/images/launchpad/startups/launchpad-finance/black-dot.png"
											alt="bullet"
											className="mr-[12px] mt-[9px]"
										/>
										<span>{point}</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				))}
			</div>
			<div className="flex justify-center mt-[30px] md:mt-[86px]">
				<Button
					type="secondary"
					size="medium"
					className="w-[253px] md:w-[364px] h-[36px] md:h-[51px] !px-0 !py-0"
				>
					Want to learn more? Talk to us.
				</Button>
			</div>
		</section>
	);
};

export default LaunchpadFinanceSection;
