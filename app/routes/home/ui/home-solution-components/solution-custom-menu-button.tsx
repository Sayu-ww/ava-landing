import clsx from "clsx";

type TProps = {
	src: string;
	onClick?: () => void;
	text?: string;
	isActive?: boolean;
};

export function CustomMenuButton(props: TProps) {
	const { src, onClick, text, isActive } = props;
	return (
		<div
			className='flex lg:gap-4 max-w-53 select-none group cursor-pointer duration-300 transition'
			onClick={onClick}
		>
			<div
				className={clsx(
					"duration-300 transition rounded-lg p-3.5 lg:p-5 bg-linear-to-r",
					!isActive &&
						"group-hover:from-pink-950 group-hover:to-purple-850 duration-300 transition",
					isActive
						? " from-pink-350 to-purple-550 duration-300 transition"
						: "shadow-f-icon shadow-gray-400/25 from:bg-transparent to-transparent",
				)}
			>
				<img className='size-4 lg:min-w-5 lg:min-h-5' src={src} alt={src} />
			</div>
			{text && (
				<span
					className={clsx(
						"line-clamp-2 font-normal tracking-normal leading-7.5 text-xl duration-300 transition-colors",
						isActive ? "text-white" : "text-soft-gray",
						"hidden lg:block w-max",
					)}
				>
					{text}
				</span>
			)}
		</div>
	);
}
