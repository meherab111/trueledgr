import React from 'react';

interface HomeImageSectionProps {
	title: string;
}

const HomeImageSection: React.FC<HomeImageSectionProps> = ({ title }) => {
	return (
		<section>
			<div className="flex items-center mx-auto bg-[url(/images/about/about-image/about-us-bg.png)] w-full h-[73px] sm:h-[164px] md:h-[264px] bg-no-repeat bg-cover bg-center pt-[48px] md:pt-[54px]">
				<h1 className="mx-auto text-[20px] md:text-[38px] 2xl:text-[48px] font-montserrat capitalize font-bold text-white">
					{title}
				</h1>
			</div>
		</section>
	);
};

export default HomeImageSection;
