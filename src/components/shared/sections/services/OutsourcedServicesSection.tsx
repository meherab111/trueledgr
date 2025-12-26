import React from 'react';

interface OutsourcedInfos {
	title: string;
	description: string;
}

interface OutsourcedServicesSectionProps {
	title: string;
	subtitle1: string;
	subtitle2: string;
	para1: string;
	para2: string;
	para3: string;
	infos: OutsourcedInfos[];
}

const OutsourcedServicesSection: React.FC<OutsourcedServicesSectionProps> = ({
	title,
	subtitle1,
	subtitle2,
	para1,
	para2,
	para3,
	infos
}) => {
	return (
		<section className="w-full pt-[30px] pb-0 md:py-[78px] bg-[url(/images/services/bookkeeping/outsourced-service/outsourced-bg.png)] bg-no-repeat bg-cover bg-center max-2xl:px-[20px]">
			<div className="custom-container mx-auto">
				<div className="text-left md:text-center w-full">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat font-bold text-black mb-[6px]">
						{title}
					</h1>
					<p className="text-body-text text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[20px]">
						{subtitle1} <br />
						{subtitle2}
					</p>
				</div>
				<div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr]">
					<div className="py-[18px] md:py-[36px] order-2 xl:order-1">
						<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[18px]">
							{para1}
						</p>
						<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[18px]">
							{para2}
						</p>
						<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[22px] md:mb-[24px]">
							{para3}
						</p>

						<div className="grid grid-cols-1 text-left items-start lg:items-start gap-[4px] md:gap-x-[34px] gap-y-[18px] md:gap-y-[28px] mb-[20px] md:mb-[36px]">
							{infos.map((info, index) => {
								return (
									<div key={index} className="flex items-start gap-[12px] w-full max-w-[650px]">
										<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-[2px] text-[18px]" />
										<div>
											<p className="text-black text-[13px] md:text-[16px] font-open-sans font-semibold mb-[4px] md:mb-[12px]">
												{info.title}
											</p>
											<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal">
												{info.description}
											</p>
										</div>
									</div>
								);
							})}
						</div>
					</div>

					<div className="flex items-center justify-center 2xl:justify-end pt-0 lg:pt-[6px] pr-[38px] order-1 xl:order-2">
						<img
							src="/images/services/bookkeeping/outsourced-service/outsource-img.svg"
							alt="Industries we serve"
							className="w-full h-auto xs:w-[280px] xs:h-[280px] lg:w-[300px] 2xl:w-[400px] lg:h-[300px] 2xl:h-[400px] object-cover"
						/>
					</div>
				</div>
			</div>
		</section>
	);
};

export default OutsourcedServicesSection;
