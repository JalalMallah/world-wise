import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { City, CityList, CountryList, Form, SpinnerFullPage } from '@components';

import { ROUTES } from './constants/routes';
import { ProtectedRoute } from './pages';

const Homepage = lazy(() => import('./pages/Homepage/Homepage'));
const Pricing = lazy(() => import('./pages/Pricing/Pricing'));
const Product = lazy(() => import('./pages/Product/Product'));
const Login = lazy(() => import('./pages/Login/Login'));
const AppLayout = lazy(() => import('./pages/AppLayout/AppLayout'));
const PageNotFound = lazy(() => import('./pages/PageNotFound/PageNotFound'));

function AppRouter() {
	return (
		<BrowserRouter>
			<Suspense fallback={<SpinnerFullPage />}>
				<Routes>
					<Route index element={<Homepage />} />
					<Route path={ROUTES.PRICING} element={<Pricing />} />
					<Route path={ROUTES.PRODUCT} element={<Product />} />
					<Route path={ROUTES.LOGIN} element={<Login />} />
					<Route
						path={ROUTES.APP}
						element={
							<ProtectedRoute>
								<AppLayout />
							</ProtectedRoute>
						}
					>
						<Route index element={<Navigate to={ROUTES.CITIES} replace />} />
						<Route path={ROUTES.CITIES} element={<CityList />} />
						<Route path='cities/:id' element={<City />} />
						<Route path={ROUTES.COUNTRIES} element={<CountryList />} />
						<Route path={ROUTES.FORM} element={<Form />} />
					</Route>
					<Route path={ROUTES.NOT_FOUND} element={<PageNotFound />} />
				</Routes>
			</Suspense>
		</BrowserRouter>
	);
}

export default AppRouter;
