import securityInfos from '../../apis/home/dataSecurity/securityInfos.json';
import Button from '../../button';
import React from 'react';

interface DataSecuritySectionProps {
	title: string;
}

const DataSecuritySection: React.FC<DataSecuritySectionProps> = ({ title }) => {
	return (
		<section className="bg-white pt-[22px] pb-[36px] md:pb-[44px] md:py-[46px] lg:py-[86px] max-2xl:px-[20px]">
			<div className="custom-container mx-auto">
				<div>
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-black mb-[6px] md:mb-[10px]">
						{title}
					</h1>
					<p className="text-black text-[13px] md:text-[16px] font-open-sans font-semibold mb-[8px]">
						Bank-Grade Security, CPA-Level Discipline - Built into Every System
					</p>
					<p className="text-black text-[13px] md:text-[16px] font-open-sans font-normal mb-[14px] md:mb-[8px]">
						Because trust is earned - and protected daily.
					</p>

					<p className="text-black text-[13px] md:text-[16px] font-open-sans font-normal mb-[44px]">
						To build long-term trust, Trueledgr follows a multi-layered security strategy that ensures data
						confidentiality, minimizes risk, and aligns with ISO 27001 principles and practices. Every piece
						of sensitive client data is handled with the highest level of security, across both digital and
						physical environments.
					</p>

					<div className="flex lg:hidden justify-center mb-[30px]">
						<div className="flex justify-center items-center bg-[#F5F5F5] rounded-[400px] w-full max-w-[353px] h-auto min-h-[397px] border-l-[10px] border-l-[#A2CEEF]">
							<img
								src="/images/home/data-security/security-img.svg"
								alt="Industries we serve"
								className="w-full min-w-[200px] h-auto max-h-[145px] object-contain"
							/>
						</div>
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-[10px] md:gap-[30px]">
					<div className="flex flex-col text-left items-start lg:items-start">
						{securityInfos.map((feature, index) => {
							return (
								<div
									key={index}
									className="flex items-start gap-[16px] md:gap-[10px] mb-[16px] md:mb-[38px]"
								>
									<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-1 text-[18px] md:text-[22px]" />
									<div>
										<p className="text-black text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat font-semibold mb-[4px] md:mb-[12px]">
											{feature.title}
										</p>
										<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[12px]">
											{feature.description}
										</p>
										<div className="bg-[#F5F5F5] px-[20px] py-[8px] w-full max-w-[540px] rounded-md">
											<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal">
												<span className="font-bold">Tools:</span> {feature.tools}
											</p>
										</div>
									</div>
								</div>
							);
						})}
					</div>

					<div className="relative flex flex-col justify-center lg:justify-end items-center lg:items-end">
						<div className="hidden lg:block absolute top-[150px] right-0 2xl:right-[-20px]">
							<div className="flex justify-center items-center bg-[#F5F5F5] rounded-[400px] w-full min-w-[435px] h-auto min-h-[547px] border-l-[10px] border-l-[#E3F2FD]">
								<img
									src="/images/home/data-security/security-img.svg"
									alt="Industries we serve"
									className=" w-full max-w-[400px] h-auto max-h-[500px] 2xl:max-h-[194px] object-contain"
								/>
							</div>
						</div>
						<div>
							<Button type="secondary" size="medium" className="w-auto md:w-[351px] md:h-[55px] md:!px-0">
								Talk to a Finance Expert Today
							</Button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default DataSecuritySection;
