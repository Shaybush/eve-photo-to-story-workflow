import { useState, useRef, useEffect } from 'react';
import { Tooltip } from './tooltip';

interface LinesEllipsisProps {
	text: string;
	maxWidth?: string;
	maxLength?: number;
	className?: string;
}

export function LinesEllipsis({ text, maxWidth, maxLength, className = '' }: LinesEllipsisProps) {
	const [isTruncated, setIsTruncated] = useState(false);
	const textRef = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		const element = textRef.current;
		if (element) {
			setIsTruncated(element.scrollWidth > element.clientWidth);
		}
	}, [text, maxWidth]);

	const truncatedText = maxLength && text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
	const shouldShowTooltip = isTruncated || (maxLength && text.length > maxLength);

	const content = (
		<span ref={textRef} className={`inline-block truncate ${className}`} style={maxWidth ? { maxWidth } : undefined}>
			{truncatedText}
		</span>
	);

	if (shouldShowTooltip) {
		return <Tooltip content={text}>{content}</Tooltip>;
	}

	return content;
}
