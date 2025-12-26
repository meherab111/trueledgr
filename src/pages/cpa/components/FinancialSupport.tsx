import financialInfos from '../../../apis/cpa/financialSupport/financialInfos.json';
import Button from '../../../components/shared/button';

const FinancialSupport = () => {
	return (
		<section className="bg-dark-blue">
			<div className="custom-container mx-auto w-full pt-[28px] md:pt-[66px] pb-[40px] md:pb-[84px] max-2xl:px-[20px]">
				<div className="text-left md:text-center w-full">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-white mb-[8px] md:mb-[12px]">
						Full-Service Financial Support - Without Hiring a Full Team
					</h1>
					<p className="text-white text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[24px] md:mb-[52px]">
						Here’s how we help CPA firms streamline operations and increase advisory capacity across
						compliance, cleanup, and cashflow
						<br /> visibility with offshore bookkeeping & accounting for CPA Firms.
					</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] xs:gap-[14px] md:gap-[30px]">
					{financialInfos.map((service, index) => (
						<div
							key={index}
							className="bg-white flex flex-col card-shadow rounded-lg pl-[14px] xs:pl-[26px] pr-[10px] xs:pr-[16px] md:pr-[20px] py-[24px] md:py-[24px] text-left transition-shadow duration-300"
						>
							<div>
								<img
									src={service.icon}
									alt={service.title}
									className="mb-[22px] w-[65px] h-[65px] md:w-[72px] md:h-[72px]"
								/>
							</div>
							<div>
								<p className="text-black font-semibold text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat mb-[8px] max-w-[340px] leading-[22px]">
									{service.title}
								</p>
								<p className="font-open-sans text-body-text font-normal text-[13px] md:text-[14px] 2xl:text-[16px]">
									{service.description}
								</p>
							</div>
						</div>
					))}
				</div>

				<div className="flex justify-center mt-[30px] md:mt-[60px] lg:text-right mr-0 md:mr-[6px]">
					<Button type="secondary" size="medium">
						Request Full Services Brochure
					</Button>
				</div>
			</div>
		</section>
	);
};

export default FinancialSupport;
