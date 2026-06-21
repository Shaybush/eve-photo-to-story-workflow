'use client';

import type React from 'react';
import { useState, useRef, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, AlertCircle, Loader2 } from 'lucide-react';

interface AudioPlayerProps {
	/** Audio source URL (alias: src) */
	audioUrl?: string;
	/** Audio source URL (alias: audioUrl) */
	src?: string;
	title?: string;
	/** Callback when audio playback ends */
	onEnded?: () => void;
	/** Show volume controls (default: true) */
	showVolume?: boolean;
	/** Additional CSS classes */
	className?: string;
	/** Loading state - shows loading spinner */
	isLoading?: boolean;
	/** Error state - shows error message */
	error?: Error | string | null;
}

export default function AudioPlayer(props: AudioPlayerProps) {
	const { audioUrl, src, title, onEnded, showVolume = true, className, isLoading = false, error = null } = props;

	// Support both audioUrl and src props
	const audioSource = audioUrl || src || '';

	// Get error message from Error object or string
	const getErrorMessage = (err: Error | string | null): string => {
		if (!err) return 'Unable to load audio file. Please try again later.';
		if (typeof err === 'string') return err;
		return err.message || 'Unable to load audio file. Please try again later.';
	};

	const audioRef = useRef<HTMLAudioElement>(null);
	const [isPlaying, setIsPlaying] = useState(false);
	const [currentTime, setCurrentTime] = useState(0);
	const [duration, setDuration] = useState(0);
	const [volume, setVolume] = useState(1);
	const [isMuted, setIsMuted] = useState(false);
	const [isDragging, setIsDragging] = useState(false);
	const [hasError, setHasError] = useState(false);
	const animationFrameRef = useRef<number | null>(null);

	// Reset state when URL changes
	useEffect(() => {
		if (audioSource) {
			setHasError(false);
			setCurrentTime(0);
			setDuration(0);
			setIsPlaying(false);
		}
	}, [audioSource]);

	const toggleMute = () => {
		const audio = audioRef.current;
		if (!audio) return;

		if (isMuted) {
			audio.volume = volume;
		} else {
			audio.volume = 0;
		}
		setIsMuted(!isMuted);
	};

	useEffect(() => {
		const audio = audioRef.current;
		if (!audio) return;

		const updateProgress = () => {
			if (!isDragging && audio && !audio.paused) {
				setCurrentTime(audio.currentTime);
				animationFrameRef.current = requestAnimationFrame(updateProgress);
			}
		};

		if (isPlaying) {
			animationFrameRef.current = requestAnimationFrame(updateProgress);
		}

		return () => {
			if (animationFrameRef.current) {
				cancelAnimationFrame(animationFrameRef.current);
			}
		};
	}, [isPlaying, isDragging]);

	useEffect(() => {
		const audio = audioRef.current;
		if (!audio) return;

		const handleDurationChange = () => {
			const audioDuration = audio.duration;
			// Only set duration if it's a valid finite number
			if (audioDuration && isFinite(audioDuration) && !isNaN(audioDuration)) {
				setDuration(audioDuration);
			}
		};

		const handleEnded = () => {
			setIsPlaying(false);
			setCurrentTime(0);
			if (onEnded) {
				onEnded();
			}
		};

		const handleError = () => {
			setHasError(true);
			setIsPlaying(false);
		};

		// Check if duration is already available
		if (audio.duration && isFinite(audio.duration) && !isNaN(audio.duration)) {
			setDuration(audio.duration);
		}

		audio.addEventListener('loadedmetadata', handleDurationChange);
		audio.addEventListener('durationchange', handleDurationChange);
		audio.addEventListener('ended', handleEnded);
		audio.addEventListener('error', handleError);

		return () => {
			audio.removeEventListener('loadedmetadata', handleDurationChange);
			audio.removeEventListener('durationchange', handleDurationChange);
			audio.removeEventListener('ended', handleEnded);
			audio.removeEventListener('error', handleError);
		};
	}, [onEnded, audioSource]);

	const togglePlay = () => {
		const audio = audioRef.current;
		if (!audio) return;

		if (isPlaying) {
			audio.pause();
		} else {
			audio.play();
		}
		setIsPlaying(!isPlaying);
	};

	const handleRestart = () => {
		const audio = audioRef.current;
		if (!audio) return;

		audio.currentTime = 0;
		setCurrentTime(0);
		if (isPlaying) {
			audio.play();
		}
	};

	const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const newTime = Number.parseFloat(e.target.value);
		setCurrentTime(newTime);
	};

	const handleProgressMouseDown = () => {
		setIsDragging(true);
	};

	const handleProgressMouseUp = (e: React.MouseEvent<HTMLInputElement>) => {
		const audio = audioRef.current;
		if (!audio) return;

		const newTime = Number.parseFloat((e.target as HTMLInputElement).value);
		audio.currentTime = newTime;
		setIsDragging(false);
	};

	const handleProgressTouchEnd = (e: React.TouchEvent<HTMLInputElement>) => {
		const audio = audioRef.current;
		if (!audio) return;

		const newTime = Number.parseFloat((e.target as HTMLInputElement).value);
		audio.currentTime = newTime;
		setIsDragging(false);
	};

	const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const audio = audioRef.current;
		if (!audio) return;

		const newVolume = Number.parseFloat(e.target.value);
		setVolume(newVolume);
		audio.volume = newVolume;

		if (newVolume === 0) {
			setIsMuted(true);
		} else if (isMuted) {
			setIsMuted(false);
		}
	};

	const formatTime = (time: number) => {
		if (isNaN(time)) return '0:00';
		const minutes = Math.floor(time / 60);
		const seconds = Math.floor(time % 60);
		return `${minutes}:${seconds.toString().padStart(2, '0')}`;
	};

	const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

	// Loading state
	if (isLoading) {
		return (
			<div className={`audio-player audio-player--loading ${className || ''}`}>
				{title && <h3 className="audio-player__title">{title}</h3>}
				<div className="audio-player__loading">
					<Loader2 className="audio-player__loading-icon" />
					<span className="audio-player__loading-text">Loading audio...</span>
				</div>
			</div>
		);
	}

	// External error state (from props)
	if (error) {
		return (
			<div className={`audio-player audio-player--error ${className || ''}`}>
				{title && <h3 className="audio-player__title">{title}</h3>}
				<div className="audio-player__error">
					<AlertCircle className="audio-player__error-icon" />
					<div className="audio-player__error-content">
						<p className="audio-player__error-title">Failed to Load Audio</p>
						<p className="audio-player__error-message">{getErrorMessage(error)}</p>
					</div>
				</div>
			</div>
		);
	}

	// No audio source available
	if (!audioSource) {
		return (
			<div className={`audio-player audio-player--empty ${className || ''}`}>
				{title && <h3 className="audio-player__title">{title}</h3>}
				<div className="audio-player__empty">
					<p className="audio-player__empty-text">Audio not available</p>
				</div>
			</div>
		);
	}

	// Internal error state (from audio element)
	if (hasError) {
		return (
			<div className={`audio-player audio-player--error ${className || ''}`}>
				{title && <h3 className="audio-player__title">{title}</h3>}
				<div className="audio-player__error">
					<AlertCircle className="audio-player__error-icon" />
					<div className="audio-player__error-content">
						<p className="audio-player__error-title">Unable to Load Audio</p>
						<p className="audio-player__error-message">
							There was an error loading the audio file. Please try again later.
						</p>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className={`audio-player ${className || ''}`}>
			<audio ref={audioRef} src={audioSource} preload="metadata" />

			{title && <h3 className="audio-player__title">{title}</h3>}

			{/* Progress Bar */}
			<div className="audio-player__progress-container">
				<input
					type="range"
					min="0"
					max={duration || 0}
					step="0.01"
					value={currentTime}
					onInput={handleProgressChange}
					onMouseDown={handleProgressMouseDown}
					onMouseUp={handleProgressMouseUp}
					onTouchStart={handleProgressMouseDown}
					onTouchEnd={handleProgressTouchEnd}
					className="audio-player__progress-slider"
					style={{
						background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${progressPercentage}%, var(--color-gray-200) ${progressPercentage}%, var(--color-gray-200) 100%)`,
					}}
				/>
			</div>

			{/* Time Display */}
			<div className="audio-player__time-display">
				<span className="audio-player__time">{formatTime(currentTime)}</span>
				<span className="audio-player__time">{formatTime(duration)}</span>
			</div>

			{/* Controls */}
			<div className="audio-player__controls">
				<div className="audio-player__main-controls">
					<button
						onClick={togglePlay}
						className="audio-player__button audio-player__button--primary"
						aria-label={isPlaying ? 'Pause' : 'Play'}
					>
						{isPlaying ? <Pause className="audio-player__icon" /> : <Play className="audio-player__icon" />}
						<span>{isPlaying ? 'Pause' : 'Play'}</span>
					</button>

					<button
						onClick={handleRestart}
						className="audio-player__button audio-player__button--secondary"
						aria-label="Restart"
					>
						<RotateCcw className="audio-player__icon" />
						<span>Restart</span>
					</button>
				</div>

				{/* Volume Control */}
				{showVolume && (
					<div className="audio-player__volume-control">
						<button
							onClick={toggleMute}
							className="audio-player__volume-button"
							aria-label={isMuted ? 'Unmute' : 'Mute'}
						>
							{isMuted || volume === 0 ? (
								<VolumeX className="audio-player__volume-icon" />
							) : (
								<Volume2 className="audio-player__volume-icon" />
							)}
						</button>

						<input
							type="range"
							min="0"
							max="1"
							step="0.01"
							value={isMuted ? 0 : volume}
							onChange={handleVolumeChange}
							className="audio-player__volume-slider"
							style={{
								background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${(isMuted ? 0 : volume) * 100}%, var(--color-gray-200) ${(isMuted ? 0 : volume) * 100}%, var(--color-gray-200) 100%)`,
							}}
						/>
					</div>
				)}
			</div>
		</div>
	);
}
