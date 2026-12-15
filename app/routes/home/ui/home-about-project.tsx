import { useTranslation } from "react-i18next";

const blocksArray = [
	"/block-2-im-1.webp",
	"/block-2-im-2.webp",
	"/block-2-im-3.webp",
];

type TAboutProjectTranslation = {
	h2: string;
	title: string[];
	text: string[];
};

const [first, ...others] = blocksArray;

export function HomeAboutProject() {
	const { t } = useTranslation("home");
	const aboutProjectTranslation: TAboutProjectTranslation = t(
		"aboutProject-block",
		{ returnObjects: true },
	) as TAboutProjectTranslation;
	const h2 = aboutProjectTranslation.h2 || "title";
	const title = aboutProjectTranslation.title || [];
	const text = aboutProjectTranslation.text || [];
	return (
		<section
			id='about'
			className='flex flex-col lg:h-max w-full py-10 px-4 lg:py-13 lg:px-20'
		>
			<h2
				className='font-medium text-2xl lg:text-4.5xl leading-7 lg:leading-13.5 mb-6 lg:mb-10'
				id='aboutProject'
			>
				{h2}
			</h2>
			<article className='flex flex-col lg:flex-row gap-6'>
				<div className='lg:w-max bg-(image:--image-block-2-im-1-bg) bg-gray bg-cover bg-bottom bg-no-repeat rounded-2xl p-4 lg:pt-8 lg:pb-4 lg:px-10 flex flex-col items-center gap-5'>
					<div className='flex flex-col gap-2.5 lg:gap-8'>
						<h3 className='font-medium text-xl lg:text-3xl'>{title[0]}</h3>
						<p className='text-soft-gray font-raleway font-normal text-base lg:text-2xl leading-6 lg:leading-8 tracking-normal lg:text-justify'>
							{text[0]}
						</p>
					</div>
					<img className='size-45 lg:size-158' src={first} alt={first} />
				</div>

				<div className='flex flex-col gap-6'>
					{others.map((item, index) => (
						<div
							key={item}
							className='bg-(image:--image-block-2-im-2and3) flex bg-gray bg-cover bg-bottom bg-no-repeat grow-1 p-4 lg:pt-8 lg:pb-4 lg:px-8 rounded-2xl flex-col gap-2.5 lg:gap-4'
						>
							<div className='flex flex-col gap-2.5 lg:gap-8'>
								<h3 className='font-medium text-xl lg:text-3xl'>
									{title[index + 1]}
								</h3>
								<p className='text-soft-gray font-raleway font-normal text-base lg:text-xl leading-6 lg:leading-8 tracking-normal lg:text-justify'>
									{text[index + 1]}
								</p>
							</div>
							<img className='size-55 self-center' src={item} alt={item} />
						</div>
					))}
				</div>
			</article>
		</section>
	);
}
