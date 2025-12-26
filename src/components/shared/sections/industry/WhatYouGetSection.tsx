import React, { useState } from 'react';

interface questionAnswerInfos {
	title: string;
	subtitle: string;
	answer: string;
	points: string[];
}

interface WhatYouGetSectionProps {
	infos: questionAnswerInfos[];
}

const WhatYouGetSection: React.FC<WhatYouGetSectionProps> = ({ infos }) => {
	const [openIndex, setOpenIndex] = useState(0);
	const handleToggle = (index: number) => {
		setOpenIndex(openIndex === index ? -1 : index);
	};

	return (
		<section className="max-w-[1132px] mx-auto w-full grid grid-cols-1 mt-[28px] md:mt-[88px] mb-[36px] md:mb-[100px] max-2xl:px-[20px]">
			<div className="text-left md:text-center w-full md:w-1/2 mx-auto">
				<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat font-bold text-black mb-0 md:mb-[10px]">
					What You Get Every Month
				</h1>
			</div>
			<div className="flex flex-col mt-0 md:mt-[24px]">
				{infos.map((item, index) => (
					<div key={index} className="border-b-[1px] border-[#E5E5E5]">
						<div
							onClick={() => handleToggle(index)}
							className={`text-left flex justify-between px-0 md:px-6 pb-[4px] md:pb-[12px] items-center cursor-pointer`}
						>
							<div>
								<p className="text-[14px] md:text-[16px] 2xl:text-[18px] font-semibold text-black font-montserrat mt-[18px] mb-[4px] md:mb-[6px]">
									{item.title}
								</p>
								<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-regular">
									{item.subtitle}
								</p>
							</div>

							<div>
								{openIndex === index ? (
									<i className="fa-regular fa-chevron-down text-black transform rotate-180 transition-transform duration-300" />
								) : (
									<i className="fa-regular fa-chevron-down text-black transform transition-transform duration-300" />
								)}
							</div>
						</div>

						{openIndex === index && (
							<div className="px-0 md:px-6 pb-[6px] text-body-text">
								<p className="text-[13px] md:text-[16px] font-open-sans mb-[10px] md:mb-[18px] w-full max-w-[1070px]">
									{item.answer}
								</p>
								{item.points.length > 0 && (
									<ul>
										<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-bold mb-[4px] md:mb-[18px]">
											Use this to:
										</p>
										{item.points.map((point, i) => (
											<li
												key={i}
												className=" text-body-text text-[13px] md:text-[16px] font-open-sans font-regular mb-[4px] md:mb-[18px] flex items-center"
											>
												<img
													src="/images/industry/distributors/what-you-get/black-dot.png"
													alt="bullet"
													className="hidden md:block mr-[12px]"
												/>
												<img
													src="/images/industry/distributors/what-you-get/black-dot-small.png"
													alt="bullet"
													className="block md:hidden mr-[10px]"
												/>
												{point}
											</li>
										))}
									</ul>
								)}
							</div>
						)}
					</div>
				))}
			</div>
		</section>
	);
};

export default WhatYouGetSection;
