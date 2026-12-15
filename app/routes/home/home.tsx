import { useState } from "react";
import { useTranslation } from "react-i18next";
import { RootLayout, RootOrderForm } from "../(root)";
import {
	HomeAboutProject,
	HomeFAQBlock,
	HomePriceList,
	HomePromoBanner,
	HomeSolutionBlock,
} from "./ui";

export default function Home() {
	const [isShowModalWindow, setShowStatusModalWindow] = useState(false);
	const [isShowMobileModalMenu, setShowStatusMobileModalMenu] = useState(false);

	return (
		<RootLayout
			isShowMobileModalMenu={isShowMobileModalMenu}
			isShowModalWindow={isShowModalWindow}
			setShowStatusMobileModalMenu={setShowStatusMobileModalMenu}
			setShowStatusModalWindow={setShowStatusModalWindow}
		>
			<HomePromoBanner />
			<HomeAboutProject />
			<HomeSolutionBlock />
			<HomePriceList setShowStatusModalWindow={setShowStatusModalWindow} />
			<HomeFAQBlock />
			<div className='lg:hidden'>
				<RootOrderForm />
			</div>
		</RootLayout>
	);
}
