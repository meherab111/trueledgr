const OurTeam = () => {
	return (
		<section className="h-[600px] xs:h-[710px] w-full md:h-[624px] bg-[url(/images/about/our-team/team-bg-mobile.png)] md:bg-[url(/images/about/our-team/team-bg.png)] bg-no-repeat bg-cover bg-center max-2xl:px-[20px]">
			<div className="custom-container mx-auto grid grid-rows-1 xl:grid-cols-[1.2fr_0.8fr] pt-[40px] xs:pt-[176px] md:pt-[66px] md:pb-[86px]">
				<div className="w-full text-center xl:text-left">
					<h1 className="text-[16px] xs:text-[18px] md:text-[28px] 2xl:text-[36px] capitalize font-montserrat font-bold text-white mb-[4px] md:mb-[10px]">
						Our Team’s Journey
					</h1>
					<p className="text-white text-[12px] xs:text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[18px]">
						Our team brings decades of combined experience in bookkeeping, payroll, AR/AP, reporting, and
						CFO advisory. From leading roles at global firms like Merrill Lynch to guiding 100+ startups and
						SMBs through growth and clarity, our founding team has lived both sides of finance as advisors
						and as founders.
					</p>
					<p className="text-white text-[12px] xs:text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[12px]">
						This dual lens - deep finance expertise + founder empathy - allows us to understand what most
						businesses truly need: decision-ready numbers, delivered with speed and accuracy.
					</p>{' '}
					<p className="text-white text-[12px] xs:text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[12px] md:mb-[32px]">
						Every member of our team follows a structured SOP-driven approach backed by CPA-style checklists
						and 3-layer reviews. The result? Financial systems that are transparent, audit-ready, and built
						to scale with your business.
					</p>
					<h3 className="text-white text-[14px] xs:text-[16px] md:text-[18px] 2xl:text-[20px] font-open-sans font-bold mb-[8px] md:mb-[18px]">
						Global Presence, Local Expertise
					</h3>
					<p className="text-white text-[12px] xs:text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[10px] md:mb-[18px]">
						With a footprint in the United States and an operations base in India, we blend global expertise
						with regional depth. Whether you’re a U.S. CPA firm looking for scale, a startup founder chasing
						investor-ready numbers, or an SMB owner seeking cash flow clarity -Trueledgr aligns with your
						needs
					</p>
					<p className="text-white text-[12px] xs:text-[13px] md:text-[14px] 2xl:text-[16px] font-open-sans font-normal mb-[42px]">
						Our mission is to deliver world-class outsourced finance that feels as close as in-house
					</p>
				</div>
			</div>
		</section>
	);
};

export default OurTeam;
