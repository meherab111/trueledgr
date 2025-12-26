import Button from '../../button';
import React from 'react';

interface sourceInfos {
	title: string;
	description: string;
}

interface OutsourceBookSectionProps {
	subtitle: string;
	para1: string;
	infos: sourceInfos[];
}

const OutsourceBookSection: React.FC<OutsourceBookSectionProps> = ({ subtitle, para1, infos }) => {
	return (
		<section className="relative w-full bg-white max-2xl:px-[20px] mb-[36px] lg:mb-[102px] pt-[20px]">
			<div className="custom-container mx-auto w-full grid grid-cols-1 xl:grid-cols-[1.8fr_0.8fr]">
				<div>
					<div className="text-left w-full mx-auto">
						<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-black mb-[8px] md:mb-[12px] leading-[22px] md:leading-[42px] w-full lg:min-w-[1000px]">
							Why Trust Trueledgr for Outsourcing Bookkeeping & Accounting Services?
						</h1>
						<p className="text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[10px] md:mb-[12px] text-body-text">
							{subtitle}
						</p>
						<p className="text-[13px] md:text-[16px] font-open-sans font-normal mb-[26px] md:mb-[30px] text-body-text">
							{para1}
						</p>
					</div>
					<div className="relative mb-[20px]">
						<div className="block xl:hidden mb-[16px] bg-[#E3F2FD] rounded-lg p-[12px]">
							<div className="flex mx-auto justify-center bg-white shadow-xl rounded-xl w-full max-w-[272px] h-auto min-h-[272px]">
								<img
									src="/images/industry/distributors/outsource-distributors/outsource-img.svg"
									alt="check-icon"
									className="w-[224px] h-auto object-contain"
								/>
							</div>
						</div>
					</div>
					{infos.map((info, index) => {
						return (
							<div
								key={index}
								className="flex items-start gap-[10px] mb-0 md:mb-[18px] mt-[12px] md:mt-0"
							>
								<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-[2px] text-[22px]" />
								<div>
									<p className="text-black text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat font-semibold mb-[4px] md:mb-[12px]">
										{info.title}
									</p>
									<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[4px] md:mb-[12px] w-full max-w-[930px]">
										{info.description}
									</p>
								</div>
							</div>
						);
					})}
					<div className="text-center xl:text-left mt-[18px]">
						<Button size={'medium'} type={'secondary'}>
							Book your free call
						</Button>
					</div>
				</div>
				<div className="absolute hidden 2xl:block top-0 right-0">
					<img
						src="/images/industry/distributors/outsource-distributors/blue-rectangle.jpg"
						alt="check-icon"
						className="xl:w-[537px] 2xl:w-[374px] h-full min-h-[920px] object-cover"
					/>
				</div>
				<div className="absolute hidden 2xl:flex top-[226px] right-[70px] bg-white items-center shadow-xl rounded-xl w-full max-w-[425px] h-auto min-h-[425px]">
					<img
						src="/images/industry/distributors/outsource-distributors/outsource-img.svg"
						alt="check-icon"
						className="w-[350px] h-auto mx-auto object-contain"
					/>
				</div>
				<div className="absolute hidden 2xl:block top-[68px] right-[40px]">
					<img
						src="/images/services/bookkeeping/industry-focused/vector.png"
						alt="check-icon"
						className="w-[200px] h-[706px]"
					/>
				</div>
			</div>
		</section>
	);
};

export default OutsourceBookSection;
