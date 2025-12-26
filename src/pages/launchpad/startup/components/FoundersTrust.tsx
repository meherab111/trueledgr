import Button from '../../../../components/shared/button';
import trustInfos from '../../../../apis/launchpad/startups/foundersTrust/trustInfos.json';

const FoundersTrust = () => {
	return (
		<section className="relative w-full bg-white z-[1] mt-[142px] md:mt-[80px] lg:mt-[100px] xl:mt-[112px] mb-[8px] md:mb-[70px]">
			<div className=" mx-auto w-full grid grid-cols-1 2xl:grid-cols-[0.6fr_1.3fr] ">
				<div className="block md:hidden absolute top-[-120px] left-0 xs:left-[6%] sm:left-[20%] mt-[20px] mx-[20px]">
					<div className="flex justify-center items-center bg-white card-shadow rounded-xl w-full max-w-[348px] h-auto min-h-[247px] px-[22px]">
						<img
							src="/images/industry/distributors/outsource-distributors/outsource-img.svg"
							alt="check-icon"
							className="w-full max-w-[298px] h-auto max-h-[196px] object-contain"
						/>
					</div>
				</div>

				<div></div>

				<div className="hidden 2xl:block absolute top-[390px] md:left-[10%] 2xl:left-[14%]">
					<div className="flex justify-center items-center bg-white card-shadow rounded-xl w-full min-w-[470px] h-auto min-h-[467px]">
						<img
							src="/images/industry/distributors/outsource-distributors/outsource-img.svg"
							alt="check-icon"
							className="w-full max-w-[280px] 2xl:max-w-[380px] h-auto max-h-[280px] 2xl:max-h-[250px] object-contain"
						/>
					</div>
				</div>

				<div className="bg-[#E3F2FD] pl-0 lg:pl-[212px] pr-0 lg:pr-[300px] pt-[170px] md:py-[66px] rounded-l-lg max-2xl:px-[20px]">
					<div className="md:text-center xl:text-left w-full">
						<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-black mb-[8px] md:mb-[14px]">
							Why Founders Trust Trueledgr as Their Offshore Extension?
						</h1>
						<p className="text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[8px] md:mb-[16px] text-body-text">
							Trueledgr isn’t just a service - it’s your dedicated finance team understanding the daily
							pressures and time constraints you face. Trueledgr is designed to operate like an in-house
							team, giving startups seamless support without added overhead.
						</p>
						<p className="text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[20px] text-body-text">
							We go beyond outsourcing - we give you security, control and quality.
						</p>
					</div>
					<div className="flex flex-col justify-center">
						{trustInfos.map((info, index) => {
							return (
								<div key={index} className="flex items-start gap-[10px] mb-[10px] md:mb-[28px]">
									<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-1 text-[18px] md:text-[22px]" />
									<div>
										<p className="text-black text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat font-semibold mb-[8px] md:mb-[12px]">
											{info.title}
										</p>
										<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[4px] md:mb-[12px]">
											{info.description}
										</p>
									</div>
								</div>
							);
						})}
						<div className="flex flex-col items-center xl:items-start mt-[12px] md:mt-[6px]">
							<div className="mb-[18px] md:mb-[22px]">
								<Button size={'medium'} type={'secondary'}>
									Talk to a Finance Expert Today
								</Button>
							</div>
							<p className="md:text-center xl:text-left text-[12px] md:text-[14px] 2xl:text-[16px] font-open-sans font-semibold italic text-body-text mb-[24px] md:mb-[10px]">
								Real humans. Real answers. Real growth.
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default FoundersTrust;
