import Button from '../../../../components/shared/button';
import problemInfos from '../../../../apis/launchpad/startups/leastOfProblems/problemInfos.json';

const LeastOfProblems = () => {
	return (
		<section className="h-[720px] xs:h-[640px] md:h-[800px] xl:h-[780px] bg-[url(/images/launchpad/startups/least-of-problems/problem-bg-mobile.png)] md:bg-[url(/images/launchpad/startups/least-of-problems/problem-bg.png)] bg-no-repeat bg-cover bg-center max-2xl:px-[20px]">
			<div className="custom-container mx-auto grid grid-rows-1 md:grid-cols-[3fr_1fr] pt-[190px] md:pt-[76px] md:pb-[86px]">
				<div>
					<div className="text-center md:text-left">
						<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-white mb-[4px] md:mb-[8px] mx-auto w-full max-sm:max-w-[360px]">
							Let’s Make Your Books the Least of Your Problems
						</h1>
						<p className="text-white text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-normal mb-[12px] md:mb-[14px] max-md:mx-auto w-full max-w-[300px] md:max-w-[800px]">
							Most startups don't struggle because of sales or operations . They struggle because their
							finances are messy, unclear, or delayed.
						</p>
						<p className="text-white text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-normal mb-[22px] md:mb-[20px] max-md:mx-auto w-full max-w-[350px] md:max-w-[800px]">
							Trueledgr LaunchPad helps you clean it all up fast, simple, and without disrupting your
							team. Even one short call could reveal gaps you didn't know were there.
						</p>
						<div className="flex flex-row md:flex-col justify-center">
							{problemInfos.map((Info, index) => (
								<div className="flex items-center flex-col md:flex-row mb-0 md:mb-[20px]" key={index}>
									<img
										className="md:mr-[20px] w-[50px] md:w-[72px] h-[50px] md:h-[72px] object-contain"
										src={Info.imgSrc}
										alt="icons"
									/>
									<p className="text-white text-center md:text-left text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-medium max-sm:max-w-[280px]">
										{Info.title}
									</p>
								</div>
							))}
						</div>
					</div>
					<div className="flex justify-center md:justify-start">
						<Button
							type="primary"
							size="medium"
							className="h-auto md:h-[55px] mb-[18px] md:mb-[22px] mt-[24px] md:mt-[30px]"
						>
							Let’s Talk — Schedule Your Free Consultation Now
						</Button>
					</div>
					<p className="text-[#FBBC05] text-center md:text-left font-open-sans text-[12px] md:text-[14px] font-semibold italic mb-[8px] md:tracking-[1px]">
						It’s free. It’s useful. And it might just save your startup a lot.
					</p>
				</div>
			</div>
		</section>
	);
};

export default LeastOfProblems;
