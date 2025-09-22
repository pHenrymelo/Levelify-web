import { CircleAlert, Square, SquareCheckBig } from "lucide-react";
import { useState } from "react";

export function Notification() {
	const [isComplete, setIsComplete] = useState(false);

	return (
		<div className=" h-dvh p-4 flex">
			<div
				className="
        flex flex-col w-10/12 h-10/12 p-4 rounded-lg mx-auto my-auto
        bg-blue-950 
        border-1 border-cyan-100
        shadow-[0_0_15px_5px_rgba(34,211,238,0.5)]
        inset-shadow-[0_0_5px_5px_rgba(34,211,238,0.5)]
      "
			>
				<div className=" flex gap-10 w-full p-4 justify-center">
					<div
						className="
            p-4 rounded-sm
            border-1 border-cyan-100
            shadow-[0_0_8px_3px_rgba(34,211,238,0.5)]
            inset-shadow-[0_0_4px_3px_rgba(34,211,238,0.5)]"
					>
						<CircleAlert size={80} />
					</div>
					<div
						className="p-4 w-10/12 flex justify-center items-center rounded-sm
            border-1 border-cyan-100
            shadow-[0_0_8px_3px_rgba(34,211,238,0.5)]
            inset-shadow-[0_0_4px_3px_rgba(34,211,238,0.5)]"
					>
						<h1 className=" text-6xl">NOTIFICATION</h1>
					</div>
				</div>
				<div className=" w-full flex flex-col gap-5 my-auto justify-center items-center">
					<p className=" text-2xl ">
						[The Secret Quest: <br />
						<span className=" text-shadow-cyan-200 text-shadow-md/75">
							Courage of the weak
						</span>
						]
					</p>
					<div>
						{isComplete ? (
							<SquareCheckBig
								className=" cursor-pointer"
								stroke="oklch(76.5% 0.177 163.223)"
								size={60}
								onClick={() => {
									setIsComplete(false);
								}}
							/>
						) : (
							<Square
								className=" cursor-pointer"
								size={60}
								onClick={() => {
									setIsComplete(true);
								}}
							/>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
