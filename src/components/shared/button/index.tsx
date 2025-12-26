import React, { type FC } from 'react';
import classNames from 'classnames';

interface IButton {
	htmlType?: 'button' | 'submit' | 'reset';
	type?: 'primary' | 'secondary' | 'tertiary' | 'link';
	size?: 'small' | 'medium' | 'large';
	icon?: string;
	children: string | React.ReactNode;
	className?: string;
}

const Button: FC<IButton> = (props) => {
	const { htmlType, children, type = 'primary', size = 'medium', icon, className } = props;

	const classes = classNames('btn', className, ['rounded', 'rounded-lg', 'cursor-pointer', 'uppercase'], {
		'bg-btn-green hover:bg-white text-white text-[12px] md:text-[16px] rounded-sm md:rounded-md button-shadow font-open-sans font-medium hover:text-btn-green border-1 border-btn-green': type === 'primary',
		'bg-btn-blue hover:bg-white text-white text-[12px] md:text-[16px] rounded-sm md:rounded-md button-shadow font-open-sans font-medium hover:text-btn-blue md:border-1 md:border-btn-blue': type === 'secondary',
		'bg-white hover:bg-btn-blue text-btn-blue text-[12px] md:text-[16px] rounded-sm md:rounded-md button-shadow font-open-sans font-medium hover:text-white border-1 border-btn-blue': type === 'tertiary',
		'bg-white flex items-center font-primary': type === 'link',

		'py-[8px] md:py-[12px]': size === 'medium',
		'px-[16px] md:px-[42px]': size === 'medium',

		'p-[5px]': size === 'small',
		'px-[12px]': size === 'small',
		'text-xs': size === 'small',

		'md:py-[22px]': size === 'large',
		'md:px-[60px]': size === 'large',
	});

	return (
		<button type={htmlType} className={classes}>
			{children} {icon && <i className={`ms-2 fa-regular fa-${icon}`} />}
		</button>
	);
};

export default Button;
