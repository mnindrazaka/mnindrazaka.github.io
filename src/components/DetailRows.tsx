export type DetailRowsProps = {
	rows: { label: string; text: string }[];
};

export function DetailRows({ rows }: DetailRowsProps) {
	return (
		<dl className="flex flex-col gap-5 text-lg leading-relaxed">
			{rows.map(({ label, text }) => (
				<div
					key={label}
					className="sm:grid sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6"
				>
					<dt className="font-bold">{label}</dt>
					<dd className="max-w-[36rem] text-pretty">{text}</dd>
				</div>
			))}
		</dl>
	);
}
