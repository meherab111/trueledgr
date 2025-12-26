import { NavLink } from 'react-router';
import workingInfos from '../../../apis/home/whatWeDo/workingInfos.json';

const WhatWeDo = () => {
	return (
		<section className="bg-dark-blue w-full">
			<div className="custom-container mx-auto pt-[30px] md:pt-[56px] pb-[36px] md:pb-[100px]">
				<div className="mx-auto text-center w-full">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-white mb-[24px] md:mb-[56px]">
						What We Do?
					</h1>
				</div>

				<div className="w-full grid grid-cols-1 md:grid-cols-2 items-center text-center justify-center rounded-sm md:rounded-md gap-[15px] md:gap-[30px] max-2xl:px-[20px]">
					{workingInfos.map((results, index) => {
						return (
							<div
								key={index}
								className="flex flex-col text-left items-start bg-white border border-[#DCE8F1] rounded-sm md:rounded-lg w-full max-w-[660px] h-auto md:min-h-[342px] 2xl:min-h-[370px]"
							>
								<img
									src={results.imgSrc}
									alt="Images"
									className="max-sm:w-[155px] h-[124px] 2xl:h-[134px] pt-[12px] md:pt-[26px] pl-[26px] object-contain"
								/>

								<div className="text-left mt-[2px] md:mt-[30px] mb-[14px] px-[28px]">
									<p className="text-[16px] 2xl:text-[18px]  font-semibold font-montserrat text-black mb-[10px] md:mb-[16px]">
										{results.title}
									</p>
									<p className="text-body-text text-[13px] 2xl:text-[16px] font-open-sans font-normal mb-[20px]">
										{results.description}
									</p>
									<div className="flex items-center gap-[10px] mb-[10px] md:mb-0">
										<NavLink
											to="/"
											className="text-btn-blue text-[12px] md:text-[13px] font-open-sans font-semibold"
										>
											{results.link}
										</NavLink>
										<img src="/images/home/what-we-do/arrow.png" alt="Arrow" />
									</div>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default WhatWeDo;
