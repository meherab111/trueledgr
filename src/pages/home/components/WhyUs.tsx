import features from '../../../apis/home/whyUs/features.json';

const WhyUs = () => {
	return (
		<section className="bg-[#F5F5F5] max-2xl:px-[20px]">
			<div className="custom-container mx-auto pt-[22px] md:pt-[38px] lg:pt-[78px] pb-[30px] md:pb-[70px] space-y-[20px] md:space-y-[30px]">
				<h1 className="text-left sm:text-center text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat font-bold text-black mb-[24px] md:mb-[38px] lg:mb-[58px] capitalize">
					Why Trust Trueledgr as Offshore Extension?
				</h1>

				{features.map((feature, index) => (
					<>
						<div
							key={index}
							className={`hidden lg:grid gap-[30px] items-center ${
								index % 2 === 0
									? 'lg:grid-cols-[1.2fr_1.2fr] xl:grid-cols-[1.6fr_1.2fr]'
									: 'grid-cols-[1.6fr_1fr]'
							}`}
						>
							{index % 2 === 0 ? (
								<>
									<div className="lg:min-w-[614px] xl:w-[814px] mx-auto bg-white rounded-lg p-[10px]">
										<div className="border border-[#F8F5F5] rounded-lg pt-[38px] pb-[26px] px-[48px]">
											<h2 className="text-[14px] md:text-[16px] 2xl:text-[18px] font-semibold font-montserrat mb-[16px]">
												{feature.title}
											</h2>
											<p className="text-body-text text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[20px] pr-10">
												{feature.description}
											</p>
											<ul>
												{feature.bullets.map((item, index) => (
													<li
														key={index}
														className="flex items-start gap-[15px] mb-[16px] text-body-text text-sm md:text-[16px] font-open-sans font-normal"
													>
														<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-1" />

														{item}
													</li>
												))}
											</ul>
										</div>
									</div>
									<div className="flex items-center justify-center bg-[#f5f5f5] w-full max-w-[446px] 2xl:max-w-[506px] h-auto 2xl:max-h-[315px] rounded-lg card-shadow border border-btn-blue p-[10px]">
										<div className="w-full 2xl:min-w-[495px] h-auto min-h-[305px] flex items-center bg-white justify-center">
											<img
												src={feature.image}
												alt={feature.title}
												className="w-full max-w-[250px] h-auto max-h-[250px] object-contain"
											/>
										</div>
									</div>
								</>
							) : (
								<>
									<div className="flex items-center justify-center bg-[#f5f5f5] w-full max-w-[446px] 2xl:max-w-[506px] h-auto max-h-[315px] rounded-lg card-shadow border border-btn-blue p-[10px]">
										<div className="w-full 2xl:min-w-[495px] h-auto min-h-[305px] flex items-center bg-white justify-center">
											<img
												src={feature.image}
												alt={feature.title}
												className="w-full max-w-[250px] h-auto max-h-[250px] object-contain"
											/>
										</div>
									</div>
									<div className="lg:min-w-[614px] xl:w-[814px] mx-auto bg-white rounded-lg p-[10px]">
										<div className="border border-[#F8F5F5] rounded-lg pt-[38px] pb-[26px] px-[48px]">
											<h2 className="text-[14px] md:text-[16px] 2xl:text-[18px] font-semibold font-montserrat mb-[16px]">
												{feature.title}
											</h2>
											<p className="text-body-text text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[20px] pr-10">
												{feature.description}
											</p>
											<ul>
												{feature.bullets.map((item, index) => (
													<li
														key={index}
														className="flex items-start gap-[15px] mb-[16px] text-body-text text-sm md:text-[16px] font-open-sans font-normal"
													>
														<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-1" />

														{item}
													</li>
												))}
											</ul>
										</div>
									</div>
								</>
							)}
						</div>

						<div className="visible lg:hidden max-w-[390px] mx-auto bg-white rounded-lg p-[10px]">
							<div className="flex items-center justify-center w-full max-w-[368px] h-auto max-h-[230px] rounded-lg border border-btn-blue p-[10px]">
								<div className="w-full h-auto flex items-center bg-white justify-center">
									<img
										src={feature.image}
										alt={feature.title}
										className="w-full max-w-[182px] h-auto max-h-[182px] object-contain"
									/>
								</div>
							</div>
							<div className="border border-[#F8F5F5] rounded-lg pt-[18px] pb-[4px] px-[10px] md:px-[18px]">
								<h2 className="text-[14px] md:text-[16px] 2xl:text-[18px] font-semibold font-montserrat mb-[6px] md:mb-[16px]">
									{feature.title}
								</h2>
								<p className="text-body-text text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[20px] pr-0 md:pr-10">
									{feature.description}
								</p>
								<ul>
									{feature.bullets.map((item, index) => (
										<li
											key={index}
											className="flex items-start gap-[8px] md:gap-[15px] mb-[8px] md:mb-[16px] text-body-text text-[13px] md:text-[16px] font-open-sans font-normal"
										>
											<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-1 text-[12px] md:text-[18px]" />

											{item}
										</li>
									))}
								</ul>
							</div>
						</div>
					</>
				))}
			</div>
		</section>
	);
};

export default WhyUs;
