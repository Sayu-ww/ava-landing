import clsx from "clsx";

type TProps = React.PropsWithChildren<{
	isFull?: boolean;
	onClick?: React.MouseEventHandler<HTMLButtonElement>;
	type?: React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
	className?: string;
	variant: keyof typeof ColorVariant;
}>;

const ColorVariant = {
	primary:
		"from-pink-370 bg-length-1.5 bg-gradient-to-r via-pink-950 to-purple-850 hover:animate-gradient-flow-left animate-gradient-flow-right",
	secondary: "bg-semi-dark-gray  hover:bg-white/30",
	none: "",
};

export function RootCustomButton(props: TProps) {
	const { children, isFull, variant, onClick, type, className } = props;
	return (
		<button
			type={type}
			onClick={onClick}
			className={clsx(
				"cursor-pointer font-normal w-full py-3 px-6 rounded-4xl transition-colors duration-300",
				isFull ? "lg:w-full" : "lg:w-max",
				variant !== "none" && ColorVariant[variant],
				className,
			)}
		>
			{children}
		</button>
	);
}
