import { useTranslation } from "react-i18next";
import { NavLink } from "react-router";
import { Fragment } from "react/jsx-runtime";
import { RootCustomButton } from "../../(root)";

type TPromoBannerTranslation = {
	title: string[];
	list: string[];
	button: string;
};

export function HomePromoBanner() {
	const { t } = useTranslation("home");

	const promoBannerTranslation = t("promoBanner-block", {
		returnObjects: true,
	}) as TPromoBannerTranslation;

	const title = promoBannerTranslation?.title || [];
	const list = promoBannerTranslation?.list || [];
	const button = promoBannerTranslation?.button || "Button";

	return (
		<section className='flex justify-between mx-4 lg:mx-15 bg-gray-1050 pt-60.75 px-3 pb-3 lg:px-12 lg:py-12.5 bg-(image:--image-mobile-block-1-bg) overflow-hidden lg:bg-(image:--image-first-block-bg) bg-no-repeat bg-cover rounded-lg lg:rounded-3xl items-center'>
			<div className='flex flex-col gap-6 w-full lg:gap-10.5 lg:items-start lg:w-2/3 z-30'>
				<h1 className='lg:w-200 flex flex-col font-raleway font-semibold text-2xl leading-8 lg:text-7xl lg:leading-17.5 tracking-normal uppercase lg:mb-5'>
					{title.map((text, index) => (
						<Fragment key={index + text}>
							{index !== 0 ? (
								<span className='bg-(image:--image-pink-purple-gradient) bg-clip-text text-transparent'>
									{text}
								</span>	
							) : (
								text
							)}
						</Fragment>
					))}
				</h1>
				<ul className='flex flex-col gap-3 lg:gap-2'>
					{list.map(label => (
						<li
							key={label}
							className="items-center font-normal ml-3 lg:ml-5 pl-2 text-soft-gray text-base lg:text-2xl leading-6 lg:leading-8 relative before:content-[''] before:absolute before:-left-2 lg:before:-left-4 before:top-1/3 before:h-2 before:w-2 lg:before:w-3 lg:before:h-3 before:rounded-full before:bg-gradient-to-r before:from-pink-950 before:to-purple-850"
						>
							{label}
						</li>
					))}
				</ul>
				<NavLink to='/#solution' className='w-full'>
					<RootCustomButton variant='primary'>{button}</RootCustomButton>
				</NavLink>
			</div>
			<div className='size-max bg-(image:) hidden lg:block'>
				<img
					className='bg-purple-555 rounded-full size-full shadow-circle shadow-purple-555'
					src='/Ellipse.webp'
					alt='Ellipse.webp'
				/>
			</div>
		</section>
	);
}
