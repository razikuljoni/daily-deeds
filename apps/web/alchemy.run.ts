import alchemy from "alchemy";
import { Nextjs } from "alchemy/cloudflare";
import { config } from "dotenv";

config({ path: "./.env" });

const app = await alchemy("practice-with-t3");

export const web = await Nextjs("web", {
	bindings: {
		NEXT_PUBLIC_SERVER_URL: process.env.NEXT_PUBLIC_SERVER_URL || "",
		CORS_ORIGIN: process.env.CORS_ORIGIN || "",
	},
	dev: {
		command: "pnpm run dev",
	},
});

console.log(`Web    -> ${web.url}`);

await app.finalize();
