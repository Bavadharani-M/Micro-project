import fs from "fs";
import path from "path";

export default function readFiles(folder) {
    let result = [];

    const items = fs.readdirSync(folder);

    for (const item of items) {

        const fullPath = path.join(folder, item);

        const stat = fs.statSync(fullPath);

        // If it's a folder, read it recursively
        if (stat.isDirectory()) {
            result = result.concat(readFiles(fullPath));
        }

        // If it's a file
        else {

            const extension = path.extname(item).toLowerCase();

            if ([".html", ".css", ".js"].includes(extension)) {

                const content = fs.readFileSync(fullPath, "utf8");

                result.push({
                    name: item,
                    path: fullPath,
                    extension,
                    content
                });

            }

        }
    }

    return result;
}