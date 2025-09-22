import { Outlet } from "react-router";

export function AuthLayout() {
	return (
		<div className=" min-h-screen grid grid-cols-2 antialiased">
			<div className=" h-full border-r border-foreground/5 bg-muted p-10 text-muted-foreground flex flex-col">
				<div className="flex items-center justify-center gap-3 text-lg font-medium text-foreground my-auto"></div>
				<footer className=" text-sm mt-auto">
					Levelify &copy; KaiserInc - {new Date().getFullYear()}
				</footer>
			</div>
			<div className="flex flex-col items-center justify-center">
				<Outlet />
			</div>
		</div>
	);
}
