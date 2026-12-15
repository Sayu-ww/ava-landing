import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, type LoaderFunctionArgs } from "react-router";
import { Fragment } from "react/jsx-runtime";
import { RootLayout } from "../(root)";

type TPolicyItem = {
	text: string;
	list?: string[];
};

type TRule = {
	title: string;
	items: TPolicyItem[];
};

export async function loader({ request }: LoaderFunctionArgs) {
	return null;
}

export default function Policy() {
	const [isShowModalWindow, setShowStatusModalWindow] = useState(false);
	const [isShowMobileModalMenu, setShowStatusMobileModalMenu] = useState(false);

	const { t } = useTranslation("policy");

	const title = t("title");
	const site = t("site");
	const effectiveDate = t("effectiveDate");
	const intro = t("intro");
	const rules: TRule[] = t("rules", {
		returnObjects: true,
	}) as TRule[];

	return (
		<RootLayout
			isShowMobileModalMenu={isShowMobileModalMenu}
			isShowModalWindow={isShowModalWindow}
			setShowStatusMobileModalMenu={setShowStatusMobileModalMenu}
			setShowStatusModalWindow={setShowStatusModalWindow}
		>
			<section className='py-10 px-4 lg:py-13 lg:px-20 flex flex-col gap-6 lg:gap-13'>
				<article className='flex flex-col gap-6'>
					<h1
						className='font-medium text-2xl lg:text-4.5xl/14 text-white'
						id='policy'
					>
						{title}
					</h1>
					<div className='text-soft-gray lg:text-2xl flex flex-col gap-2 lg:gap-3'>
						<p>
							{site}{" "}
							<Link
								to='https://ava-security.services'
								className='hover:underline'
							>
								https://ava-security.services
							</Link>
						</p>
						<p>{effectiveDate}</p>
						<p>{intro}</p>
					</div>
				</article>
				<article className='flex flex-col gap-4 lg:gap-6'>
					{Array.isArray(rules) &&
						rules.map(({ title, items }, index) => (
							<Fragment key={index + title}>
								<ul className='flex flex-col gap-4 text-soft-gray lg:text-2xl'>
									<h2 className='text-white font-medium lg:font-normal'>
										{index + 1}. {title}
									</h2>
									{items.map(({ text, list }, itemIndex) => (
										<ul className='flex flex-col gap-2' key={itemIndex + text}>
											<h3>
												{index !== rules.length - 1 &&
													`${index + 1}.${itemIndex + 1}`}{" "}
												{text.includes("Website:") ||
												text.includes("Сайт:") ||
												text.includes("Email:") ? (
													<span>
														{text}
														{text.includes("Email:") ? (
															<Link
																to='mailto:info@ava-security.services'
																className='hover:underline'
															>
																info@ava-security.services
															</Link>
														) : (
															<Link
																to='https://ava-security.services'
																className='hover:underline'
															>
																https://ava-security.services
															</Link>
														)}
													</span>
												) : (
													text
												)}
											</h3>
											{list?.map((text, listItemIndex) => (
												<li
													className="relative lg:left-4 pl-6 before:content-['•'] before:absolute before:left-0 before:text-xl before:text-soft-gray"
													key={listItemIndex + text}
												>
													{text}
												</li>
											))}
										</ul>
									))}
								</ul>
								{index !== rules.length - 1 && (
									<hr className='border-soft-gray w-full' />
								)}
							</Fragment>
						))}
				</article>
			</section>
		</RootLayout>
	);
}
