import React from 'react';

interface preferredServices {
	imgSrc: string;
	title: string;
	description: string;
}

interface PreferredServicesSectionProps {
	title: string;
	infos: preferredServices[];
}

const PreferredServicesSection: React.FC<PreferredServicesSectionProps> = ({ title, infos }) => {
	return (
		<section className="custom-container mx-auto w-full pt-[26px] md:pt-[90px] pb-[10px] max-2xl:px-[20px]">
			<div className="text-left md:text-center">
				<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat mx-auto capitalize font-bold text-black mb-[22px] md:mb-[48px] w-full max-w-[1060px]">
					{title}
				</h1>
			</div>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px] md:gap-[28px]">
				{infos.map((service, index) => (
					<div
						key={index}
						className="bg-white flex flex-row md:flex-col card-shadow rounded-lg px-[12px] xs:px-[18px] md:px-[32px] py-[24px] md:py-[28px] gap-[18px] md:gap-0 text-left transition-shadow duration-300"
					>
						<img
							src={service.imgSrc}
							alt={service.title}
							className="mt-[2px] mb-[26px] w-[50px] h-[50px] md:w-[72px] md:h-[72px]"
						/>

						<div>
							<p className="text-black font-semibold text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat mb-[8px] md:mb-[18px] max-w-[340px] leading-[22px]">
								{service.title}
							</p>
							<p className="font-open-sans text-body-text font-normal text-[13px] md:text-[14px] 2xl:text-[16px]">
								{service.description}
							</p>
						</div>
					</div>
				))}
			</div>
		</section>
	);
};

export default PreferredServicesSection;
