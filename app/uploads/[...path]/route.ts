import { NextResponse } from "next/server";
import { join } from "path";
import { readFile } from "fs/promises";
import { existsSync } from "fs";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ path: string[] }> }
) {
    const { path } = await params;
    const filename = path.join("/");
    const filePath = join(process.cwd(), "public", "uploads", filename);

    if (!existsSync(filePath)) {
        return new NextResponse("Not Found", { status: 404 });
    }

    try {
        const file = await readFile(filePath);
        const ext = filename.split(".").pop()?.toLowerCase();
        let mime = "application/octet-stream";
        if (ext === "png") mime = "image/png";
        else if (ext === "jpg" || ext === "jpeg") mime = "image/jpeg";
        else if (ext === "webp") mime = "image/webp";
        else if (ext === "gif") mime = "image/gif";
        else if (ext === "svg") mime = "image/svg+xml";

        return new NextResponse(file as unknown as BodyInit, {
            headers: {
                "Content-Type": mime,
                "Cache-Control": "public, max-age=31536000, immutable",
            },
        });
    } catch {
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}
