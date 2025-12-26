import Button from '../../../components/shared/button';

const FreeConsult = () => {
	return (
		<section className="custom-container mx-auto w-full pb-[6px] md:pb-[20px] max-2xl:px-[20px]">
			<div className="bg-btn-blue grid grid-cols-1 lg:grid-cols-[1fr_0.3fr] justify-center items-center mt-[20px] xs:mt-[34px] lg:mt-[90px] mb-[34px] lg:mb-[80px] rounded-lg px-[20px] xs:px-[50px] py-[16px] xs:py-[30px] lg:py-[38px] card-shadow-bold">
				<div className="text-center lg:text-left w-full">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-white mb-[6px] md:mb-[12px]">
						Ready to Get Started?
					</h1>
					<p className="text-white text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-normal mb-[12px] md:mb-[22px] tracking-[0.2px]">
						No contracts. No pressure. Just clarity.
					</p>
				</div>

				<div className="text-center lg:text-right mr-0 md:mr-[6px]">
					<Button type="primary" size="medium" className="md:w-[350px] h-auto md:h-[58px]">
						Book A Free Consultation
					</Button>
				</div>
			</div>
		</section>
	);
};

export default FreeConsult;
