import Button from '../../button';
import React from 'react';

interface ReadyToCtaSectionProps {
	title: string;
	subtitle: string;
	buttonText: string;
}

const ReadyToCtaSection: React.FC<ReadyToCtaSectionProps> = ({ title, subtitle, buttonText }) => {
	return (
		<section className="custom-container mx-auto w-full max-2xl:px-[20px]">
			<div className="bg-btn-blue grid grid-cols-1 lg:grid-cols-[1fr_0.4fr] justify-center items-center my-[20px] xs:my-[34px] lg:my-[100px] rounded-lg px-[30px] sm:px-[50px] py-[12px] xs:py-[30px] lg:py-[32px] card-shadow-bold">
				<div className="text-center lg:text-left w-full">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-white mb-[10px] md:mb-[12px] leading-[24px] md:leading-[40px]">
						{title}
					</h1>
					<p className="text-white text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-semibold mb-[22px] tracking-[0.2px] w-full md:max-w-[700px]">
						{subtitle}
					</p>
				</div>

				<div className="text-center lg:text-right mr-0 md:mr-[6px]">
					<Button
						size={'medium'}
						type={'primary'}
						className="w-[176px] !px-0 xs:w-[266px] md:w-[400px] h-[48px] xs:h-[36px] md:h-[55px]"
					>
						{buttonText}
					</Button>
				</div>
			</div>
		</section>
	);
};

export default ReadyToCtaSection;
