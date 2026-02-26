import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import Button from '../shared/button';
import navlinks from '../../apis/header/navLinks.json';

const Header = () => {
	const location = useLocation();
	const navigate = useNavigate();
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [openDropdown, setOpenDropdown] = useState<string | null>(null);
	const dropdownRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
				setOpenDropdown(null);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);

	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth >= 768) {
				setIsMenuOpen(false);
				setOpenDropdown(null);
			}
		};

		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, []);

	useEffect(() => {
		document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
	}, [isMenuOpen]);

	const handleLinkClick = (path: string) => {
		setIsMenuOpen(false);
		navigate(path);
	};

	return (
		<header className="fixed top-0 bg-white w-full h-[69px] md:h-[84px] px-[4px] xs:px-[18px] md:px-[32px] xl:px-[78px] py-[16px] md:py-[18px] z-[100]">
			<nav className="flex items-center justify-between">
				{/* Burger Icon */}
				<div className="flex items-center">
					<button
						onClick={() => setIsMenuOpen(true)}
						className="xl:hidden text-dark-blue focus:outline-none cursor-pointer"
					>
						<img src="/images/header/burger-menu.png" alt="Burger Icon" className="w-[38px] h-[38px]" />
					</button>
					{/* Logo */}
					<Link to="/">
						<img
							src="/images/logos/logo-blue.png"
							className="w-[102px] xs:w-[112px] md:w-[212px] 2xl:w-[252px] h-[22px] md:h-auto 2xl:h-[50px] p-0 xs:pl-[12px] xl:pl-0"
							alt="Trubookz Logo"
						/>
					</Link>
				</div>

				{/* Desktop Nav */}
				<div
					className="hidden xl:flex items-center lg:space-x-[14px] xl:space-x-[28px] 2xl:space-x-[52px] relative"
					ref={dropdownRef}
				>
					{navlinks.map(({ path, label, dropdown }) => (
						<div key={path} className="relative">
							<button
								onClick={() => {
									if (dropdown) {
										setOpenDropdown(openDropdown === path ? null : path);
									} else {
										handleLinkClick(path);
										setOpenDropdown(null);
									}
								}}
								className={classNames(
									'text-dark-blue capitalize font-open-sans font-semibold text-[12px] md:text-[14px] 2xl:text-[16px] flex items-center cursor-pointer',
									location.pathname === path ? 'text-gray-400' : ''
								)}
							>
								{label}
								{dropdown && (
									<i
										className={classNames(
											'fa-light fa-chevron-down ml-1 text-[10px] opacity-80 transition-transform duration-300',
											openDropdown === path ? 'rotate-180' : ''
										)}
									></i>
								)}
							</button>

							{dropdown && openDropdown === path && (
								<div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg z-999 w-[300px]">
									<ul className="flex flex-col p-2 mt-2 text-left">
										{dropdown.map((item, index) => {
											const route = `${path}/${item
												.toLowerCase()
												.replace(/\s+/g, '-')
												.replace(/[^\w-]/g, '')}`;
											return (
												<li
													key={index}
													className="my-1 py-2 px-4 text-dark-blue cursor-pointer capitalize font-open-sans font-semibold text-[16px] hover:bg-[#e3f2fd]"
													onClick={() => {
														handleLinkClick(route);
														setOpenDropdown(null);
													}}
												>
													{item}
												</li>
											);
										})}
									</ul>
								</div>
							)}
						</div>
					))}
				</div>

				<div className="flex items-center gap-[4px] xs:gap-[8px] sm:gap-[12px] 2xl:gap-[24px] sm:ml-[24px] md:ml-0">
					<Link to="/for-cpa-firms">
						<Button
							size="medium"
							type="tertiary"
							className="max-xs-340px:bg-btn-blue max-xs-340px:text-white max-md:text-[10px]"
						>
							For CPA firms
						</Button>
					</Link>
					<Link to="/contact">
						<Button size="medium" type="primary" className="visible max-xs-340px:hidden max-md:text-[10px]">
							Get Started
						</Button>
					</Link>
				</div>
			</nav>

			{/* Mobile Fullscreen Menu */}
			<div
				className={classNames(
					'fixed top-0 right-0 w-full h-dvh bg-[url(/images/header/header-bg.png)] bg-no-repeat bg-cover bg-center z-999 transform transition-transform duration-300 ease-in-out',
					isMenuOpen ? 'translate-y-0' : '-translate-y-full'
				)}
			>
				<div className="flex flex-col justify-center space-y-[16px] md:space-y-[22px] font-primary mr-[20px] md:mr-[40px] mt-[20px]">
					{/* Close Button */}
					<button
						onClick={() => setIsMenuOpen(false)}
						className="cursor-pointer text-right text-red-600 text-[36px]"
					>
						&times;
					</button>
					{navlinks.map(({ path, label, dropdown }) => {
						if (dropdown) {
							return dropdown.map((item, idx) => {
								const route = `${path}/${item
									.toLowerCase()
									.replace(/\s+/g, '-')
									.replace(/[^\w-]/g, '')}`;
								return (
									<button
										key={`${path}-${idx}`}
										onClick={() => handleLinkClick(route)}
										className="cursor-pointer text-right md:text-center w-full text-[16px] md:text-[20px] font-montserrat font-semibold text-white"
									>
										{item}
									</button>
								);
							});
						} else {
							return (
								<button
									key={path}
									onClick={() => handleLinkClick(path)}
									className="cursor-pointer text-right md:text-center w-full text-[16px] md:text-[20px] font-montserrat font-semibold text-white"
								>
									{label}
								</button>
							);
						}
					})}
				</div>
			</div>
		</header>
	);
};

export default Header;
