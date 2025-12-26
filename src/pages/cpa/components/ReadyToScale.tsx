import Button from '../../../components/shared/button';

const ReadyToScale = () => {
	return (
		<section className="max-2xl:mx-[20px]">
			<div className="custom-container mx-auto mt-[24px] md:mt-[96px] py-[28px] md:py-[100px] bg-[url(/images/home/stop-worrying/stop-worry-mobile.png)] md:bg-[url(/images/home/stop-worrying/background.png)] bg-no-repeat bg-cover bg-center rounded-sm md:rounded-xl">
				<div className="text-center w-full md:w-7/9 mx-auto px-[14px] xs:px-[30px] md:px-0">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-white mb-[6px] md:mb-[16px]">
						Ready to Scale Without Adding Overhead?
					</h1>
					<p className="text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-normal mb-[12px] md:mb-[28px] text-white">
						Your offshore finance team is just one call away. Get CPA-Ievel accuracy, USA aligned hours,
						<br />
						and complete control - without the cost and hassle of hiring in-house.
					</p>
					<div className="mb-[16px] md:mb-[22px]">
						<Button
							size={'medium'}
							type={'primary'}
							className="w-[206px] !px-0 xs:w-[232px] md:w-[380px] h-[48px] xs:h-[36px] md:h-[54px]"
						>
							Book a Free CPA Strategy Call
						</Button>
					</div>

					<p className="text-[#FBBC05] font-open-sans text-[12px] md:text-[14px] 2xl:text-[16px] italic font-semibold mb-[8px]">
						Takes 15 minutes - no commitment, no pushy follow-ups.
					</p>
				</div>
			</div>
		</section>
	);
};

export default ReadyToScale;
