import Button from '../../button';
import React from 'react';

interface BetterWaySectionProps {
	para1: string;
	para2: string;
	para3: string;
}

const BetterWaySection: React.FC<BetterWaySectionProps> = ({ para1, para2, para3 }) => {
	return (
		<section className="h-auto max-h-[540px] bg-[url(/images/industry/distributors/better-way-distributors/bg-mobile.png)] md:bg-[url(/images/industry/distributors/better-way-distributors/ready-to-stop-bg.png)] bg-no-repeat bg-cover bg-center my-[20px] md:my-[80px] max-2xl:px-[20px]">
			<div className="custom-container mx-auto">
				<div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] py-[178px] xs:py-[200px] md:py-[90px]">
					<div className="w-full text-center md:text-left">
						<div>
							<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-white mb-[12px] md:mb-[22px] leading-[22px] md:leading-[36px] lg:leading-[42px]">
								Looking for a better way to handle your finances?
							</h1>
							<p className="text-white text-[13px] md:text-[16px] font-open-sans font-normal mb-[12px] xs:mb-[16px] md:mb-[22px]">
								{para1}
							</p>
							<p className="text-white text-[14px] md:text-[16px] font-open-sans font-bold md:font-normal mb-[12px] xs:mb-[24px] md:mb-[34px] max-w-[580px]">
								{para2}
							</p>
						</div>
						<div>
							<Button
								type="primary"
								size="medium"
								className="w-[284px] md:w-[392px] h-[36px] md:h-[55px] mb-[12px] xs:mb-[18px] !px-0"
							>
								Book Your Free Finance Strategy Call
							</Button>
						</div>

						<p className="text-[#FBBC05] font-open-sans text-[13px] md:text-[16px] font-semibold italic mb-[12px] md:tracking-[1px]">
							{para3}
						</p>
					</div>
				</div>
			</div>
		</section>
	);
};

export default BetterWaySection;
