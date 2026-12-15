import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router";
import { Fragment } from "react/jsx-runtime";
import { RootContactLink } from "./root.contact-link";

type TProps = {
	setShowStatusMobileModalMenu: (value: boolean) => void;
	isShowMobileModalMenu: boolean;
};

type TMobileModalMenu = {
	links: string[];
	contactsTitle: string;
	orderButton: string;
};

const contactLinks = [
	{ href: "", src: "/tg.svg" },
	{ href: "mailto:info@ava-security.services", src: "/gmail-logo.svg" },
	{ href: "tel: +79952366049", src: "/phone.svg" },
];

const navLinks = [
	{ href: "/#about", label: "О проекте" },
	{ href: "/#solution", label: "Решения" },
	{ href: "/#price", label: "Тарифы" },
];

export function RootMobileModalMenu(props: TProps) {
	const { setShowStatusMobileModalMenu, isShowMobileModalMenu } = props;

	const { t, i18n } = useTranslation("home");

	const mobileMenu = t("mobileModalMenu", {
		returnObjects: true,
	}) as TMobileModalMenu;
	console.log("Modal language:", i18n.language);

	return (
		<section
			className={clsx(
				"fixed z-50 size-full bg-dark-gray py-10 px-4 flex flex-col gap-6 font-raleway transition-all duration-300 transform lg:hidden",
				isShowMobileModalMenu && "animate-appear-to-left",
			)}
		>
			<div className='flex w-full justify-between items-center'>
				<img
					className='size-3'
					src='/cross.svg'
					alt='cross'
					onClick={() => setShowStatusMobileModalMenu(false)}
				/>
				<button
					onClick={() =>
						i18n.changeLanguage(i18n.language === "ru" ? "en" : "ru")
					}
					className='rounded-4xl bg-semi-dark-gray px-6 py-3 cursor-pointer uppercase'
				>
					{i18n.language === "ru" ? "RU" : "EN"}
				</button>
			</div>
			<div className='size-full flex flex-col justify-between'>
				<div className='flex flex-col gap-3'>
					{navLinks.map(({ href, label }, index) => (
						<Fragment key={index + label + href}>
							<NavLink
								className='w-full text-soft-gray'
								to={href}
								onClick={() => setShowStatusMobileModalMenu(false)}
							>
								{mobileMenu.links[index]}
							</NavLink>
							{index !== navLinks.length - 1 && (
								<hr className='border-soft-gray' />
							)}
						</Fragment>
					))}
				</div>
				<div className='flex flex-col items-center gap-2'>
					<span className='text-base/6 text-center'>
						{mobileMenu.contactsTitle}
					</span>
					<div className='flex gap-4'>
						{contactLinks.map(({ href, src }, index) => (
							<RootContactLink
								href={href}
								srcOfImg={src}
								key={index + src}
								className={clsx(index === 0 && "pointer-events-none cursor-default")}
							/>
						))}
					</div>
				</div>
			</div>
			<NavLink
				to='/#orderForm'
				className='flex items-center gap-2.5 rounded-4xl bg-semi-dark-gray px-6 py-3 cursor-pointer justify-center'
				onClick={() => setShowStatusMobileModalMenu(false)}
			>
				{mobileMenu.orderButton}
				<img className='w-4 h-3' src='/arrow.svg' alt='' />
			</NavLink>
		</section>
	);
}
