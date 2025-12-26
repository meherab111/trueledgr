import founderInfos from '../../../apis/about/foundingTeam/founderInfos.json';
import Button from '../../../components/shared/button';

const FoundingTeam = () => {
	return (
		<section className="bg-[#F5F5F5] md:mt-[32px] py-[32px] md:py-[78px]">
			<div className="custom-container mx-auto">
				<div className="text-center w-full max-2xl:px-[20px]">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-black mb-[24px] md:mb-[50px]">
						The Founding Team
					</h1>
				</div>

				<div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[14px] md:gap-[26px] max-2xl:px-[20px] max-lg:overflow-x-scroll no-scrollbar">
					{founderInfos.map((results, index) => {
						return (
							<div
								key={index}
								className="w-full min-w-[261px] md:min-w-0 flex flex-col items-center bg-white border-[1px] border-[#DCE8F1] card-shadow rounded-md md:rounded-2xl p-[10px]"
							>
								<div>
									<img
										src={results.imgSrc}
										alt="Images"
										className="rounded-md md:rounded-xl w-full h-auto object-cover"
									/>
								</div>
								<div className="text-left mt-[12px] md:mt-[22px] mb-[6px] md:mb-[16px] px-0 md:px-[10px]">
									<p className="text-[14px] md:text-[18px] 2xl:text-[20px] font-semibold font-open-sans text-black mb-[4px] md:mb-[8px]">
										{results.name}
									</p>
									<p className="text-body-text text-[13px] md:text-base md:text-[14px] 2xl:text-[16px] leading-[18px] md:leading-[22px] font-open-sans font-normal">
										{results.description}
									</p>
								</div>
							</div>
						);
					})}
				</div>
				<div className="flex flex-col text-center items-center max-2xl:px-[20px] mt-[22px] md:mt-[56px]">
					<p className="text-body-text text-[13px] md:text-base md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[14px] md:mb-[24px]">
						Trueledgr: From clean books today to an AI-powered TruCFO tomorrow.
					</p>
					<div>
						<Button type="secondary" size="medium">
							Book a free consultation
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
};

export default FoundingTeam;
