import Button from '../../button';
import React from 'react';

interface FreeConsultationSectionProps {
	title: string;
	para1: string;
	para2: string;
	buttonText: string;
	para3: string;
}

const FreeConsultationSection: React.FC<FreeConsultationSectionProps> = ({
	title,
	para1,
	para2,
	buttonText,
	para3
}) => {
	return (
		<section className="max-2xl:mx-[20px]">
			<div className="custom-container mx-auto my-[26px] md:mt-[96px] md:mb-[86px] py-[28px] md:py-[42px] bg-[url(/images/home/stop-worrying/stop-worry-mobile.png)] md:bg-[url(/images/home/stop-worrying/background.png)] bg-no-repeat bg-cover bg-center rounded-sm md:rounded-xl">
				<div className="text-center w-full md:w-10/11 mx-auto px-[14px] xs:px-[30px] md:px-0">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-bold text-white mb-[14px] md:mb-[32px]">
						{title}
					</h1>
					<p className="text-[13px] md:text-[18px] 2xl:text-[20px] font-open-sans font-normal mb-[18px] md:mb-[60px] text-white">
						{para1}
					</p>
					<p className="text-[13px] md:text-[18px] 2xl:text-[20px] font-montserrat font-medium text-white mb-[26px] md:mb-[42px]">
						{para2}
					</p>

					<div className="mb-[18px] md:mb-[22px]">
						<Button
							size={'medium'}
							type={'primary'}
							className="w-[206px] !px-0 xs:w-[306px] md:w-[480px] h-auto"
						>
							{buttonText}
						</Button>
					</div>

					<p className="text-[#FBBC05] font-open-sans text-[12px] md:text-[14px] 2xl:text-[16px] italic font-semibold mb-[8px]">
						{para3}
					</p>
				</div>
			</div>
		</section>
	);
};

export default FreeConsultationSection;
