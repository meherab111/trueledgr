import { useEffect, useState } from 'react';
import imgSrc from '../../apis/home/softwareExpertise/imgSrc.json';
import resultsInfo from '../../apis/home/softwareExpertise/resultsInfo.json';

const SoftwareExpertiseSection = () => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		const handleResize = () => {
			setIsMobile(window.innerWidth < 968);
			if (window.innerWidth >= 968) {
				setCurrentIndex(0);
			}
		};
		handleResize();

		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, []);

	const getVisibleItems = () => {
		if (!isMobile) return resultsInfo;
		if (currentIndex === 0) return resultsInfo.slice(0, 3);
		return resultsInfo.slice(3);
	};

	const visibleItems = getVisibleItems();

	return (
		<section className="bg-[#E3F2FD] pt-[24px] md:pt-[40px] lg:pt-[80px] pb-[110px] mb-[126px] md:mb-[290px] lg:mb-[246px] max-2xl:px-[20px]">
			<div className="relative custom-container mx-auto grid grid-cols-1 md:grid-cols-2 gap-[22px] md:gap-[34px]">
				<div className="text-left w-full pt-0 lg:py-[30px]">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat font-bold text-black mb-[8px] md:mb-[12px]">
						Our Software Expertise
					</h1>
					<p className="text-body-text text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-medium mb-0 md:mb-[44px]">
						We are proficient in all major accounting and{' '}
						<span className="font-bold">bookkeeping software platforms,</span> ensuring seamless integration
						and efficient financial management for your business.
					</p>
				</div>
				<div className="flex justify-center lg:justify-end items-center lg:items-start">
					<div className="grid grid-cols-3 gap-[12px] md:gap-[18px] place-items-center">
						{imgSrc.map((source, index) => {
							return (
								<img
									key={index}
									src={source.src}
									alt="software image"
									className="w-[120px] lg:w-[178px] h-[40px] lg:h-[58px] object-contain"
								/>
							);
						})}
					</div>
				</div>

				<div className="absolute top-[284px] md:top-[300px] lg:top-[270px] w-full bg-dark-blue rounded-sm md:rounded-lg">
					<div className="px-[12px] md:px-[32px] py-0 md:py-[22px] h-auto min-h-[146px] md:min-h-[244px] grid grid-cols-3 lg:grid-cols-5 items-center gap-4 justify-items-center">
						{visibleItems.map((results, index) => (
							<div key={index} className="flex flex-col items-center">
								<img
									src={results.imgSrc}
									alt={results.title}
									className="mb-[8px] md:mb-[16px] w-[24px] h-[24px] md:w-[52px] md:h-[52px]"
								/>
								<p className="text-[18px] md:text-[28px] 2xl:text-[36px] font-bold font-montserrat text-white mb-[6px]">
									{results.result}
								</p>
								<p className="text-white text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal text-center">
									{results.title}
								</p>
							</div>
						))}
					</div>

					{isMobile && (
						<div className="xl:hidden flex justify-center space-x-[6px] pb-[24px]">
							{[0, 1].map((idx) => (
								<button
									key={idx}
									onClick={() => setCurrentIndex(idx)}
									className={`w-[8px] h-[8px] rounded-full transition-all duration-300 cursor-pointer ${
										idx === currentIndex ? 'bg-white scale-115' : 'bg-[#6681a1]'
									}`}
								/>
							))}
						</div>
					)}
				</div>
			</div>
		</section>
	);
};

export default SoftwareExpertiseSection;
