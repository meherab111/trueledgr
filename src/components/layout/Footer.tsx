import { Link } from 'react-router';
import Button from '../shared/button';
import Social from '../shared/social';
import { useState } from 'react';
import servicesLinks from '../../apis/footer/servicesLinks.json';
import industryLinks from '../../apis/footer/industryLinks.json';
import resourcesLinks from '../../apis/footer/resourcesLinks.json';
import otherLinks from '../../apis/footer/otherLinks.json';
import getInTouchInfos from '../../apis/footer/getInTouchInfos.json';
import footerSections from '../../apis/footer/footerSections.json';

const Footer = () => {
	const [openIndex, setOpenIndex] = useState(0);
	const handleToggle = (index: number) => {
		setOpenIndex(openIndex === index ? -1 : index);
	};

	return (
		<footer className="bg-[url(/images/footer/bg-footer.png)] bg-no-repeat bg-cover bg-center overflow-x-hidden max-2xl:px-[20px]">
			<div className="custom-container mx-auto pt-[32px] md:pt-[64px]">
				<div className="flex flex-col justify-center items-center lg:justify-start lg:items-start">
					<Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
						<img
							src="/images/logos/logo-white.png"
							className="w-[132px] h-auto xs:w-[176px] xs:h-[36px] md:w-[252px] md:h-[50px] mb-[10px] lg:mb-[34px]"
							alt="Trueledgr Logo"
						/>
					</Link>
					<p className="text-white text-center font-open-sans text-[13px] md:text-[16px] font-semibold block lg:hidden md:text-center mt-[10px] xs-340px:mb-[22px]">
						Don’t let bookkeeping stress you out. let us handle it for you!
					</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-[1fr_1.2fr_1.2fr_0.8fr_0.8fr]">
					<div className="flex flex-col gap-[25px] text-center lg:text-left">
						<p className="text-white font-open-sans text-[13px] md:text-[16px] font-light hidden lg:block">
							Don’t let bookkeeping stress you out. let us handle it for you!
						</p>

						<div className="hidden md:flex flex-col gap-[22px] pr-[10px]">
							<p className="text-[14px] md:text-[20px] 2xl:text-[22px] text-white text-left capitalize font-semibold font-montserrat">
								Get In Touch
							</p>
							{getInTouchInfos.map((info, index) => {
								return (
									<div key={index}>
										<div className="flex flex-col">
											<div className="flex gap-[14px]">
												<img
													src={info.imgSrc}
													alt="images"
													className="w-[20px] h-[20px] md:w-auto md:h-auto"
												/>
												<p className="text-footer-link text-[13px] md:text-base font-open-sans font-light">
													{info.description}
												</p>
											</div>
										</div>
									</div>
								);
							})}
						</div>
					</div>

					<div className="hidden md:flex flex-col lg:justify-self-end px-[10px]">
						<p className="text-[14px] md:text-[20px] 2xl:text-[22px] text-white capitalize font-semibold mb-[18px] font-montserrat">
							Services
						</p>
						<div className="flex flex-col gap-[12px]">
							{servicesLinks.map(({ path, label }) => (
								<Link
									key={path}
									to={path}
									onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
									className="text-footer-link capitalize font-open-sans text-[13px] md:text-[16px] font-light hover:text-white"
								>
									<span className="flex items-center gap-[14px]">
										<img src="/images/footer/arrow-icon.png" alt="arrow-icon" />
										{label}
									</span>
								</Link>
							))}
						</div>
					</div>

					<div className="hidden md:flex flex-col lg:justify-self-end px-[10px]">
						<p className="text-[14px] md:text-[20px] 2xl:text-[22px] text-white capitalize font-semibold mb-[18px] font-montserrat">
							Industries
						</p>
						<div className="flex flex-col gap-[12px]">
							{industryLinks.map(({ path, label }) => (
								<Link
									key={path}
									to={path}
									onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
									className="text-footer-link capitalize font-open-sans text-[13px] md:text-[16px] font-light hover:text-white"
								>
									<span className="flex items-center gap-[14px]">
										<img src="/images/footer/arrow-icon.png" alt="arrow-icon" />
										{label}
									</span>
								</Link>
							))}
						</div>
					</div>

					<div className="hidden md:flex flex-col lg:justify-self-end max-lg:mt-[20px] px-[10px]">
						<p className="text-[14px] md:text-[20px] 2xl:text-[22px] text-white capitalize font-semibold mb-[18px] font-montserrat">
							Resources
						</p>
						<div className="flex flex-col gap-[12px]">
							{resourcesLinks.map(({ path, label }) => (
								<Link
									key={path}
									to={path}
									onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
									className="text-footer-link capitalize font-open-sans text-[13px] md:text-[16px] font-light hover:text-white"
								>
									<span className="flex items-center gap-[14px]">
										<img src="/images/footer/arrow-icon.png" alt="arrow-icon" />
										{label}
									</span>
								</Link>
							))}
						</div>
					</div>

					<div className="hidden md:flex flex-col lg:justify-self-end max-lg:mt-[20px] pl-[10px]">
						<p className="text-[14px] md:text-[20px] 2xl:text-[22px] text-white capitalize font-semibold mb-[18px] font-montserrat">
							Company
						</p>
						<div className="flex flex-col gap-[12px]">
							{otherLinks.map(({ path, label }) => (
								<Link
									key={path}
									to={path}
									onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
									className="text-footer-link capitalize font-open-sans text-[13px] md:text-[16px] font-light hover:text-white"
								>
									<span className="flex items-center gap-[14px]">
										<img src="/images/footer/arrow-icon.png" alt="arrow-icon" />
										{label}
									</span>
								</Link>
							))}
						</div>
					</div>
				</div>

				<div className="md:hidden mt-[16px] flex flex-col gap-[10px]">
					{footerSections.map((section, idx) => (
						<div key={idx} className="bg-[#05428b] rounded-[6px] border-[1px] border-[#0c4b98]">
							<div
								className="flex justify-between items-center px-5 py-2 cursor-pointer"
								onClick={() => handleToggle(idx)}
							>
								<p className="text-white font-semibold text-[16px] font-montserrat">{section.title}</p>
								<img
									src={`/images/footer/${openIndex === idx ? 'minus-icon.png' : 'plus-icon.png'}`}
									alt="toggle icon"
									className="w-[20px] h-[20px]"
								/>
							</div>
							{openIndex === idx && (
								<div className="px-5 pb-2 flex flex-col gap-[2px]">
									{section.links.map(({ path, label }) => (
										<Link
											key={path}
											to={path}
											onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
											className="text-footer-link text-[14px] font-open-sans font-light capitalize hover:text-white"
										>
											{label}
										</Link>
									))}
								</div>
							)}
						</div>
					))}
				</div>

				<div className="grid grid-cols-1 xs:grid-cols-2 mt-[24px] md:mt-0 md:flex md:flex-col">
					<div className="flex md:hidden flex-col gap-[16px]">
						<p className="text-[14px] md:text-[20px] 2xl:text-[22px] text-white text-left capitalize font-semibold font-montserrat">
							Get In Touch
						</p>
						{getInTouchInfos.map((info, index) => {
							return (
								<div key={index}>
									<div className="flex flex-col">
										<div className="flex gap-[14px]">
											<img
												src={info.imgSrc}
												alt="images"
												className="w-[20px] h-[20px] md:w-auto md:h-auto"
											/>
											<p className="text-footer-link text-[13px] md:text-base font-open-sans font-light">
												{info.description}
											</p>
										</div>
									</div>
								</div>
							);
						})}
					</div>

					<div className="flex flex-col-reverse md:flex-row items-start md:items-center justify-between mb-[30px]">
						<Button size="medium" type="secondary">
							Meet an expert
						</Button>

						<div className="flex flex-col gap-[14px] mb-[26px] mt-[20px] xs:mt-0">
							<p className="text-[14px] md:text-[20px] 2xl:text-[22px] text-white font-semibold font-montserrat">
								Follow us
							</p>
							<div className="flex gap-[16px] md:gap-[28px]">
								<Social type="linkedin" link="https://linkedin.com/">
									<img
										src={'/images/footer/linkedin.png'}
										alt="Linkedin Image"
										className="w-auto h-[20px] md:h-auto"
									/>
								</Social>
								<Social type="facebook" link="https://facebook.com/">
									<img
										src={'/images/footer/facebook.png'}
										alt="Facebook Image"
										className="w-auto h-[20px] md:h-auto"
									/>
								</Social>
								<Social type="whatsapp" link="https://whatsapp.com/">
									<img
										src={'/images/footer/whatsapp.png'}
										alt="Whatsapp Image"
										className="w-auto h-[20px] md:h-auto"
									/>
								</Social>
								<Social type="instagram" link="https://instagram.com/">
									<img
										src={'/images/footer/instagram.png'}
										alt="Instagram image"
										className="w-auto h-[20px] md:h-auto"
									/>
								</Social>
								<Social type="youtube" link="https://youtube.com/">
									<img
										src={'/images/footer/youtube.png'}
										alt="YouTube image"
										className="w-auto h-[20px] md:h-auto"
									/>
								</Social>
							</div>
						</div>
					</div>
				</div>
				<hr className="w-full border-1 opacity-50 border-[#104A8D] mb-[4px]" />

				<div className={'p-4 md:p-5 text-center'}>
					<p className="font-open-sans text-white text-[13px] md:text-[16px] font-thin mb-0 md:mb-[10px]">
						© 2025 Trueledgr.com
					</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
