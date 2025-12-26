import React, { useEffect, useState } from 'react';
import resultsInfo from '../../apis/home/trustedBy/resultsInfo.json';

interface TrustedBySectionProps {
	subtitle: string;
}

const TrustedBySection: React.FC<TrustedBySectionProps> = ({ subtitle }) => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		const handleResize = () => {
			setIsMobile(window.innerWidth < 1010);
			if (window.innerWidth >= 1010) {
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
		<section className="bg-white py-[30px] md:py-[90px] max-2xl:mx-[20px]">
			<div className="custom-container mx-auto">
				<div className="text-left md:text-center w-full mx-auto">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat font-bold text-black mb-[8px] md:mb-[12px]">
						Proven Performance. Trusted by Businesses Across the USA
					</h1>
					<p className="text-body-text text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[24px] md:mb-[36px]">
						{subtitle}
					</p>
				</div>

				<div className="w-full bg-btn-blue rounded-sm md:rounded-lg">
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
								<p className="text-white text-[13px] md:text-[16px] font-open-sans font-normal text-center">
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
										idx === currentIndex ? 'bg-white scale-115' : 'bg-[#66b6fb]'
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

export default TrustedBySection;
