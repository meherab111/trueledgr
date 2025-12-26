import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

export const useLenis = () => {
	useEffect(() => {
		const lenis = new Lenis({
			duration: 1.5,
			easing: (t) => 1 - Math.pow(1 - t, 5)
		});

		function raf(time: number) {
			lenis.raf(time);
			requestAnimationFrame(raf);
		}

		requestAnimationFrame(raf);

		return () => {
			lenis.destroy();
		};
	}, []);
};
