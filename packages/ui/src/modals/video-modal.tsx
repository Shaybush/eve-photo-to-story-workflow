'use client';

import Modal from './modal';

interface VideoModalProps {
	isOpen: boolean;
	onClose: () => void;
	title: string;
	videoUrl: string;
	size?: 'sm' | 'md' | 'lg' | 'xl';
	showCloseButton?: boolean;
	closeOnOverlayClick?: boolean;
}

export const VideoModal = ({
	isOpen,
	onClose,
	title,
	videoUrl,
	size = 'lg',
	showCloseButton = true,
	closeOnOverlayClick = true,
}: VideoModalProps) => {
	const getYouTubeVideoId = (url: string) => {
		const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
		const match = url.match(regExp);
		return match && match[2] && match[2].length === 11 ? match[2] : null;
	};

	const videoId = getYouTubeVideoId(videoUrl);
	const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}` : null;

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			title={title}
			size={size}
			showCloseButton={showCloseButton}
			closeOnOverlayClick={closeOnOverlayClick}
		>
			<div className="p-6">
				{embedUrl ? (
					<div className="aspect-video w-full">
						<iframe
							src={embedUrl}
							title={title}
							className="w-full h-full rounded-lg"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
							allowFullScreen
						/>
					</div>
				) : (
					<div className="aspect-video w-full max-w-lg mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
						<div className="text-center">
							<p className="text-gray-500 mb-4">Video not available</p>
							<a
								href={videoUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center px-4 py-2 bg-danger text-white rounded-lg hover:bg-danger-dark transition-colors"
							>
								<svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
									<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
								</svg>
								Watch on YouTube
							</a>
						</div>
					</div>
				)}
			</div>

			<div className="px-6 py-4">
				<button
					onClick={onClose}
					className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-lg font-medium transition-colors"
				>
					Back
				</button>
			</div>
		</Modal>
	);
};
