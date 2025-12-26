import Button from '../../button';

const FreeCallCtaSection = () => {
	return (
		<section className="custom-container mx-auto w-full max-2xl:px-[20px]">
			<div className="bg-btn-blue grid grid-cols-1 lg:grid-cols-[1fr_0.4fr] justify-center items-center my-[20px] xs:my-[34px] lg:my-[100px] rounded-lg px-[20px] xs:px-[30px] py-[16px] xs:py-[24px] lg:py-[38px] card-shadow-bold">
				<div className="text-center lg:text-left w-full">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-white mb-[10px] md:mb-[12px]">
						Ready to Stop Worrying About Your Books?
					</h1>
					<p className="text-white text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-normal mb-[22px] tracking-[0.2px]">
						You’ll walk away with insights you can use right away. No hard sell. No strings attached.
					</p>
				</div>

				<div className="text-center lg:text-right mr-0 md:mr-[6px]">
					<Button type="primary" size="medium" className="py-[12px] lg:py-[22px]">
						book a free review call
					</Button>
				</div>
			</div>
		</section>
	);
};

export default FreeCallCtaSection;
