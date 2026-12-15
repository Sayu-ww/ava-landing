import clsx from "clsx";
import { Link } from "react-router";
type TProps = {
	href: string;
	srcOfImg: string;
	className?: string;
	disabled?: boolean;
};
export function RootContactLink(props: TProps) {
	const { href, srcOfImg, className, disabled } = props;

	return (
		<Link
			to={href}
			onClick={event => {
				if (disabled) {
					event.preventDefault();
				}
			}}
			className={clsx(
				"rounded-lg p-3 lg:p-4 shadow-f-icon shadow-gray-400/25 transition duration-300 bg-linear-to-r from-transparent to-transparent [&_img]:pointer-events-none",
				disabled
					? "cursor-default pointer-events-none"
					: "cursor-pointer hover:pink-purple-gradient-right",
				className,
			)}
		>
			<img className='size-5' src={srcOfImg} />
		</Link>
	);
}
