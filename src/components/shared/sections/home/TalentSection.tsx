import talentInfos from '../../apis/home/talent/talentInfos.json';
import React from 'react';

interface TalentSectionProps {
	title: string;
}

const TalentSection: React.FC<TalentSectionProps> = ({ title }) => {
	return (
		<section className="bg-[#E3F2FD] pt-[28px] md:pt-[46px] lg:pt-[66px] pb-[16px] md:pb-[86px]">
			<div className="custom-container mx-auto">
				<div className="text-left md:text-center max-2xl:px-[20px]">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-black mb-[6px] md:mb-[10px]">
						{title}
					</h1>
					<p className="text-body-text text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[22px] sm:mb-[50px] lg:mb-[60px]">
						We don’t just hire fast — we hire right. Every Truedlegr team member goes through a rigorous
						7-step screening process to ensure they’re ready from day one.
					</p>
				</div>
				<div className="flex flex-row md:flex-col items-center max-2xl:px-[20px] max-md:overflow-x-scroll no-scrollbar mb-[16px] md:mb-0">
					<div className="flex md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[15px] md:gap-[30px]">
						{talentInfos.slice(0, 4).map((info, index) => (
							<div
								key={index}
								className="min-w-[240px] md:min-w-0 bg-white text-center card-shadow rounded-lg px-[14px] md:px-[22px] pb-[26px] xs:pb-[16px] py-[14px] md:py-[24px] transition-shadow duration-300"
							>
								<img
									src={info.imgSrc}
									alt={info.title}
									className="mx-auto mt-[2px] mb-[8px] md:mb-[20px] w-[42px] md:w-[72px] h-[42px] md:h-[72px]"
								/>
								<p className="text-black font-semibold text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat mb-[4px] md:mb-[18px] max-w-[340px] leading-[22px]">
									{info.title}
								</p>
								<p className="font-open-sans text-body-text font-normal text-[13px] md:text-[16px]">
									{info.description}
								</p>
							</div>
						))}
					</div>
					<div className="flex lg:grid grid-cols-2 lg:grid-cols-3 ml-[15px] md:ml-0 gap-[15px] md:gap-[30px] justify-center items-center md:mt-[30px]">
						{talentInfos.slice(4).map((info, index) => (
							<div
								key={index}
								className="min-w-[240px] md:min-w-0 bg-white w-full max-w-[312px] text-center card-shadow rounded-lg px-[14px] md:px-[22px] pb-[26px] xs:pb-[16px] py-[14px] md:py-[24px] transition-shadow duration-300"
							>
								<img
									src={info.imgSrc}
									alt={info.title}
									className="mx-auto mt-[2px] mb-[8px] md:mb-[20px] w-[42px] md:w-[72px] h-[42px] md:h-[72px]"
								/>
								<p className="text-black font-semibold text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat mb-[4px] md:mb-[18px] max-w-[340px] leading-[22px]">
									{info.title}
								</p>
								<p className="font-open-sans text-body-text font-normal text-[13px] md:text-[16px]">
									{info.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default TalentSection;
