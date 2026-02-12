import { Box, Typography } from "@mui/material";

type LoadingProps = {
	label?: string;
	subLabel?: string;
	fullscreen?: boolean;
};

const Loading = ({
	label = "Carregando projetos",
	subLabel = "Preparando o painel...",
	fullscreen = true,
}: LoadingProps) => {
	return (
		<Box
			sx={{
				minHeight: fullscreen ? "100vh" : "100%",
				display: "grid",
				placeItems: "center",
				background:
					"radial-gradient(900px 500px at 15% 5%, rgba(248, 113, 113, 0.18), transparent 60%), radial-gradient(900px 500px at 90% 10%, rgba(59, 130, 246, 0.18), transparent 60%), linear-gradient(160deg, #0f172a, #111827)",
				px: 2,
				py: 4,
			}}
		>
			<Box
				sx={{
					width: { xs: "100%", sm: 420 },
					borderRadius: 3,
					p: { xs: 3, sm: 4 },
					textAlign: "center",
					color: "#f8fafc",
					background:
						"linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.95))",
					border: "1px solid rgba(148, 163, 184, 0.2)",
					boxShadow: "0 30px 70px rgba(15, 23, 42, 0.65)",
					backdropFilter: "blur(14px)",
						"@keyframes spin": {
							"0%": { transform: "rotate(0deg)" },
							"100%": { transform: "rotate(360deg)" },
						},
					"@keyframes pulse": {
						"0%": { transform: "scale(0.7)", opacity: 0.5 },
						"50%": { transform: "scale(1)", opacity: 1 },
						"100%": { transform: "scale(0.7)", opacity: 0.5 },
					},
					"@keyframes loadingBar": {
						"0%": { transform: "translateX(-60%)" },
						"50%": { transform: "translateX(60%)" },
						"100%": { transform: "translateX(160%)" },
					},
				}}
			>
				<Box
					sx={{
						width: 72,
						height: 72,
						borderRadius: "50%",
						mx: "auto",
						background:
							"conic-gradient(from 180deg at 50% 50%, #f97316, #ef4444, #3b82f6, #f97316)",
						display: "grid",
						placeItems: "center",
						boxShadow: "0 18px 40px rgba(59, 130, 246, 0.35)",
						animation: "spin 1.4s linear infinite",
					}}
				>
					<Box
						sx={{
							width: 52,
							height: 52,
							borderRadius: "50%",
							background: "#0f172a",
						}}
					/>
				</Box>

				<Typography variant="h5" sx={{ mt: 3, fontWeight: 700 }}>
					{label}
				</Typography>
				<Typography variant="body2" sx={{ mt: 1, color: "#cbd5f5" }}>
					{subLabel}
				</Typography>

				<Box sx={{ display: "flex", gap: 1, justifyContent: "center", mt: 3 }}>
					{[0, 1, 2].map((dot) => (
						<Box
							key={`dot-${dot}`}
							sx={{
								width: 10,
								height: 10,
								borderRadius: "50%",
								background:
									"linear-gradient(135deg, rgba(248, 113, 113, 0.9), rgba(59, 130, 246, 0.9))",
								animation: "pulse 1.2s ease-in-out infinite",
								animationDelay: `${dot * 0.2}s`,
							}}
						/>
					))}
				</Box>

				<Box
					sx={{
						mt: 3,
						height: 6,
						borderRadius: 999,
						overflow: "hidden",
						backgroundColor: "rgba(148, 163, 184, 0.18)",
					}}
				>
					<Box
						sx={{
							width: "40%",
							height: "100%",
							background:
								"linear-gradient(90deg, rgba(249, 115, 22, 0.1), rgba(249, 115, 22, 0.9), rgba(59, 130, 246, 0.9))",
							animation: "loadingBar 1.4s ease-in-out infinite",
						}}
					/>
				</Box>
			</Box>
		</Box>
	);
};

export default Loading;
