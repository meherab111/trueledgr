import values from '../../../apis/about/values/values.json';

const OurValues = () => {
	return (
		<section className="bg-[#F9F9F9] w-full h-auto xl:h-[536px] max-2xl:px-[20px] py-[20px]">
			<div className="custom-container mx-auto flex flex-col justify-center text-center h-full">
				<div className="text-center w-full">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-black mb-[24px] md:mb-[52px]">
						Our Values
					</h1>
				</div>
				<div className="grid grid-cols-2 lg:grid-cols-4 gap-[14px] xs:gap-[16px] md:gap-[30px]">
					{values.map((service, index) => (
						<div
							key={index}
							className="bg-white flex flex-col card-shadow rounded-lg px-[12px] md:px-[24px] py-[14px] md:py-[24px] text-left card-shadow duration-300"
						>
							<img
								src={service.imgSrc}
								alt={service.title}
								className="mt-[2px] mb-[10px] md:mb-[18px] w-[50px] h-[50px] md:w-[72px] md:h-[72px]"
							/>

							<div className="px-[6px]">
								<p className="text-black font-semibold text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat mb-[4px] max-w-[340px] leading-[22px]">
									{service.title}
								</p>
								<p className="font-open-sans text-body-text font-normal text-[13px] md:text-[14px] 2xl:text-[16px]">
									{service.description}
								</p>
							</div>
						</div>
					))}
				</div>
				<p className="text-body-text text-left md:text-center font-open-sans text-[13px] md:text-[14px] 2xl:text-[16px] font-normal pt-[26px] md:pt-[60px]">
					These values aren’t just principles - they shape how we serve every client, every month.
				</p>
			</div>
		</section>
	);
};

export default OurValues;
