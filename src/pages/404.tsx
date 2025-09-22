import { Frown } from "lucide-react";
import { Link } from "react-router";

export function NotFound() {
	return (
		<div className="flex h-screen flex-col items-center justify-center gap-2">
			<h1 className="flex flex-col gap-4 text-4xl font-bold">
				<Frown className=" w-14 h-14 mx-auto" />
				Page not found
			</h1>
			<p className="text-accent-foreground">
				Back to{" "}
				<Link to="/" className="text-cyan-500 dark:text-cyan-400">
					Home
				</Link>{" "}
			</p>
		</div>
	);
}
