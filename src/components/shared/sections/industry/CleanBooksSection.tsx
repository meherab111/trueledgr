import Button from '../../button';
import React from 'react';

interface cleanBooksInfos {
	title: string;
	description: string;
}

interface CleanBooksSectionProps {
	title: string;
	subtitle: string;
	para1: string;
	para2: string;
	infos: cleanBooksInfos[];
	para3: string;
	para4: string;
}

const CleanBooksSection: React.FC<CleanBooksSectionProps> = ({
	title,
	subtitle,
	para1,
	para2,
	infos,
	para3,
	para4
}) => {
	return (
		<section className="bg-[url(/images/services/bookkeeping/outsourced-service/outsourced-bg.png)] bg-no-repeat bg-cover bg-center py-[30px] md:py-[46px] lg:py-[90px] max-2xl:px-[20px]">
			<div className="custom-container mx-auto">
				<div>
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-black mb-[8px] md:mb-[12px] leading-[22px] md:leading-[36px] lg:leading-[42px]">
						{title}
					</h1>
					<p className="text-body-text text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[10px] md:mb-[16px]">
						{subtitle}
					</p>
					<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[16px]">
						{para1}
					</p>
					<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[20px] md:mb-[38px]">
						{para2}
					</p>
					<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-bold mb-[14px] md:mb-[20px]">
						Here’s what you’re dealing with:
					</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 text-left items-start lg:items-start gap-[4px] md:gap-x-[34px] gap-y-[18px] md:gap-y-[22px] mb-[30px] md:mb-[36px]">
					{infos.map((info, index) => {
						return (
							<div key={index} className="flex items-start gap-[12px]">
								<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-[2px] text-[18px] md:text-[22px]" />
								<div>
									<p className="text-black text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat font-semibold mb-[4px] md:mb-[12px]">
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

				<div>
					<p className="text-body-text text-[13px] md:text-[16px] font-montserrat font-semibold mb-[8px] md:mb-[10px]">
						{para3}
					</p>
					<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[24px] md:mb-[32px] w-full md:max-w-[700px]">
						{para4}
					</p>

					<div className="flex justify-center md:justify-start">
						<Button size={'medium'} type={'secondary'} className="max-xl:!text-[12px]">
							Book your Free Strategy Call
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
};

export default CleanBooksSection;
