import { createFileRoute } from "@tanstack/react-router";
import { extname, basename } from "node:path";
import { getMediaFile } from "@/server/cms/media";
import { mediaSecurityHeaders } from "@/server/security-headers";

const MIME: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

export const Route = createFileRoute("/media/$filename")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const filename = basename(params.filename);
        const file = await getMediaFile(filename);
        if (!file) return new Response("Not found", { status: 404 });
        const contentType =
          MIME[extname(filename).toLowerCase()] ?? file.contentType ?? "application/octet-stream";
        return new Response(file.body as BodyInit, {
          headers: {
            "content-type": contentType,
            "cache-control": "public, max-age=3600",
            ...mediaSecurityHeaders(),
          },
        });
      },
    },
  },
});
