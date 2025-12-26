import React from 'react';

interface bookkeepingInfos {
	description: string;
}

interface payrollInfos {
	description: string;
}

interface arInfos {
	description: string;
}

interface apInfos {
	description: string;
}

interface monthEndInfos {
	description: string;
}

interface bookkeepingInfos {
	description: string;
}

interface CleanBooksSectionProps {
	title: string;
	info1: bookkeepingInfos[];
	info2: payrollInfos[];
	info3: arInfos[];
	info4: apInfos[];
	info5: monthEndInfos[];
}

const WhatWeDoSection: React.FC<CleanBooksSectionProps> = ({ title, info1, info2, info3, info4, info5 }) => {
	return (
		<section className="bg-white w-full custom-container mx-auto mt-[30px] md:mt-[86px] mb-0 md:mb-[90px] max-2xl:px-[20px]">
			<h1 className="text-left md:text-center text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-black mb-[28px] md:mb-[56px]">
				{title}
			</h1>

			<div className="grid grid-cols-1 md:grid-cols-2 items-center mb-0 md:mb-[46px]">
				<div className="order-2 md:order-1">
					<h2 className="text-[14px] md:text-[16px] 2xl:text-[18px] font-semibold font-montserrat mb-[10px] md:mb-[20px] text-black">
						Bookkeeping & Reconciliation:
					</h2>
					<ul>
						{info1.map((item, index) => (
							<li
								key={index}
								className="flex items-start mb-[12px] md:mb-[16px] text-body-text text-[13px] md:text-[16px] font-open-sans font-normal"
							>
								<i className="fa-solid fa-circle-check text-btn-blue rounded-full mr-[14px] mt-1 text-[18px]" />

								<p>{item.description}</p>
							</li>
						))}
					</ul>
				</div>

				<div className="flex items-center justify-center order-1 md:order-2">
					<img
						src="/images/industry/distributors/distributors-doing/work-img-1.svg"
						alt="Images"
						className="w-full h-auto max-h-[230px] md:max-h-[250px] 2xl:max-h-[280px] object-contain mb-[22px] lg:mb-0"
					/>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 items-center mb-0 md:mb-[60px] gap-0 xs:gap-[30px]">
				<div className="flex items-center justify-center sm:order-1 md:order-2 lg:order-1">
					<img
						src="/images/industry/distributors/distributors-doing/work-img-2.svg"
						alt="Images"
						className="w-full h-auto max-h-[230px] md:max-h-[250px] 2xl:h-[280px] object-contain max-xs:mb-[22px]"
					/>
				</div>

				<div className="order-1 md:order-2">
					<h2 className="text-[14px] md:text-[16px] 2xl:text-[18px] font-semibold font-montserrat mb-[10px] md:mb-[20px] text-black">
						Payroll Management:
					</h2>
					<ul>
						{info2.map((item, index) => (
							<li
								key={index}
								className="flex items-start mb-[12px] md:mb-[16px] text-body-text text-[13px] md:text-[16px] font-open-sans font-normal"
							>
								<i className="fa-solid fa-circle-check text-btn-blue rounded-full mr-[14px] mt-1 text-[18px]" />

								<p>{item.description}</p>
							</li>
						))}
					</ul>
				</div>
			</div>

			<div className="grid gird-cols-1 md:grid-cols-2 items-center mb-0 md:mb-[80px]">
				<div className="order-2 md:order-1">
					<h2 className="text-[14px] md:text-[16px] 2xl:text-[18px] font-semibold font-montserrat mb-[10px] md:mb-[20px] text-black">
						Accounts Receivable Management:
					</h2>
					<ul>
						{info3.map((item, index) => (
							<li
								key={index}
								className="flex items-start mb-[12px] md:mb-[16px] text-body-text text-[13px] md:text-[16px] font-open-sans font-normal"
							>
								<i className="fa-solid fa-circle-check text-btn-blue rounded-full mr-[14px] mt-1 text-[18px]" />

								<p>{item.description}</p>
							</li>
						))}
					</ul>
				</div>

				<div className="flex items-center justify-center order-1 md:order-2">
					<img
						src="/images/industry/distributors/distributors-doing/work-img-3.svg"
						alt="Images"
						className="w-full h-auto max-h-[230px] md:max-h-[250px] 2xl:h-[280px] object-contain mb-[22px] lg:mb-0"
					/>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 items-center mb-0 md:mb-[60px] lg:mb-[80px] gap-0 xs:gap-[30px]">
				<div className="flex items-center justify-center sm:order-1 md:order-2 lg:order-1">
					<img
						src="/images/industry/distributors/distributors-doing/work-img-4.svg"
						alt="Images"
						className="w-full h-auto max-h-[230px] md:max-h-[250px] 2xl:h-[280px] object-contain max-xs:mb-[22px]"
					/>
				</div>

				<div className="order-1 md:order-2">
					<h2 className="text-[14px] md:text-[16px] 2xl:text-[18px] font-semibold font-montserrat mb-[10px] md:mb-[20px] text-black">
						Accounts Payable Management:
					</h2>
					<ul>
						{info4.map((item, index) => (
							<li
								key={index}
								className="flex items-start mb-[12px] md:mb-[16px] text-body-text text-[13px] md:text-[16px] font-open-sans font-normal"
							>
								<i className="fa-solid fa-circle-check text-btn-blue rounded-full mr-[14px] mt-1 text-[18px]" />

								<p>{item.description}</p>
							</li>
						))}
					</ul>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 items-center mb-0 md:mb-20">
				<div className="order-2 md:order-1">
					<h2 className="text-[14px] md:text-[16px] 2xl:text-[18px] font-semibold font-montserrat mb-[10px] md:mb-[20px] text-black">
						Month-End Closures:
					</h2>
					<ul>
						{info5.map((item, index) => (
							<li
								key={index}
								className="flex items-start mb-[12px] md:mb-[16px] text-body-text text-[13px] md:text-[16px] font-open-sans font-normal"
							>
								<i className="fa-solid fa-circle-check text-btn-blue rounded-full mr-[14px] mt-1 text-[18px]" />

								<p>{item.description}</p>
							</li>
						))}
					</ul>
				</div>

				<div className="flex items-center justify-center order-1 md:order-2">
					<img
						src="/images/industry/distributors/distributors-doing/work-img-5.svg"
						alt="Images"
						className="w-full h-auto max-h-[230px] md:max-h-[250px] 2xl:h-[280px] object-contain mb-[22px] lg:mb-0"
					/>
				</div>
			</div>
		</section>
	);
};

export default WhatWeDoSection;
