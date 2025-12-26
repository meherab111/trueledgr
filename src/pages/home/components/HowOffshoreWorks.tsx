import workingInfos from '../../../apis/home/howOffshoreWorks/workingInfos.json';

const HowOffshoreWorks = () => {
	return (
		<section className="w-full bg-[#002D62] pt-[24px] md:pt-[80px] pb-[84px] md:pb-[200px] mb-[150px] xs:mb-[170px] sm-768px:mb-[290px] lg:mb-[250px] 2xl:mb-[270px]">
			<div className="relative custom-container mx-auto">
				<div className="text-left md:text-center w-full max-2xl:px-[20px]">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-white mb-[6px] md:mb-[12px]">
						How Offshore with Trueledgr Works
					</h1>
					<p className="text-white text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-medium mb-[44px]">
						From setup to strategy, we slot seamlessly into your workflow.
					</p>
				</div>

				<div className="absolute top-[110px] xs:top-[80px] md:top-[180px] lg:top-[150px] w-full">
					<div className="flex md:grid md:grid-cols-3 gap-[15px] lg:gap-[30px] max-2xl:px-[20px] max-md:overflow-x-scroll no-scrollbar">
						{workingInfos.map((results, index) => (
							<div
								key={index}
								className="w-full min-w-[261px] md:min-w-0 relative flex flex-col gap-[6px] lg:gap-[10px] bg-white p-[5px] md:p-[20px] card-shadow border border-[#D9D9D9] rounded-sm md:rounded-lg"
							>
								<div className="flex items-center justify-center">
									<img
										src={results.noSrc}
										alt="No"
										className="absolute w-[22px] md:w-[36px] 2xl:w-[43px] h-auto top-[15px] lg:top-[30px] left-[15px] lg:left-[30px] mb-[12px] justify-self-start"
									/>
									<img
										src={results.imgSrc}
										alt="Images"
										className="mt-[10px] mb-[4px] md:mb-[22px] h-[70px] md:h-[120px] 2xl:h-[150px] max-sm:w-[95px] object-contain"
									/>
								</div>
								<p className="text-[14px] md:text-[16px] 2xl:text-[18px] text-center font-semibold font-montserrat text-black">
									{results.title}
								</p>
								<p className="text-body-text text-[13px] md:text-[14px] 2xl:text-[16px] text-center font-open-sans font-normal px-[6px] tracking-tight md:tracking-normal">
									{results.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
			<div className="absolute w-full h-[394px] top-[300px] bg-[#FBFBFB] z-[-1]"></div>
		</section>
	);
};

export default HowOffshoreWorks;
