'use client';

import React, {
	forwardRef,
	type ReactNode,
	type PointerEvent,
	type ComponentRef,
	type ComponentPropsWithoutRef,
	type HTMLAttributes,
} from 'react';
import { Drawer as DrawerPrimitive } from 'vaul';
import { cn } from '../lib/utils';
import { X } from 'lucide-react';

export type DrawerDirection = 'top' | 'bottom' | 'left' | 'right';

interface DrawerRootProps {
	children?: ReactNode;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	shouldScaleBackground?: boolean;
	direction?: DrawerDirection;
	modal?: boolean;
	dismissible?: boolean;
	handleOnly?: boolean;
	nested?: boolean;
	noBodyStyles?: boolean;
	disablePreventScroll?: boolean;
	repositionInputs?: boolean;
	snapPoints?: (number | string)[];
	activeSnapPoint?: number | string | null;
	setActiveSnapPoint?: (snapPoint: number | string | null) => void;
	onDrag?: (event: PointerEvent<HTMLDivElement>, percentageDragged: number) => void;
	onRelease?: (event: PointerEvent<HTMLDivElement>, open: boolean) => void;
	onClose?: () => void;
}

const Drawer = ({ shouldScaleBackground = true, direction = 'bottom', ...props }: DrawerRootProps) => (
	<DrawerPrimitive.Root shouldScaleBackground={shouldScaleBackground} direction={direction} {...props} />
);
Drawer.displayName = 'Drawer';

const DrawerTrigger: typeof DrawerPrimitive.Trigger = DrawerPrimitive.Trigger;
const DrawerPortal: typeof DrawerPrimitive.Portal = DrawerPrimitive.Portal;
const DrawerClose: typeof DrawerPrimitive.Close = DrawerPrimitive.Close;

const DrawerOverlay: React.ForwardRefExoticComponent<
	ComponentPropsWithoutRef<typeof DrawerPrimitive.Overlay> & React.RefAttributes<ComponentRef<typeof DrawerPrimitive.Overlay>>
> = forwardRef<
	ComponentRef<typeof DrawerPrimitive.Overlay>,
	ComponentPropsWithoutRef<typeof DrawerPrimitive.Overlay>
>(({ className, ...props }, ref) => (
	<DrawerPrimitive.Overlay ref={ref} className={cn('fixed inset-0 z-50 bg-black/50', className)} {...props} />
));
DrawerOverlay.displayName = DrawerPrimitive.Overlay.displayName;

interface DrawerContentProps extends ComponentPropsWithoutRef<typeof DrawerPrimitive.Content> {
	direction?: DrawerDirection;
	showDragHandle?: boolean;
	showCloseButton?: boolean;
}

const getDirectionClasses = (direction: DrawerDirection) => {
	const baseClasses = 'fixed z-50 flex flex-col bg-white border shadow-lg';

	const directionClasses: Record<DrawerDirection, string> = {
		top: 'top-0 left-0 right-0 w-full max-h-[50vh] rounded-b-lg border-b',
		bottom: 'bottom-0 left-0 right-0 w-full max-h-[70vh] rounded-t-lg border-t',
		left: 'top-0 left-0 h-full w-full max-w-md rounded-r-lg border-r',
		right: 'top-0 right-0 h-full w-full max-w-md rounded-l-lg border-l',
	};

	return cn(baseClasses, directionClasses[direction]);
};

const DrawerContent = forwardRef<ComponentRef<typeof DrawerPrimitive.Content>, DrawerContentProps>(
	({ className, direction = 'bottom', showDragHandle = false, showCloseButton = false, children, ...props }, ref) => {
		const isHorizontal = direction === 'left' || direction === 'right';
		const isVertical = direction === 'top' || direction === 'bottom';

		return (
			<DrawerPortal>
				<DrawerOverlay />
				<DrawerPrimitive.Content ref={ref} className={cn(getDirectionClasses(direction), className)} {...props}>
					{/* Drag handle for vertical drawers */}
					{showDragHandle && isVertical && (
						<div
							className={cn(
								'mx-auto h-1.5 w-12 rounded-full bg-gray-300',
								direction === 'bottom' ? 'mt-3 mb-1' : 'mb-3 mt-1'
							)}
						/>
					)}

					{/* Close button for horizontal drawers */}
					{showCloseButton && isHorizontal && (
						<div
							className={cn('flex items-center p-4 border-b', direction === 'right' ? 'justify-start' : 'justify-end')}
						>
							<DrawerPrimitive.Close asChild>
								<button className="rounded-md p-1.5 hover:bg-gray-100 transition-colors" aria-label="Close drawer">
									<X className="h-5 w-5" />
								</button>
							</DrawerPrimitive.Close>
						</div>
					)}

					{/* Content wrapper */}
					<div className={cn('flex-1', isHorizontal && 'overflow-y-auto', isVertical && 'overflow-x-auto')}>
						{children}
					</div>
				</DrawerPrimitive.Content>
			</DrawerPortal>
		);
	}
);
DrawerContent.displayName = 'DrawerContent';

const DrawerHeader = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex flex-col space-y-2 p-4 text-center sm:text-left', className)} {...props} />
);
DrawerHeader.displayName = 'DrawerHeader';

const DrawerFooter = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('mt-auto flex flex-col gap-2 p-4 border-t', className)} {...props} />
);
DrawerFooter.displayName = 'DrawerFooter';

const DrawerTitle: React.ForwardRefExoticComponent<
	ComponentPropsWithoutRef<typeof DrawerPrimitive.Title> & React.RefAttributes<ComponentRef<typeof DrawerPrimitive.Title>>
> = forwardRef<
	ComponentRef<typeof DrawerPrimitive.Title>,
	ComponentPropsWithoutRef<typeof DrawerPrimitive.Title>
>(({ className, ...props }, ref) => (
	<DrawerPrimitive.Title
		ref={ref}
		className={cn('text-lg font-semibold leading-none tracking-tight', className)}
		{...props}
	/>
));
DrawerTitle.displayName = DrawerPrimitive.Title.displayName;

const DrawerDescription: React.ForwardRefExoticComponent<
	ComponentPropsWithoutRef<typeof DrawerPrimitive.Description> & React.RefAttributes<ComponentRef<typeof DrawerPrimitive.Description>>
> = forwardRef<
	ComponentRef<typeof DrawerPrimitive.Description>,
	ComponentPropsWithoutRef<typeof DrawerPrimitive.Description>
>(({ className, ...props }, ref) => (
	<DrawerPrimitive.Description ref={ref} className={cn('text-sm text-muted-foreground', className)} {...props} />
));
DrawerDescription.displayName = DrawerPrimitive.Description.displayName;

export {
	Drawer,
	DrawerPortal,
	DrawerOverlay,
	DrawerTrigger,
	DrawerClose,
	DrawerContent,
	DrawerHeader,
	DrawerFooter,
	DrawerTitle,
	DrawerDescription,
};
