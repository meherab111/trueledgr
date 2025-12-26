import React, { type FC } from 'react';
import classNames from 'classnames';

interface ISocial {
	htmlType?: 'a';
	type?: 'linkedin' | 'facebook' | 'whatsapp' | 'instagram' | 'youtube' | 'twitter';
	link:string;
	children: string | React.ReactNode;
	className?: string;
}

const Social: FC<ISocial> = (props:ISocial) => {
	const { htmlType, link, children, className } = props;

	const classes = classNames(
		className,
		['text-white', 'text-[23px]'],
		// {
		// 	'bg-blue-600 hover:text-blue-600': type === 'facebook' || type === 'linkedin',
		// 	'bg-black hover:text-black': type === 'twitter',
		// 	'bg-pink-600 hover:text-pink-500': type === 'instagram',
		// 	'bg-red-600 hover:text-red-500': type === 'gmail',
		// }
	)
	return (
		<a href={link} target='_blank' rel='noopener noreferrer' type={htmlType} className={classes}>
			{children}
		</a>
	);
}

export default Social;
