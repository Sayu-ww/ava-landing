import { useTranslation } from "react-i18next";
import { RootContactLink } from "./root.contact-link";
import { RootOrderForm } from "./root.order-form-of-modal-window";
import clsx from 'clsx'

type TProps = {
	setShowStatusModalWindow: (value: boolean) => void;
};

const links = [
	{ href: "", src: "/tg.svg" },
	{ href: "mailto:info@ava-security.services", src: "/gmail-logo.svg" },
	{ href: "tel: +79952366049", src: "/phone.svg" },
];

export function RootModalWindow(props: TProps) {
	const { setShowStatusModalWindow } = props;
	const { t } = useTranslation("home");
	const contacts = t("modalWindow.h2");
	return (
		<section
			className='fixed flex justify-center items-center size-full z-50 bg-black/90 font-raleway'
			onClick={() => setShowStatusModalWindow(false)}
		>
			<article
				className='p-6 w-238 h-174.5 bg-gray bg-(image:--image-modal-window-bg) bg-no-repeat bg-cover rounded-2xl overflow-hidden flex justify-between'
				onClick={e => {
					e.stopPropagation();
				}}
			>
				<div className='flex flex-col h-full justify-between'>
					<div className='flex flex-col gap-4.5'>
						<h2 className='font-medium text-3_5xl/10'>{contacts}</h2>
						<div className='flex gap-4 lg:gap-3.5'>
							{links.map(({ href, src }, index) => (
								<RootContactLink href={href} srcOfImg={src} key={index + src} disabled={index === 0}/>
							))}
						</div>
					</div>
					<img className='relative right-6 top-6' src='/Ellipse.webp' alt='' />
				</div>
				<RootOrderForm setShowStatusModalWindow={setShowStatusModalWindow} />
			</article>
		</section>
	);
}
