import { useTranslation } from "react-i18next";
import { Link, NavLink } from "react-router";
import { RootContactLink } from "./root.contact-link";
import { RootCustomButton } from "./root.custom-button";
import { RootMobileModalMenu } from "./root.mobile-modal-menu";
import { RootModalWindow } from "./root.modal-window";

const navLinks = ["/#about", "/#solution", "/#price"];
const contactLinks = [
	{ href: "", src: "/tg.svg" },
	{ href: "mailto:info@ava-security.services", src: "/gmail-logo.svg" },
	{ href: "tel: +79952366049", src: "/phone.svg" },
];

type TProps = React.PropsWithChildren<{
	isShowModalWindow: boolean;
	isShowMobileModalMenu: boolean;
	setShowStatusModalWindow: (value: boolean) => void;
	setShowStatusMobileModalMenu: (value: boolean) => void;
}>;

type TLayoutTranslation = {
	navLinks: string[];
	orderButton: string;
	contacts: string;
	policy: string;
	entitlement: string;
};

export function RootLayout(props: TProps) {
	const { t, i18n } = useTranslation("home");
	const layoutTranslation = t("layout", {
		returnObjects: true,
	}) as TLayoutTranslation;

	const translation = layoutTranslation;

	const {
		children,
		isShowMobileModalMenu,
		isShowModalWindow,
		setShowStatusMobileModalMenu,
		setShowStatusModalWindow,
	} = props;

	const handleChangeLanguage = () => {
		const lng = i18n.language === "ru" ? "en" : "ru";
		window.localStorage.setItem("i18nextLng", lng);
		i18n.changeLanguage(lng);
	};

	return (
		<>
			{isShowModalWindow && (
				<RootModalWindow setShowStatusModalWindow={setShowStatusModalWindow} />
			)}
			{isShowMobileModalMenu && (
				<RootMobileModalMenu
					isShowMobileModalMenu={isShowMobileModalMenu}
					setShowStatusMobileModalMenu={setShowStatusMobileModalMenu}
				/>
			)}
			<div className='font-raleway scroll-smooth'>
				<header className='pt-10 px-4 lg:pt-6 lg:px-15 flex justify-between'>
					<div className='flex gap-25 items-center'>
						<a href='/'>
							<img
								className='h-6.5 lg:h-10.5'
								src='/ava-logo-and-text.svg'
								alt=''
							/>
						</a>
						<div className='gap-9.5 items-center hidden lg:flex'>
							{navLinks.map((navLink, index) => (
								<NavLink
									key={navLink}
									className='tracking-normal font-normal hover:text-white transition-colors duration-200 text-soft-gray text-lg leading-8 whitespace-nowrap'
									to={navLink}
								>
									{translation.navLinks[index]}
								</NavLink>
							))}
						</div>
					</div>
					<div className='hidden gap-4 lg:flex'>
						<RootCustomButton
							variant='secondary'
							onClick={handleChangeLanguage}
							className='rounded-4xl px-6 py-3'
						>
							{i18n.resolvedLanguage === "ru" ? "RU" : "EN"}
						</RootCustomButton>
						<RootCustomButton
							variant='secondary'
							className='flex items-center gap-2.5 rounded-4xl px-6 py-3'
							onClick={() => setShowStatusModalWindow(true)}
						>
							{translation.orderButton}{" "}
							<img className='w-4' src='/arrow.svg' alt='' />
						</RootCustomButton>
					</div>
					<img
						className='lg:hidden'
						src='/header-menu.svg'
						alt='menu.svg'
						onClick={() => setShowStatusMobileModalMenu(true)}
					/>
				</header>
				<main className='flex flex-col gap-6 py-6 font-raleway'>
					{children}
				</main>
				<footer className='bg-(image:--image-footer-mobile-bg) lg:bg-(image:--image-footer-bg) bg-cover bg-no-repeat bg-center flex flex-col gap-15 lg:gap-10 py-13 px-20'>
					<div className='flex flex-col lg:flex-row gap-6 lg:gap-0 items-center justify-items-center lg:justify-between '>
						<section className='flex items-center lg:hidden'>
							<img
								className='h-12.5 lg:hidden'
								src='/ava-logo-and-text.svg'
								alt=''
							/>
						</section>
						<section className='w-77 flex flex-col gap-4 items-center lg:items-start'>
							<span className='tracking-normal font-raleway font-normal text-base lg:text-lg leading-8 whitespace-nowrap items-center'>
								{translation.contacts}
							</span>
							<div className='flex gap-4 lg:gap-3.5'>
								{contactLinks.map(({ href, src }, index) => (
									<RootContactLink
										href={href}
										srcOfImg={src}
										key={index + src}
										disabled={index === 0}
									/>
								))}
							</div>
						</section>
						<section className='flex items-center'>
							<img
								className='h-12.5 hidden lg:block'
								src='/ava-logo-and-text.svg'
								alt=''
							/>
						</section>
						<section className='w-77 flex justify-center lg:justify-end'>
							<div className=' text-base lg:text-xl w-max flex items-center lg:items-start flex-col text-soft-gray gap-4 '>
								<Link to='/policy' className='border-b w-max hover:text-white transition-colors duration-300'>
									{translation.policy}
								</Link>
								<span>Produced by UBC.ONE.</span>
							</div>
						</section>
					</div>
					<span className='font-normal text-sm lg:text-xl leading-8 text-soft-gray self-center'>
						{translation.entitlement}
					</span>
				</footer>
			</div>
		</>
	);
}
