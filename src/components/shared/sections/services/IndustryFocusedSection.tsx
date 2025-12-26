import Button from '../../../../components/shared/button';
import industryInfos from '../../../../apis/services/bookkeeping/industryFocused/industryInfos.json';

const IndustryFocusedSection = () => {
	return (
		<section className="relative w-full bg-white overflow-hidden pt-[84px] xs:pt-[90px] max-2xl:px-[20px]">
			<div className="custom-container mx-auto w-full grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-x-[30px]">
				<div>
					<div className="text-left lg:text-center xl:text-left w-full mx-auto">
						<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] text-left sm:text-center xl:text-left font-montserrat capitalize font-bold text-black mb-[6px]">
							Industries We Serve
						</h1>
						<p className="text-[13px] md:text-[18px] 2xl:text-[20px] mx-auto xl:mx-0 font-open-sans font-semibold mb-[18px] md:mb-[22px] text-body-text w-full max-w-[750px]">
							At Trueledgr, we go beyond bookkeeping, payroll, receivable and payables management and
							taxes. We create and optimize every report and metric to your industry’s financial
							workflows, so you can move forward with clarity.
						</p>
					</div>
					<div className="relative flex flex-col justify-center text-left md:text-center xl:text-left">
						<div className="block xl:hidden mb-[16px] bg-[#E3F2FD] rounded-md p-[12px]">
							<div className="w-full max-w-[272px] h-auto max-h-[272px] flex mx-auto justify-center bg-white card-shadow rounded-2xl ">
								<img
									src="/images/services/bookkeeping/industry-focused/industry-focused.svg"
									alt="check-icon"
									className="w-full max-w-[252px] h-auto max-h-[252px] object-contain"
								/>
							</div>
						</div>
						<p className="text-[13px] md:text-[16px] font-open-sans font-bold mb-[16px] text-body-text">
							Here’s a breakdown of the industries we serve:
						</p>
						{industryInfos.map((industry, index) => {
							return (
								<div
									key={index}
									className="flex md:mx-auto xl:mx-0 md:justify-center xl:justify-start border-b-[1px] border-[#F5F5F5] my-[14px] w-full max-w-[400px]"
								>
									<img
										src="/images/services/bookkeeping/industry-focused/arrow-check.png"
										alt="check-icon"
										className="w-[22px] h-[22px] mr-[12px] md:hidden xl:block mt-[2px]"
									/>

									<p className="text-[14px] md:text-[16px] 2xl:text-[18px] font-semibold font-montserrat text-black capitalize mb-[10px]">
										{industry.title}
									</p>
								</div>
							);
						})}
						<div className="text-center xl:text-left mt-[16px] md:mt-[22px]">
							<Button size={'medium'} type={'secondary'}>
								Book your free call
							</Button>
						</div>
					</div>
				</div>
			</div>

			<div className="hidden xl:block">
				<img
					src="/images/services/bookkeeping/industry-focused/blue-rectangle.jpg"
					alt="check-icon"
					className="absolute top-[90px] right-0 xl:w-[537px] 2xl:w-[630px] h-[802px] object-cover"
				/>

				<div className="absolute top-[190px] 2xl:top-[166px] right-[12%] 2xl:right-[13%] w-full xl:max-w-[440px] 2xl:max-w-[538px] h-auto flex justify-center items-center bg-white card-shadow rounded-3xl">
					<img
						src="/images/services/bookkeeping/industry-focused/industry-focused.svg"
						alt="check-icon"
						className="w-full max-w-[380px] 2xl:max-w-[500px] h-auto max-h-[380px] 2xl:max-h-[500px] object-contain"
					/>
				</div>
				<img
					src="/images/services/bookkeeping/industry-focused/vector.png"
					alt="check-icon"
					className="absolute top-[130px] right-[136px] w-[345px] h-[500px] 2xl:h-[600px]"
				/>
			</div>
		</section>
	);
};

export default IndustryFocusedSection;
