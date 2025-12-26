import { Outlet } from 'react-router';

import Header from '../components/layout/Header.tsx';
import Footer  from '../components/layout/Footer.tsx';
import { useLenis } from '../hooks/useLenis.ts';

const RootLayout = () => {

	useLenis();
	return (
		<div className={'w-full overflow-hidden'}>
			<Header />
			<Outlet />
			<Footer />
		</div>
	);
};

export default RootLayout;
