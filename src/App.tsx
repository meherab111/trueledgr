import { RouterProvider } from 'react-router';
import router from './configs/routes.tsx';
import { LoaderProvider } from './providers/loader.tsx';

function App() {
	return(
	<LoaderProvider>
		<RouterProvider router={router} />
	</LoaderProvider>
	)
}

export default App;

