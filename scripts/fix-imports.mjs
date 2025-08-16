import { promises as fs } from "fs";
import path from "path";

async function listFilesRecursively(dir) {
	const entries = await fs.readdir(dir, { withFileTypes: true });
	const files = await Promise.all(entries.map(async (entry) => {
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			return listFilesRecursively(fullPath);
		}
		return [fullPath];
	}));
	return files.flat();
}

function stripVersionSpecifiers(content) {
	let transformed = content.replace(/from "([^"]+)@[0-9][^"]*"/g, 'from "$1"');
	transformed = transformed.replace(/from '([^']+)@[0-9][^']*'/g, "from '$1'");
	return transformed;
}

async function main() {
	const root = "/workspace";
	const allFiles = await listFilesRecursively(root);
	const targets = allFiles.filter((p) => p.endsWith(".ts") || p.endsWith(".tsx"));
	let changedCount = 0;
	for (const file of targets) {
		const original = await fs.readFile(file, "utf8");
		const updated = stripVersionSpecifiers(original);
		if (updated !== original) {
			await fs.writeFile(file, updated, "utf8");
			changedCount++;
		}
	}
	console.log(`Updated ${changedCount} files.`);
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});