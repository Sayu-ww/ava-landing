import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router";
import { RootCustomButton } from "~/routes/(root)";

function formatRubles(amount: number) {
	return new Intl.NumberFormat("ru-RU", {
		style: "currency",
		currency: "RUB",
		maximumFractionDigits: 0,
	}).format(amount);
}

const solutionBlocksContent = [
	{
		additionalClass: "col-1 row-1",
		srcOfImage: "/block-3-im-1.webp",
	},
	{
		additionalClass: "col-1 row-3 lg:col-2 lg:row-1",
		srcOfImage: "/block-3-im-2.webp",
	},
];

const priceBlocksContent = ["col-1 lg:row-2", "lg:col-2 lg:row-2"];

type TProps = {
	setShowStatusModalWindow: (value: boolean) => void;
};

type TPriceSolution = {
	title: string;
	description: string;
	list: string[];
	heading: {
		text: string;
		price: string;
		period: string;
	};
	text: string;
	button: string;
};

type TPriceBlockTranslation = {
	h2: string;
	local: TPriceSolution;
	cloud: TPriceSolution;
	promoBanner: {
		h2: string;
		text: string;
		button: string;
	};
};

export function HomePriceList(props: TProps) {
	const { setShowStatusModalWindow } = props;
	const { t } = useTranslation("home");
	const priceBlockTranslation = t("price-block", {
		returnObjects: true,
	}) as TPriceBlockTranslation;

	const { cloud, h2, local, promoBanner } = priceBlockTranslation;

	return (
		<section
			id='price'
			className='flex flex-col py-10 px-4 lg:py-13 lg:px-20 gap-6 lg:gap-10'
		>
			<h2 className='leading-7 text-2xl lg:leading-13.5 font-medium lg:text-4.5xl'>
				{h2}
			</h2>
			<article className='h-max grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-x-6 lg:gap-y-8 grid-rows-auto'>
				{solutionBlocksContent.map((block, index) => {
					return (
						<div
							key={block.srcOfImage}
							className={clsx(
								block.additionalClass,
								"flex flex-col px-4 pt-4 pb-6 lg:p-8 gap-3.5 lg:gap-6 rounded-lg lg:rounded-2.5xl first:bg-(image:--image-block-3-im-1and2-bg) bg-(image:--image-block-3-im-2and2-bg) bg-cover bg-center bg-no-repeat bg-gray justify-start",
							)}
						>
							<h3 className='text-xl lg:text-3xl font-medium'>
								{index === 0 ? local.title : cloud.title}
							</h3>
							<img
								className='self-center size-45 lg:size-88.5'
								src={block.srcOfImage}
								alt='solution image'
							/>
							<p className='text-base lg:text-2xl leading-6 tracking-normal lg:leading-8 font-normal lg:text-justify '>
								{index === 0 ? local.description : cloud.description}
							</p>
							<ul className='flex flex-col lg:gap-2 gap-3 text-sm lg:text-xl leading-5 lg:leading-7.5 font-normal mt-auto'>
								{(index === 0 ? local.list : cloud.list).map(label => (
									<li
										key={label}
										className="ml-4 lg:ml-5 relative before:content-[''] before:absolute before:-left-4 lg:before:-left-6 before:top-1/3 lg:before:top-1/4 before:h-2 before:w-2 lg:before:w-3 lg:before:h-3 before:rounded-full before:bg-gradient-to-r lg:before:from-soft-purple lg:before:to-soft-pink before:from-pink-950 before:to-purple-850"
									>
										{label}
									</li>
								))}
							</ul>
						</div>
					);
				})}
				{priceBlocksContent.map((block, index) => (
					<div
						key={block}
						className={clsx(
							block,
							"mb-3 lg:mb-0 lg:min-h-82.5 flex flex-col bg-gray rounded-lg lg:rounded-2.5xl p-4 lg:p-8 h-full gap-3 lg:gap-6 justify-between",
						)}
					>
						<h3 className='flex flex-wrap lg:justify-between font-medium text-xl lg:text-3xl leading-6 lg:leading-10'>
							<span className='lg:w-max w-full'>{local.heading.text}</span>
							<span>
								{index === 0 ? local.heading.price : cloud.heading.price}
								{index === 0 ? local.heading.period : cloud.heading.period}
							</span>
						</h3>
						<hr className='border-light-gray' />
						<div className='flex lg:min-h-24 lg:p-4 gap-3 lg:gap-6 items-center'>
							<img
								className='size-5 lg:size-6'
								src='/gift.svg'
								alt='gift.svg'
							/>
							<p className='text-base lg:text-xl leading-6 lg:leading-8 font-normal'>
								{index === 0 ? local.text : cloud.text}
							</p>
						</div>
						<NavLink className='lg:hidden' to='/#orderForm'>
							<RootCustomButton variant='primary'>{promoBanner.button}</RootCustomButton>
						</NavLink>
						<RootCustomButton
							variant='primary'
							className='lg:block hidden'
							onClick={() => setShowStatusModalWindow(true)}
							isFull
						>
							{promoBanner.button}
						</RootCustomButton>
					</div>
				))}
				<div className='h-max flex flex-col lg:flex-row col-1 lg:col-start-1 lg:col-end-3 row-5 bg-(image:--image-mobile-adapt-the-system-bg) lg:bg-(image:--image-clock-3-im-5-bg) bg-cover bg-no-repeat rounded-lg lg:rounded-2.5xl p-4 lg:p-8 lg:justify-between'>
					<img
						className='lg:hidden mb-4 w-39.25 h-46.25 self-center'
						src='/ai-hand.webp'
						alt='ai-hand.webp'
					/>
					<div className='lg:w-207.5 flex flex-col gap-4 lg:gap-7 items-center lg:items-start'>
						<h3 className='text-xl lg:text-3.5xl font-medium leading-6 lg:leading-10'>
							{promoBanner.h2}
						</h3>
						<div>
							<p className='lg:hidden block text-sm lg:text-xl leading-6 lg:leading-8 font-normal'>
								{promoBanner.text}
							</p>
							<p className='hidden lg:block lg:text-xl leading-6 lg:leading-8 font-normal'>
								{promoBanner.text}
							</p>
						</div>
						<NavLink className='lg:hidden w-full' to='/#orderForm'>
							<RootCustomButton variant='primary'>{promoBanner.button}</RootCustomButton>
						</NavLink>
						<RootCustomButton
						variant='primary'
							className='lg:block hidden'
							onClick={() => setShowStatusModalWindow(true)}
						>
							{promoBanner.button}
						</RootCustomButton>
					</div>
					<img
						className='hidden lg:block w-68.5 h-72 lg:mr-[10%]'
						src='/ai-hand.webp'
						alt='ai-hand.webp'
					/>
				</div>
			</article>
		</section>
	);
}
