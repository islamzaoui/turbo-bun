import { serve } from "bun"

const server = serve({
	port: 3000,
	routes: {
		"/": () => new Response("Hello via Bun!"),
	},
})

let shuttingDown = false

async function shutdown(signal: string): Promise<void> {
	if (shuttingDown) return
	shuttingDown = true
	console.warn(`Received ${signal}. Initiating graceful shutdown...`)
	try {
		await server.stop()
	} catch (err) {
		console.error(err)
		process.exit(1)
	}
	process.exit(0)
}

const signals = ["SIGINT", "SIGTERM"]
for (const signal of signals) {
	process.on(signal, () => {
		void shutdown(signal)
	})
}

process.on("uncaughtException", (err) => {
	console.error(err)
})

process.on("unhandledRejection", (err) => {
	console.error(err)
})
