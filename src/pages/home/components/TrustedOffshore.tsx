import Button from '../../../components/shared/button';
import userInfos from '../../../apis/home/testimonials/userInfos.json';

const TrustedOffshore = () => {
	const starArr = Array(5).fill(null);

	return (
		<section className="relative h-auto md:min-h-[750px] 2xl:min-h-[773px] bg-[url(/images/home/trusted-offshore/banner-bg-mobile.png)] md:bg-[url(/images/home/trusted-offshore/bg-dark.png)] bg-no-repeat bg-cover bg-center z-[1] max-2xl:px-[20px] max-2xl:pb-[20px] pt-[48px] md:pt-[54px]">
			<div className="hidden md:block">
				<img
					src="/images/home/trusted-offshore/bg-light.png"
					alt="First Year Finance"
					className="absolute top-0 left-0 w-full h-full z-[-1] object-cover"
				/>
			</div>

			<div className="custom-container mx-auto grid grid-cols-1 xl:grid-cols-[1.1fr_1fr] items-center justify-between md:gap-0 pt-0 lg:pt-[20px] xl:pt-[82px]">
				<div className="md:flex xl:block flex-col md:text-center xl:text-left items-center">
					<p className="subtitle text-[12px] xs:text-[13px] md:text-[20px] 2xl:text-[22px] text-white font-montserrat font-semibold mt-[30px] mb-[6px] xs:mb-[10px]">
						For Accuracy, Security, and Scale.
					</p>
					<h1 className="text-[18px] md:text-[40px] 2xl:text-[48px] font-bold font-montserrat text-bold text-white mt-[8px] mb-[10px] md:mb-[22px] max-sm:max-w-[340px] leading-[22px] md:leading-[48px] 2xl:leading-[58px]">
						Your Trusted Offshore Finance Partner
					</h1>
					<p className="subtitle text-[12px] xs:text-[13px] md:text-[14px] 2xl:text-[16px] text-white font-open-sans font-normal mb-[10px] md:mb-[20px]">
						Clean books, AR/AP, payroll, and decision-ready reports — delivered by a pre-vetted finance pod
						at a fraction of U.S. costs, with enterprise-grade security and CPA-level accuracy.
					</p>
					<p className="subtitle text-[12px] xs:text-[13px] md:text-[14px] 2xl:text-[16px] text-white font-open-sans font-normal pb-0 xs:pb-[28px] md:pb-[44px]">
						No long contracts. Transparent pricing
						<br />
						Try us risk-free - <span className="font-bold">15 days free trial</span> with no obligation.
					</p>

					<div className="block xl:hidden">
						<img
							src="/images/home/trusted-offshore/offshore-img.svg"
							alt="First Year Finance"
							className="w-[250px] xs:w-[320px] h-auto xs:h-[244px] object-cover mx-auto mb-[52px] md:mb-[12px]"
						/>
					</div>

					<div className="flex flex-row justify-center md:justify-start items-center gap-3 md:gap-6 mb-[26px] md:mb-[40px]">
						<div className="flex items-center -space-x-2 md:-space-x-3">
							{userInfos.map((img, index) => {
								return (
									<img
										key={index}
										src={img.imgSrc}
										alt="User 1"
										className="w-[25px] xl:w-[44px] h-[25px] xl:h-[44px] rounded-full bg-white border-[0.5px] border-white"
									/>
								);
							})}
						</div>
						<div className="flex flex-col items-start text-center md:text-left gap-0 md:gap-[4px]">
							<div className="flex items-center">
								{starArr.map((_, index) => (
									<i
										key={index}
										className="fa-solid fa-star text-[#FBBC05] text-[10px] xl:text-[18px] mr-[2px] pt-[2px]"
									></i>
								))}
							</div>
							<p className="text-[10px] sm:text-[12px] md:text-[14px] 2xl:text-[16px] text-white font-open-sans font-bold md:font-normal capitalize pt-[2px] mb-0">
								From 1k+ review
							</p>
						</div>
					</div>
					<div className="flex justify-center md:justify-start">
						<Button size={'medium'} type={'secondary'} className="max-sm:bg-btn-green max-xl:!text-[12px]">
							Book a Free Startup Finance Consultation
						</Button>
					</div>
					<p className="text-[#FBBC05] font-open-sans text-[12px] md:text-[14px] 2xl:text-[16px] text-center md:text-left font-semibold italic mt-[20px] mb-[4px]">
						No credit card required — 100% free, no obligation
					</p>
				</div>

				<div className="hidden xl:block relative">
					<img
						src="/images/home/trusted-offshore/offshore-img.svg"
						alt="First Year Finance"
						className="w-full max-w-[450px] md:max-w-[500px] 2xl:max-w-[584px] h-auto object-cover ml-[40px] md:ml-[60px] 2xl:ml-[120px] mt-[34px]"
					/>
					<img
						src="/images/home/trusted-offshore/star-img-1.png"
						alt="First Year Finance"
						className="absolute bottom-[-90px] right-[400px] 2xl:right-[590px] z-[-1]"
					/>
					<img
						src="/images/home/trusted-offshore/star-img-2.png"
						alt="First Year Finance"
						className="absolute top-[-60px] right-[-40px] 2xl:right-[-90px] z-[-1]"
					/>
				</div>
			</div>
		</section>
	);
};

export default TrustedOffshore;
