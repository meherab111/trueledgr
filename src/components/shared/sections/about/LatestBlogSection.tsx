import { NavLink } from 'react-router';
import blogInfos from '../../../../apis/about/latestBlog/blogInfos.json';

const LatestBlogSection = () => {
	return (
		<section className="custom-container mx-auto mt-[32px] md:mt-[56px] lg:mt-[86px] mb-[32px] md:mb-[70px] lg:mb-[100px]">
			<div className="text-center w-full max-2xl:px-[20px]">
				<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-black mb-[24px] md:mb-[48px]">
					Our Latest Blog
				</h1>
			</div>

			<div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-[15px] md:gap-[28px] max-2xl:px-[20px] max-md:overflow-x-auto no-scrollbar">
				{blogInfos.map((results, index) => {
					return (
						<div
							key={index}
							className="w-full min-w-[261px] md:min-w-0 flex flex-col items-center bg-white border-[1px] border-[#DCE8F1] rounded-lg pt-[8px] pb-[10px] px-[6px] md:px-[10px]"
						>
							<div className="bg-[#F5F5F5] w-full rounded-sm">
								<img
									src={results.imgSrc}
									alt="Images"
									className="w-full max-w-[212px] md:max-w-[410px] h-auto max-h-[110px] md:max-h-[251px] object-contain p-[6px] md:p-[20px] mx-auto"
								/>
							</div>
							<div className="text-left mt-[12px] md:mt-[28px] mb-[6px] md:mb-[16px] px-[10px]">
								<div className="flex items-center mb-[10px] md:mb-[12px]">
									<img
										src="/images/about/latest-blog/date.svg"
										alt="date icon"
										className="w-[20px] h-[20px]"
									/>
									<p className="text-[12px] md:text-[14px] 2xl:text-[16px] font-normal font-open-sans text-black ml-[6px]">
										{results.date}
									</p>
								</div>
								<p className="text-[14px] md:text-[16px] 2xl:text-[18px]  font-semibold font-montserrat text-black mb-[2px] md:mb-[8px]">
									{results.title}
								</p>
								<p className="text-body-text text-[13px] md:text-[16px] font-open-sans font-normal mb-[2px] md:mb-[16px]">
									{results.description}
								</p>
								<NavLink
									to="/"
									className="text-btn-blue text-[13px] md:text-[16px] font-open-sans font-normal"
								>
									Read More
								</NavLink>
							</div>
						</div>
					);
				})}
			</div>
		</section>
	);
};

export default LatestBlogSection;
