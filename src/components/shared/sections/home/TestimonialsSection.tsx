import { useEffect, useState } from 'react';
import Button from '../../button';
import userInfos from '../../apis/home/testimonials/userInfos.json';
import clientsReviews from '../../apis/home/testimonials/clientsReviews.json';

const TestimonialsSection = () => {
	const starArr = Array(5).fill(null);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [itemsToShow, setItemsToShow] = useState(1);

	useEffect(() => {
		const handleResize = () => {
			setItemsToShow(1);
		};
		handleResize();

		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, []);

	return (
		<section className="bg-[#f3f9fe] bg-[url(/images/home/testimonials/bg-img.png)] bg-no-repeat bg-cover bg-center py-[30px] lg:py-[104px] mt-[16px] md:mt-[102px] max-2xl:px-[20px]">
			<div className="custom-container mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.1fr_1.2fr] gap-[36px] md:gap-[84px]">
				<div>
					<div className="text-center lg:text-left w-full lg:w-17/19">
						<p className="text-[12px] md:text-[20px] 2xl:text-[22px] font-montserrat font-semibold text-dark-blue mb-0 md:mb-[10px] mt-0 md:mt-[22px]">
							Testimonial’s
						</p>
						<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-black mb-0 md:mb-[30px] leading-[28px] md:leading-[44px]">
							Our Client’s Review Inspired Us The Most to Improve Our Services
						</h1>
					</div>

					<div className="hidden md:flex flex-col items-center lg:flex-row md:items-center gap-3 md:gap-6 mb-[30px] mt-[20px]">
						<div className="flex items-center -space-x-3">
							{userInfos.map((img, index) => (
								<img
									key={index}
									src={img.imgSrc}
									alt={`User ${index}`}
									className="w-[34px] h-[34px] md:w-[44px] md:h-[44px] rounded-full bg-white border-[0.5px] border-white shadow"
								/>
							))}
						</div>
						<div className="flex flex-col items-center md:items-start text-center md:text-left">
							<div className="flex items-center">
								{starArr.map((_, index) => (
									<i
										key={index}
										className="fa-solid fa-star text-[#FBBC05] w-4 h-4 md:w-5 md:h-5 mr-[2px] pt-[2px]"
									></i>
								))}
							</div>
							<p className="text-[12px] md:text-[14px] 2xl:text-[16px] text-body-text font-open-sans font-normal capitalize pt-[2px]">
								From 1k+ review
							</p>
						</div>
					</div>

					<div className="hidden md:flex justify-center lg:justify-start">
						<Button size={'medium'} type={'secondary'} className="w-[200px] md:w-[275px]">
							View All Feedback
						</Button>
					</div>
				</div>

				<div className="grid grid-cols-1 justify-items-center">
					{clientsReviews.slice(currentIndex, currentIndex + itemsToShow).map((reviews, index) => (
						<div
							key={index}
							className="relative bg-white rounded-lg w-full min-w-[300px] xs:min-w-[370px] md:max-w-[674px] h-auto border border-[#E8E8E8] px-[20px] md:px-[40px] py-0 md:py-[32px] mt-0 md:mt-[20px]"
						>
							<div className="absolute -top-[27px] left-[20px] md:left-[40px]">
								<img
									src={reviews.imgSrc}
									alt={reviews.author}
									className="w-[55px] md:w-[99px] h-[55px] md:h-[99px] rounded-full"
								/>
							</div>
							<p className="italic text-[13px] md:text-[16px] 2xl:text-[18px] font-open-sans font-medium pt-[50px] md:pt-[72px] pb-[20px] md:pb-[42px] text-body-text">
								{reviews.text}
							</p>
							<h4 className="text-[13px] md:text-[20px] 2xl:text-[22px] font-montserrat font-semibold text-black">
								{reviews.author}
							</h4>
							<p className="text-[11px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[20px] md:mb-[32px] text-body-text">
								{reviews.position}
							</p>
							<hr className="absolute bottom-[-1px] left-0 right-0 border-[1px] border-btn-blue w-15/17 mx-auto" />
						</div>
					))}

					<div className="flex justify-center mt-[32px] space-x-[4px] md:space-x-[10px]">
						{Array.from({ length: Math.ceil(clientsReviews.length / itemsToShow) }).map((_, idx) => (
							<button
								key={idx}
								onClick={() => setCurrentIndex(idx * itemsToShow)}
								className={`w-[8px] h-[8px] md:w-[14px] md:h-[14px] rounded-full transition-all duration-300 cursor-pointer ${
									idx === Math.floor(currentIndex / itemsToShow)
										? 'bg-btn-blue scale-125'
										: 'bg-[#a4cef8]'
								}`}
							></button>
						))}
					</div>

					<div className="flex md:hidden flex-row items-center md:flex-row md:items-center gap-3 md:gap-6 mb-[38px] mt-[20px]">
						<div className="flex items-center -space-x-3">
							{userInfos.map((img, index) => (
								<img
									key={index}
									src={img.imgSrc}
									alt={`User ${index}`}
									className="w-[25px] h-[25px] rounded-full bg-white border-[0.5px] border-white shadow"
								/>
							))}
						</div>
						<div className="flex flex-col items-center md:items-start text-center md:text-left">
							<div className="flex items-center">
								{starArr.map((_, index) => (
									<i
										key={index}
										className="fa-solid fa-star text-[#FBBC05] w-[10px] h-[10px] mr-[8px]"
									></i>
								))}
							</div>
						</div>
					</div>

					<div className="flex md:hidden justify-center md:justify-start">
						<Button size={'medium'} type={'secondary'} className="w-[200px] md:w-[275px]">
							View All Feedback
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
};

export default TestimonialsSection;
