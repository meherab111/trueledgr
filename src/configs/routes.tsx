import { createBrowserRouter } from 'react-router';
import Home from '../pages/home';
import About from '../pages/about';
import RootLayout from '../layout/root';
import Contact from '../pages/contact';
import PayrollService from '../pages/services/payroll-service';
import LaunchpadStartup from '../pages/launchpad/startup';
import Cpa from '../pages/cpa';
import LaunchpadSmbs from '../pages/launchpad/smbs';
import Distributors from '../pages/industry/distributors';
import Fabricators from '../pages/industry/fabricators';
import Architects from '../pages/industry/architects';
import Bookkeeping from '../pages/services/bookkeeping';
import ReceivableAndPayable from '../pages/services/receivable-and-payable';
import CatchupBookkeeping from '../pages/services/catchup-bookkeeping';

const router = createBrowserRouter([
	{
		path: '/',
		element: <RootLayout />,
		children: [
			{
				path: '/',
				element: <Home />
			},
			{
				path: '/about',
				element: <About />
			},
			{
				path: '/services/bookkeeping-service',
				element: <Bookkeeping />
			},
			{
				path: '/services/payroll-service',
				element: <PayrollService />
			},
			{
				path: '/services/receivable--payable',
				element: <ReceivableAndPayable />
			},
			{
				path: '/services/catch-up-bookkeeping',
				element: <CatchupBookkeeping />
			},
			{
				path: '/industry/stone-distributors--suppliers',
				element: <Distributors />
			},
			{
				path: '/industry/stone-fabricators',
				element: <Fabricators />
			},
			{
				path: '/industry/architects--designers',
				element: <Architects />
			},
			{
				path: '/industry/launchpad-startups',
				element: <LaunchpadStartup />
			},
			{
				path: '/industry/launchpad-smbs',
				element: <LaunchpadSmbs />
			},
			{
				path: '/contact',
				element: <Contact />
			},
			{
				path: '/for-cpa-firms',
				element: <Cpa />
			}
		]
	}
]);

export default router;
