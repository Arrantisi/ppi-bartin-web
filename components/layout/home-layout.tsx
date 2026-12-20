import NavMainEvent from "@/components/shared/navigation/nav-main-event";

export const HomeLayoutComponent = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	return (
		<div className="min-h-svh">
			<NavMainEvent />

			<main className="mt-4 mb-28 flex min-h-[calc(100svh-8rem)] w-full flex-col px-3 md:mx-auto md:mt-0 md:mb-0 md:min-h-[calc(100svh-4rem)] md:max-w-6xl md:px-6 md:pb-10 md:pt-6">
				{children}
			</main>
		</div>
	);
};
