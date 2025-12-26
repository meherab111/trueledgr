import offshoreInfos from '../../../apis/cpa/offshoreWorks/offshoreInfos.json';

const OffshoreWorks = () => {
	return (
		<section className="bg-white w-full">
			<div className="custom-container mx-auto pt-[28px] md:pt-[86px] pb-[36px] md:pb-[100px] max-2xl:px-[20px]">
				<div className="text-left md:text-center">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-black mb-[8px]">
						How Offshore with Trueledgr Works - No Guesswork, No Delays
					</h1>
					<p className="text-body-text text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[24px] md:mb-[52px]">
						Simple, Secure, and Scalable - Built for CPA Firms
					</p>
				</div>

				<div className="w-full grid grid-cols-1 lg:grid-cols-2 items-center text-center justify-center rounded-sm md:rounded-md gap-[12px] md:gap-[28px]">
					{offshoreInfos.map((results, index) => {
						return (
							<div
								key={index}
								className="flex flex-col text-left items-start bg-white h-auto md:min-h-[342px] 2xl:min-h-[372px] border border-[#DCE8F1] pt-[24px] md:pt-[40px] px-[24px] md:px-[40px] rounded-sm md:rounded-lg"
							>
								<div>
									<img
										src={results.imgSrc}
										alt="Images"
										className="w-[66px] md:w-[150px] h-[66px] md:h-[110px] object-contain mb-[12px] md:mb-[18px]"
									/>
								</div>
								<div className="text-left">
									<p className="text-[16px] md:text-[18px]  font-semibold font-montserrat text-black mb-[4px] md:mb-[16px]">
										{results.title}
									</p>
									<p className="text-body-text text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[20px]">
										{results.description}
									</p>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default OffshoreWorks;
