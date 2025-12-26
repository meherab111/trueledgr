import Button from '../../../components/shared/button';
import preferredServices from '../../../apis/home/industryWeServe/preferredServices.json';

const IndustryWeServe = () => {
	return (
		<section className="bg-[#F5F5F5]">
			<div className="custom-container mx-auto py-[30px] md:py-[70px] max-2xl:px-[20px]">
				<div className="grid grid-cols-1 md:grid-cols-[0.6fr_1.1fr]">
					<div>
						<p className="text-dark-blue text-[14px] md:text-[20px] 2xl:text-[22px] font-montserrat font-semibold mb-[6px] md:mb-[12px]">
							Who We Serve
						</p>
						<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-black mb-[6px] md:mb-[12px]">
							Industries We Serve
						</h1>
					</div>
					<div>
						<p className="text-body-text text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[10px] md:mb-[12px]">
							At Trueledgr, we go beyond bookkeeping, payroll, and taxes. We tailor every report and
							metric to your industry’s financial workflows - so you can move forward with clarity
						</p>
						<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[18px] md:mb-[50px]">
							Here’s how we tailor our services by industry;
						</p>
					</div>
				</div>
				<div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-[14px] md:gap-[28px]">
					{preferredServices.map((service, index) => (
						<div
							key={index}
							className="bg-white card-shadow rounded-lg px-[14px] md:px-[32px] py-[14px] md:py-[24px] text-left transition-shadow duration-300"
						>
							<img
								src={service.imgSrc}
								alt={service.title}
								className="mt-[2px] mb-[8px] md:mb-[20px] w-[32px] md:w-[72px] h-[32px] md:h-[72px]"
							/>
							<p className="text-black font-semibold text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat mb-[4px] md:mb-[18px] max-w-[340px] leading-[22px]">
								{service.title}
							</p>
							<p className="font-open-sans text-body-text font-normal text-[13px] md:text-[16px]">
								{service.description}
							</p>
						</div>
					))}
				</div>
				<div className={'flex justify-center items-center mt-[28px] md:mt-[64px] mb-[12px]'}>
					<Button size={'medium'} type={'secondary'} className="px-0 md:!px-[58px]">
						Like industries
					</Button>
				</div>
			</div>
		</section>
	);
};

export default IndustryWeServe;
