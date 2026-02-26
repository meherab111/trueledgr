import { Outlet, useLocation, type Location } from 'react-router';
import Header from '../components/layout/Header.tsx';
import Footer from '../components/layout/Footer.tsx';
import { useEffect } from 'react';

const RootLayout = () => {
	const location: Location = useLocation();

	useEffect(() => {
		window.scrollTo({
			top: 0
		});
	}, [location.key]);

	return (
		<div className={'w-full overflow-hidden'}>
			<Header />
			<Outlet />
			<Footer />
		</div>
	);
};

export default RootLayout;
