import Button from '../../../components/shared/button';
import struggleInfos from '../../../apis/home/strugglingWith/struggleInfos.json';

const StrugglingWith = () => {
	return (
		<section className="w-full py-0 md:py-[44px] bg-[url(/images/services/bookkeeping/outsourced-service/outsourced-bg.png)] bg-no-repeat bg-cover bg-center max-2xl:px-[20px]">
			<div className="custom-container mx-auto">
				<div className="grid grid-cols-1 md:text-center xl:text-left xl:grid-cols-2 gap-[94px]">
					<div className="hidden xl:flex items-center justify-center">
						<img
							src="/images/home/struggle-with/struggle-img.svg"
							alt="Industries we serve"
							className="w-full max-w-[400px] 2xl:max-w-[500px] h-auto 2xl:max-h-[442px] object-cover"
						/>
					</div>

					<div className="pb-[36px] pt-[26px]">
						<div>
							<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat font-bold text-black mb-[6px] md:mb-[8px]">
								Tired of Chasing Numbers Instead of Growth?
							</h1>
							<p className="text-body-text text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-medium mb-0 md:mb-[28px]">
								Let's be honest — running a growing business means the <br />
								financial mess piles up fast.
							</p>
						</div>
						<div className="flex xl:hidden justify-center mt-[28px] mb-[24px]">
							<img
								src="/images/home/struggle-with/struggle-img.svg"
								alt="Industries we serve"
								className="w-[300px] h-auto xs:h-[264px] object-cover"
							/>
						</div>

						<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-medium mb-[10px] md:mb-[24px]">
							You’re chasing growth… but your books are chasing you.
						</p>

						<div className="w-full mb-[18px] md:mb-[46px]">
							{struggleInfos.map((info, index) => {
								return (
									<li
										key={index}
										className="flex items-start md:justify-center xl:justify-start gap-[15px] mb-[12px] md:mb-[24px] text-body-text text-[13px] md:text-[16px] font-open-sans font-semibold"
									>
										<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-1 text-[18px]" />

										{info.description}
									</li>
								);
							})}
						</div>

						<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-0 md:mb-[38px]">
							And the worst part? You’re still fixing spreadsheets at midnight instead of building your
							business.
						</p>
						<div className={'flex justify-center xl:justify-start mt-6 md:mt-5'}>
							<Button size={'medium'} type={'secondary'} className="!px-[40px]">
								Let’s Clean This Up – Book Your Free Call
							</Button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default StrugglingWith;
