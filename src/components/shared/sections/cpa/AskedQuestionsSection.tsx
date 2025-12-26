import React, { useState } from 'react';

interface QuestionAnswer {
	question: string;
	answer: string;
}

interface AskedQuestionsSectionProps {
	infos: QuestionAnswer[];
}

const AskedQuestionsSection: React.FC<AskedQuestionsSectionProps> = ({ infos }) => {
	const [openIndex, setOpenIndex] = useState(0);
	const handleToggle = (index: number) => {
		setOpenIndex(openIndex === index ? -1 : index);
	};

	return (
		<section className="max-w-[1132px] mx-auto w-full grid grid-cols-1 mb-[36px] md:mb-[100px] max-2xl:px-[20px]">
			<div className="text-left md:text-center w-full md:w-1/2 mx-auto">
				<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat font-bold text-black mb-0 md:mb-[22px]">
					Frequently Asked Questions
				</h1>
			</div>
			<div className="flex flex-col">
				{infos.map((value, index) => (
					<div key={index} className="border-b-[1px] border-[#E5E5E5]">
						<div
							onClick={() => handleToggle(index)}
							className={`text-left flex justify-between px-0 md:px-6 items-center cursor-pointer`}
						>
							<p className="text-[14px] md:text-[16px] 2xl:text-[18px] font-semibold text-black font-montserrat mt-[18px] mb-[10px] md:mt-[24px] md:mb-[24px]">
								{value.question}
							</p>

							<div>
								{openIndex === index ? (
									<i className="fa-regular fa-chevron-down text-black transform rotate-180 transition-transform duration-300" />
								) : (
									<i className="fa-regular fa-chevron-down text-black transform transition-transform duration-300" />
								)}
							</div>
						</div>

						{openIndex === index && (
							<p className="text-body-text text-[13px] md:text-[16px] pr-3 md:px-6 font-open-sans font-regular w-full max-w-[1070px] mb-[16px] md:mb-[24px]">
								{value.answer}
							</p>
						)}
					</div>
				))}
			</div>
		</section>
	);
};

export default AskedQuestionsSection;
