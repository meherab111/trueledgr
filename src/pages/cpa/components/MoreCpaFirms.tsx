import cpaInfos from '../../../apis/cpa/moreCpaFirms/cpaInfos.json';

const MoreCpaFirms = () => {
	return (
		<section className="bg-[url(/images/services/bookkeeping/outsourced-service/outsourced-bg.png)] bg-no-repeat bg-cover bg-center pt-[26px] pb-[16px] md:pb-[44px] md:py-[46px] lg:py-[100px] max-2xl:px-[20px]">
			<div className="custom-container mx-auto">
				<div>
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-black mb-[6px] md:mb-[10px]">
						Why More CPA Firms Choosing Offshore Support?
					</h1>
					<p className="text-body-text text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[20px] md:mb-[50px]">
						Margins are shrinking. Deadlines are piling up. Your top talent is stuck reconciling, not
						advising.
						<br />
						Offshore bookkeeping & accounting for CPA firms lifts the load - so your firm can move faster,
						grow smarter, and stay focused on what actually matters.
					</p>
				</div>

				<div className="flex flex-col text-left items-start lg:items-start">
					{cpaInfos.map((feature, index) => {
						return (
							<div key={index} className="flex items-start gap-[15px] mb-[16px] md:mb-[18px]">
								<i className="fa-solid fa-circle-check text-btn-blue rounded-full mt-1 text-[18px] md:text-[22px]" />
								<div>
									<p className="text-black text-[14px] md:text-[16px] 2xl:text-[18px] font-montserrat font-semibold mb-[4px] md:mb-[12px]">
										{feature.title}
									</p>
									<p className="text-body-text text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[2px] md:mb-[12px]">
										{feature.line1}
										<br />
										{feature.line2}
									</p>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default MoreCpaFirms;
