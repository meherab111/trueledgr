import capabilities from '../../../apis/about/capabilities/capability.json';

const Capabilities = () => {
	return (
		<section className="w-full pt-[26px] md:pt-[40px] max-2xl:px-[20px]">
			<div className="custom-container mx-auto">
				<div className="grid grid-cols-1 lg:text-center xl:text-left xl:grid-cols-2 gap-0 2xl:gap-[82px] justify-between">
					<div className="hidden xl:flex items-center">
						<div className="flex items-center justify-center w-[500px] 2xl:w-[575px] h-[520px] 2xl:h-[592px] rounded-lg card-shadow">
							<img
								src="/images/about/capabilities/capability-img.svg"
								alt="Industries we serve"
								className="w-full max-w-[400px] 2xl:max-w-[500px] h-auto max-h-[320px] 2xl:max-h-[385px] object-contain rounded-lg"
							/>
						</div>
					</div>

					<div className="md:flex flex-col items-center xl:items-start pt-[2px] xl:pt-[46px]">
						<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat font-bold text-black mb-[6px]">
							Our Capabilities
						</h1>
						<p className="text-body-text text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[18px] md:mb-[22px] ">
							Why Trueledgr Stands Apart
						</p>
						<div className="flex xl:hidden items-center justify-center mt-[24px] mb-[32px]">
							<div className="flex items-center justify-center w-[390px] h-[300px] rounded-lg card-shadow px-[10px]">
								<img
									src="/images/about/capabilities/capability-img.svg"
									alt="Industries we serve"
									className="w-full max-w-[330px] h-auto object-contain rounded-lg"
								/>
							</div>
						</div>

						<div className="w-full mb-[10px] md:mb-[44px]">
							{capabilities.map((info, index) => {
								return (
									<li key={index} className="flex items-start md:justify-center xl:justify-start">
										<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-1 mr-[14px] text-[18px] mb-[32px] md:mb-[36px]" />

										<p className="text-body-text text-[14px] md:text-[16px] font-montserrat md:font-open-sans font-bold mb-[20px]">
											{info.title} - <span className="font-normal">{info.description}</span>
										</p>
									</li>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Capabilities;
