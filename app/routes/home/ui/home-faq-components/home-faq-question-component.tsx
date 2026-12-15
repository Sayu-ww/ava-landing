import clsx from "clsx";
import { Fragment } from "react";

type FAQItem = {
	question: string;
	answer: {
		text: string;
		list?: string[];
	}[];
};

type TProps = {
	question: FAQItem;
	isOpen: boolean;
	onToggle: () => void;
};

export function Question({ question, isOpen, onToggle }: TProps) {
	return (
		<div className='overflow-hidden'>
			<div
				className='flex relative justify-between items-center cursor-pointer gap-8'
				onClick={onToggle}
			>
				<h4 className='text-lg lg:text-2xl leading-5 lg:leading-8 font-normal my-3 select-none max-w-4/5'>
					{question.question}
				</h4>

				<button type='button' className='absolute right-0 cursor-pointer'>
					<svg viewBox='0 0 32 33' className='w-8 h-8'>
						<path
							d='M16 7V26'
							stroke='white'
							strokeWidth='2.6'
							strokeLinecap='round'
							className={clsx(
								"origin-center transition-transform duration-300",
								isOpen && "rotate-90",
							)}
						/>
						<path
							d='M7 16.5H25'
							stroke='white'
							strokeWidth='2.6'
							strokeLinecap='round'
						/>
					</svg>
				</button>
			</div>

			<div className={clsx("faq-answer", isOpen && "faq-answer-open")}>
				<div className='faq-answer-content flex flex-col gap-2'>
					{question.answer.map(({ text, list }, index) => (
						<Fragment key={index}>
							<p className='text-base font-normal lg:text-2xl text-soft-gray leading-6 lg:leading-8'>
								{text}
							</p>

							{list && (
								<ul className='flex flex-col gap-1'>
									{list.map((item, i) => (
										<li
											key={i}
											className='text-base font-normal lg:text-2xl text-soft-gray leading-6 lg:leading-8'
										>
											– {item}
										</li>
									))}
								</ul>
							)}
						</Fragment>
					))}
				</div>
			</div>
		</div>
	);
}
