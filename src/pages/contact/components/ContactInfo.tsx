import generalInfos from '../../../apis/contact/contactInfo/generalInfos.json';

const contactInfo = () => {
	return (
		<section className="custom-container mx-auto grid grid-rows-1 md:grid-cols-2 items-start gap-[30px] pt-[36px] md:pt-[86px] max-2xl:px-[20px]">
			<div className="w-full text-left order-2 md:order-1">
				<div>
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-black mb-[4px] md:mb-[12px]">
						Let’s Talk Finance - Without the Jargon
					</h1>
					<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[18px] md:mb-[16px]">
						At Trueledgr, we keep it simple: real conversations, real clarity, and zero pressure. Whether
						you’re a founder, an SMB owner, or a CPA firm - if finances are slowing you down, let’s fix it
						together.
					</p>
					<h3 className="text-body-text text-[18px] 2xl:text-[20px] font-open-sans font-bold md:font-semibold mb-[8px] md:mb-[8px]">
						Book a Free Consultation
					</h3>
					<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[32px] md:mb-[24px]">
						Schedule a quick, no-pressure call with our team. We’ll review your books, spot blind spots, and
						give you actionable insights - even if you don’t sign up
					</p>

					{generalInfos.map((mainInfo, index) => (
						<div key={index} className="flex items-start mb-0 md:mb-[10px]">
							<img
								className="w-[48px] md:w-[72px] h-[48px] md:h-[72px] object-contain"
								src={mainInfo.imgSrc}
								alt="icon"
							/>
							<div className="flex flex-col items-left gap-[6px] ml-[26px]">
								<p className="text-[#6E7174] text-[12px] md:text-[16px] font-open-sans font-normal mt-[14px]">
									{mainInfo.heading}
								</p>
								{Array.isArray(mainInfo.title) ? (
									<div>
										{mainInfo.title.map((office, idx) => (
											<div key={idx} className="mt-2">
												<div className="flex text-center border-b-[2px] border-[#F5F5F5] pb-[14px]">
													<div className="flex items-center">
														<img
															className="w-[34px] h-[24px] object-contain mr-[14px]"
															src={office.flag}
															alt={`${office.country}-flag`}
														/>
													</div>

													<p className="text-black text-[16px] md:text-[20px] 2xl:text-[24px] font-open-sans font-bold uppercase">
														{office.country}
													</p>
												</div>
												{office.branches.map((branch, branchIdx) => (
													<div
														key={branchIdx}
														className="flex flex-col items-left border-b-[2px] border-[#F5F5F5] py-[10px] md:py-[14px]"
													>
														<p className="text-body-text text-[16px] 2xl:text-[18px] font-open-sans font-semibold mb-[4px] md:mb-[12px]">
															{branch.state}
														</p>
														<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal">
															{branch.location}
														</p>
													</div>
												))}
											</div>
										))}
									</div>
								) : (
									<p className="text-body-text text-[13px] md:text-[20px] font-open-sans font-semibold mb-[6px] md:mb-[32px]">
										{mainInfo.title}
									</p>
								)}
							</div>
						</div>
					))}
				</div>
			</div>
			<div className="flex justify-center order-1 md:order-2 bg-[#E3F2FD] rounded-2xl md:ml-[40px] 2xl:ml-[90px] py-[40px] px-[20px] 2xl:px-[40px] 2xl:py-0">
				<img
					className="w-full max-w-[390px] md:max-w-[400px] 2xl:max-w-[575px] h-auto max-h-[380px] md:min-h-[460px] 2xl:min-h-[560px] object-contain"
					src="/images/contact/contact-info/contact-image.svg"
					alt="contact-info"
				/>
			</div>
		</section>
	);
};

export default contactInfo;
