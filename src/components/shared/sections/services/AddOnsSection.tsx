import { NavLink } from 'react-router';
import React from 'react';

interface addOnsInfos {
	imgSrc: string;
	title: string;
	description: string;
}

interface AddOnsSectionProps {
	infos: addOnsInfos[];
}

const AddOnsSection: React.FC<AddOnsSectionProps> = ({ infos }) => {
	return (
		<section className="custom-container mx-auto mt-[32px] md:mt-[110px]">
			<div className="text-center w-full max-2xl:px-[20px]">
				<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-black mb-[24px] md:mb-[46px]">
					Get Even More Form trueledgr with these add-ons
				</h1>
			</div>

			<div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-[12px] md:gap-[28px] max-2xl:px-[20px] max-lg:overflow-x-scroll no-scrollbar">
				{infos.map((results, index) => {
					return (
						<div
							key={index}
							className="w-full min-w-[222px] md:min-w-0 flex flex-col items-center bg-white border-[1px] border-[#DCE8F1] rounded-lg pt-[8px] pb-[10px] px-[6px] md:px-[10px]"
						>
							<div className="bg-[#F5F5F5] w-full rounded-sm">
								<img
									src={results.imgSrc}
									alt="Images"
									className="w-full max-w-[212px] md:max-w-[410px] h-auto max-h-[110px] md:max-h-[251px] object-contain p-[6px] md:p-[20px] mx-auto"
								/>
							</div>

							<div className="text-left mt-[12px] md:mt-[22px] mb-[6px] md:mb-[16px] px-[4px] md:px-[10px]">
								<p className="text-[14px] md:text-[16px] 2xl:text-[18px]  font-semibold font-montserrat text-black mb-0 md:mb-[16px]">
									{results.title}
								</p>
								<p className="text-body-text text-[13px] md:text-base xl:text-[16px] font-open-sans font-normal mb-0 md:mb-[26px]">
									{results.description}
								</p>
								<NavLink
									to="/"
									className="text-btn-blue text-[13px] md:text-[16px] font-open-sans font-normal"
								>
									Read More
								</NavLink>
							</div>
						</div>
					);
				})}
			</div>
		</section>
	);
};

export default AddOnsSection;
