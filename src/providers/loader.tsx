import React, {
	createContext,
	type FC,
	type ReactElement,
	type ReactNode,
	useEffect,
	useState
} from 'react';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface ILoaderContext {
	loader: boolean;
	loading: boolean;
	setLoader: React.Dispatch<React.SetStateAction<boolean>>;
}

const LoaderContext = createContext<ILoaderContext>({ loader: false, loading: false, setLoader: () => {} });

interface ILoaderProvider {
	children: string | ReactNode | ReactElement;
}

export const LoaderProvider: FC<ILoaderProvider> = ({ children }) => {
	const [loader, setLoader] = useState(true);
	const val = { loader, setLoader, loading: loader };

	useEffect(() => {
		if (loader) {
			document.body.classList.add('overflow-hidden');
		} else {
			document.body.classList.remove('overflow-hidden');
		}
	}, [loader]);

	useGSAP(() => {
		const tl = gsap.timeline({
			onComplete: () => setLoader(false),
		});

		tl.fromTo(
			'.loader img',
			{ y: 0 },
			{ y: -1200, duration: 0.9, delay: 2 }
		);

		tl.fromTo(
			'.loader',
			{ y: 0 },
			{ y: -1200, duration: 0.6 },
			'<50%'
		);
	});

	return (
		<LoaderContext.Provider value={val}>
			{loader && (
				<div className="w-full z-[999] h-full fixed top-0 left-0 bg-dark-blue flex justify-center items-center loader">
					<img src={'/images/logos/logo-white.png'} alt={'Trueledgr Logo'} className="w-[252px] xs:w-[352px] h-auto" />
				</div>
			)}
			{children}
		</LoaderContext.Provider>
	);
};

// export const useLoader = () => useContext(LoaderContext);
