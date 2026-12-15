import { useState } from "react";
import { useTranslation } from "react-i18next";
import ReactPlayer from "react-player";
import { Fragment } from "react/jsx-runtime";
import { CustomMenuButton } from "./solution-custom-menu-button";

type TVideoCategory = "people" | "animal" | "outside" | "car";

const ruNavLinks = {
	people:
		"https://player.vimeo.com/video/1141490511?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479",
	animal:
		"https://player.vimeo.com/video/1141490511?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479",
	outside:
		"https://player.vimeo.com/video/1141490511?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479",
	car: "https://player.vimeo.com/video/1141490511?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479",
};

const enNavLinks = {
	people:
		"https://player.vimeo.com/video/1141493967?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479",
	animal:
		"https://player.vimeo.com/video/1141493967?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479",
	outside:
		"https://player.vimeo.com/video/1141493967?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479",
	car: "https://player.vimeo.com/video/1141493967?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479",
};

type TNavButton = {
	srcOfImg: string;
	isActive: boolean;
	categoryOfSituation: TVideoCategory;
};

type TSolutionBlockTranslation = {
	h2: string;
	NavLinks: string[];
};

const navigationBarItems: TNavButton[] = [
	{
		srcOfImg: "/tracking-people.svg",
		isActive: true,
		categoryOfSituation: "people",
	},
	{
		srcOfImg: "/tracking-animals.svg",
		isActive: false,
		categoryOfSituation: "animal",
	},
	{
		srcOfImg: "/tracking-car-zone.svg",
		isActive: false,
		categoryOfSituation: "outside",
	},
	{
		srcOfImg: "/tracking-car-crash.svg",
		isActive: false,
		categoryOfSituation: "car",
	},
];

export function HomeSolutionBlock() {
	const [isPlayed, setIsPlayed] = useState(false);
	const [hasStarted, setHasStarted] = useState(false);
	const [navItems, setNavItems] = useState<TNavButton[]>(navigationBarItems);
	const [currentVideoCategory, setCurrentVideoCategory] =
		useState<TVideoCategory>("people");

	const { i18n, t } = useTranslation("home");
	const solutionBlockTranslation = t("solution-block", {
		returnObjects: true,
	}) as TSolutionBlockTranslation;

	const navLinksLabels = solutionBlockTranslation.NavLinks || [];
	const h2 = solutionBlockTranslation.h2;

	const handleNavClick = (index: number) => {
		const newNavItems = navItems.map((item, i) => ({
			...item,
			isActive: i === index,
		}));
		setNavItems(newNavItems);
		setCurrentVideoCategory(newNavItems[index].categoryOfSituation);
		setIsPlayed(false);
		setHasStarted(false);
	};

	const handleVideoClick = () => {
		if (!hasStarted) setHasStarted(true);
		setIsPlayed(prev => !prev);
	};

	return (
		<section
			id='solution'
			className='flex flex-col lg:h-max w-full gap-6 py-10 px-4 lg:py-13 lg:px-20 lg:bg-(image:--image-solution-block-bg) bg-no-repeat bg-cover'
		>
			<h2 className='font-medium text-2xl lg:text-4.5xl leading-7 lg:leading-13.5 mb-6 lg:mb-10'>
				{h2}
			</h2>

			<article className='flex flex-col gap-6 lg:gap-8 lg:px-15'>
				<div className='flex justify-around lg:justify-between lg:max-h-15'>
					{navItems.map(({ srcOfImg, isActive }, index) => (
						<Fragment key={index}>
							<CustomMenuButton
								onClick={() => handleNavClick(index)}
								src={srcOfImg}
								isActive={isActive}
								text={navLinksLabels[index]}
							/>
							{index < navItems.length - 1 && (
								<div className='self-stretch border-l border-soft-gray hidden lg:block'></div>
							)}
						</Fragment>
					))}
				</div>

				<div
					className='relative flex w-full justify-center aspect-video bg-soft-black rounded-xl overflow-hidden'
					onClick={handleVideoClick}
				>
					<ReactPlayer
						src={
							i18n.language === "ru"
								? ruNavLinks[currentVideoCategory]
								: enNavLinks[currentVideoCategory]
						}
						playing={isPlayed}
						autoPlay
						loop
						controls={false}
						width='100%'
						height='100%'
						light='/thumbnail.webp'
						playIcon={
							<div className='absolute m-auto w-2/14 h-2/12 flex justify-center items-center rounded-lg md:rounded-2.5xl bg-black/50 hover:scale-110 transition-all duration-300'>
								<img
									src='/play-button.svg'
									className='size-5 select-none lg:size-1/2 self-center'
									alt='Play'
								/>
							</div>
						}
					/>
					{hasStarted && !isPlayed && (
						<div className='absolute m-auto self-center cursor-pointer w-2/14 h-2/12 flex justify-center items-center rounded-lg md:rounded-2.5xl bg-black/50 hover:scale-110 transition-transform duration-300'>
							<img
								src='/play-button.svg'
								className='size-5 select-none lg:size-1/2 self-center'
								alt='Play'
							/>
						</div>
					)}
				</div>
			</article>
		</section>
	);
}
