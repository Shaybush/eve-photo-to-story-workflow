import { Play } from 'lucide-react';

interface VideoPlayerProps {
	protocol: {
		name: string;
		category: string;
		equipment?: string | null;
		key_points?: string[];
		protocol_adapted_from?: string | null;
		test_protocol?: string[];
		video_url?: string | null;
	};
}

export const VideoPlayer = ({ protocol }: VideoPlayerProps) => {
	const getYouTubeVideoId = (url: string) => {
		if (!url) return null;
		const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
		const match = url.match(regExp);
		return match && match[2] && match[2].length === 11 ? match[2] : null;
	};

	const videoId = protocol.video_url ? getYouTubeVideoId(protocol.video_url) : null;
	const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}` : null;

	return (
		<div className="flex-1 animate-[fade-in-up_0.6s_ease-out] max-w-3xl px-4">
			{/* Video Title */}
			<h1 className="text-xl lg:text-2xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
				{protocol.category} - {protocol.name}
			</h1>

			{/* Video Container */}
			<div
				className="relative rounded-2xl overflow-hidden aspect-video mb-6 shadow-2xl ring-1 ring-border/50 bg-gradient-to-br from-gray-900 to-gray-800"
			>
				{embedUrl ? (
					<iframe
						src={embedUrl}
						title={protocol.name}
						className="w-full h-full"
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
						allowFullScreen
					/>
				) : protocol.video_url ? (
					<video src={protocol.video_url} className="w-full h-full" controls>
						Your browser does not support the video tag.
					</video>
				) : (
					<div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900">
						<div className="text-center p-4 animate-[float_3s_ease-in-out_infinite]">
							<div className="p-6 rounded-full bg-white/10 mb-4 inline-block backdrop-blur-sm">
								<Play className="h-10 w-10 text-white/70" />
							</div>
							<p className="text-white/70 font-medium text-lg">Video preview not available</p>
						</div>
					</div>
				)}
			</div>

			{/* Protocol Details */}
			<div className="space-y-4">
				{protocol.equipment && (
					<div className="glass-card rounded-xl p-5 hover:shadow-xl transition-all duration-300 border border-border/50">
						<h3 className="font-bold text-foreground mb-3 flex items-center gap-2 text-base">
							<span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-primary-light"></span>
							Equipment
						</h3>
						<p className="text-muted-foreground leading-relaxed">{protocol.equipment}</p>
					</div>
				)}

				{protocol.key_points && protocol.key_points.length > 0 && (
					<div className="glass-card rounded-xl p-5 hover:shadow-xl transition-all duration-300 border border-border/50">
						<h3 className="font-bold text-foreground mb-3 flex items-center gap-2 text-base">
							<span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-primary-light"></span>
							Key Points
						</h3>
						<ul className="space-y-3">
							{protocol.key_points.map((point, index) => (
								<li key={index} className="text-muted-foreground flex items-start gap-3 group">
									<span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-primary-light mt-1.5 flex-shrink-0 group-hover:scale-125 transition-transform duration-300" />
									<span className="leading-relaxed">{point}</span>
								</li>
							))}
						</ul>
					</div>
				)}

				{protocol.test_protocol && protocol.test_protocol.length > 0 && (
					<div className="glass-card rounded-xl p-5 hover:shadow-xl transition-all duration-300 border border-border/50">
						<h3 className="font-bold text-foreground mb-3 flex items-center gap-2 text-base">
							<span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-primary-light"></span>
							Test Protocol
						</h3>
						<ul className="space-y-3">
							{protocol.test_protocol.map((point, index) => (
								<li key={index} className="text-muted-foreground flex items-start gap-3 group">
									<span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-primary-light mt-1.5 flex-shrink-0 group-hover:scale-125 transition-transform duration-300" />
									<span className="leading-relaxed">{point}</span>
								</li>
							))}
						</ul>
					</div>
				)}

				{protocol.protocol_adapted_from && (
					<div className="glass-card rounded-xl p-5 hover:shadow-xl transition-all duration-300 border border-border/50">
						<h3 className="font-bold text-foreground mb-3 flex items-center gap-2 text-base">
							<span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-primary-light"></span>
							Protocol Adapted From
						</h3>
						<p className="text-muted-foreground leading-relaxed">{protocol.protocol_adapted_from}</p>
					</div>
				)}
			</div>
		</div>
	);
};
