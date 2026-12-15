import clsx from "clsx";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { RootCustomButton } from "./root.custom-button";

type TProps = {
	setShowStatusModalWindow?: (value: boolean) => void;
};

type TFormObject = {
	fullname: string;
	contact: string;
	serverType: "local" | "cloud";
	countOfCameras: number;
	customLearning: boolean;
	comment?: string;
};

type TModalWindow = {
	h3: string;
	h2: string;
	fullName: string;
	placeholderFullName: string;
	placeholderUserContact: string;
	local: string;
	cloud: string;
	countOfCameras: string;
	AILearning: string;
	comment: string;
	placeholderComment: string;
	button: string;
};

const server_options = [
	{
		img: "/block-3-im-1.webp",
		type: "local" as const,
	},
	{
		img: "/block-3-im-2.webp",
		type: "cloud" as const,
	},
];

export function RootOrderForm({ setShowStatusModalWindow }: TProps) {
	const [form, setForm] = useState<TFormObject>({
		fullname: "",
		contact: "",
		serverType: "local",
		countOfCameras: 0,
		customLearning: false,
		comment: "",
	});

	const { t } = useTranslation("home");
	const modalWindow = t("modalWindow", { returnObjects: true }) as TModalWindow;

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setShowStatusModalWindow?.(false);
	};

	const updateField = (field: Partial<TFormObject>) => {
		setForm(prev => ({ ...prev, ...field }));
	};

	return (
		<form
			onSubmit={handleSubmit}
			id='orderForm'
			className='flex flex-col gap-6 py-10 px-4 lg:p-6 lg:bg-gray-950 rounded-2xl lg:min-w-120.25'
		>
			{/* Header */}
			<div className='flex justify-between items-center'>
				<h3 className='lg:text-xl/7.5 text-2xl/7 font-medium lg:font-normal'>
					{modalWindow.h3}
				</h3>
				<img
					className='size-3 hidden lg:block cursor-pointer'
					src='/cross.svg'
					alt='close'
					onClick={() => setShowStatusModalWindow?.(false)}
				/>
			</div>

			{/* Contact Info */}
			<div className='flex flex-col gap-2'>
				<span className='text-sm'>{modalWindow.fullName}</span>
				<input
					required
					className='bg-gray-850 py-3 px-4 rounded-xl text-sm/5 outline-solid outline-2 outline-transparent transition-all duration-300 hover:outline-pink-purple focus:outline-pink-purple'
					type='text'
					placeholder={modalWindow.placeholderFullName}
					onChange={e => updateField({ fullname: e.target.value })}
				/>
				<input
					required
					className='bg-gray-850 py-3 px-4 rounded-xl text-sm/5 outline-solid outline-2 outline-transparent transition-all duration-300 hover:outline-pink-purple focus:outline-pink-purple'
					type='text'
					placeholder={modalWindow.placeholderUserContact}
					onChange={e => updateField({ contact: e.target.value })}
				/>
			</div>

			{/* Server Type & Camera Count */}
			<div className='gap-2 lg:gap-3 flex flex-col'>
				<div className='flex gap-4 text-center text-sm/5 flex-wrap lg:flex-nowrap'>
					<div className='flex gap-4 lg:w-2/3'>
						{server_options.map(({ img, type }, i) => (
							<div
								key={type}
								onClick={() => updateField({ serverType: type })}
								className={clsx(
									"flex flex-row-reverse lg:flex-col p-2 lg:pt-2 lg:px-3 gap-0.5 lg:gap-2 shrink justify-center items-center rounded-lg bg-gray-850 w-1/2 cursor-pointer",
									form.serverType === type &&
										"bg-gradient-to-r from-pink-950 to-purple-850",
								)}
							>
								<span className='lg:text-sm font-medium text-start lg:text-center flex flex-col'>
									{type === "local" ? modalWindow.local : modalWindow.cloud}
								</span>
								<img className='size-9.25 lg:size-16' src={img} alt={img} />
							</div>
						))}
					</div>

					<div className='flex flex-col lg:py-2 lg:px-3 gap-1 lg:gap-4.75 w-full lg:w-1/3 items-center rounded-lg justify-between'>
						<span className='lg:text-sm w-full text-start lg:text-center'>
							{modalWindow.countOfCameras}
						</span>
						<input
							pattern='\d*'
							required
							className='bg-gray-850 py-3 px-4 rounded-lg lg:rounded-xl text-sm/5 w-full outline-solid outline-2 outline-transparent transition-all duration-300 hover:outline-pink-purple focus:outline-pink-purple'
							type='text'
							placeholder='10'
							onChange={e =>
								updateField({ countOfCameras: Number(e.target.value) })
							}
						/>
					</div>
				</div>

				{/* Custom Learning Toggle */}
				<div className='bg-gray-850 py-3 px-4 rounded-lg flex justify-between items-center'>
					<span className='text-sm/5 w-2/3'>{modalWindow.AILearning}</span>
					<div
						className={clsx(
							"relative w-9 h-5 rounded-4xl flex items-center cursor-pointer overflow-hidden bg-gray-550",
						)}
						onClick={() =>
							updateField({ customLearning: !form.customLearning })
						}
					>
						<div
							className={clsx(
								"absolute inset-0 origin-left bg-linear-to-r from-pink-950 to-purple-850 transition-transform duration-300",
								form.customLearning ? "scale-x-100" : "scale-x-0",
							)}
						/>
						<div
							className={clsx(
								"relative z-10 size-5 rounded-full bg-white border-2 transition-all duration-300 transform",
								form.customLearning
									? "border-purple-955 translate-x-4"
									: "border-gray-550 translate-x-0",
							)}
						/>
					</div>
				</div>
			</div>

			{/* Comment */}
			<div className='flex flex-col gap-2 size-full'>
				<span className='text-sm/5'>{modalWindow.comment}</span>
				<textarea
					className='resize-none size-full bg-gray-850 rounded-lg py-3 px-4 lg:text-base text-sm outline-solid outline-2 outline-transparent transition-all duration-300 hover:outline-pink-purple focus:outline-pink-purple'
					placeholder={modalWindow.placeholderComment}
					onChange={e => updateField({ comment: e.target.value })}
				/>
			</div>

			<RootCustomButton variant='primary' isFull type='submit'>
				{modalWindow.button}
			</RootCustomButton>
		</form>
	);
}
