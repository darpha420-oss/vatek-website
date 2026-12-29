import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { extname, join } from "node:path";
import { cloudflareEnv, uploadsDir } from "./config";
import { dbAll, dbFirst, dbRun, logActivity } from "./db";

export interface MediaRow {
  id: number;
  filename: string;
  original_name: string;
  mime: string;
  size: number;
  alt: string;
  created_at: string;
}

interface R2ObjectBodyLike {
  body: ReadableStream;
  size?: number;
  httpMetadata?: { contentType?: string };
}

interface R2BucketLike {
  put(key: string, value: ArrayBuffer | Uint8Array, options?: { httpMetadata?: { contentType?: string } }): Promise<unknown>;
  get(key: string): Promise<R2ObjectBodyLike | null>;
  delete(key: string): Promise<void>;
}

const ALLOWED = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);
const MAX_SIZE = 5 * 1024 * 1024;

function r2Bucket(): R2BucketLike | null {
  const bucket = cloudflareEnv()?.MEDIA as R2BucketLike | undefined;
  return bucket ?? null;
}

export async function listMedia(): Promise<MediaRow[]> {
  return dbAll<MediaRow>("SELECT * FROM media ORDER BY id DESC");
}

export async function saveMedia(file: File, alt = ""): Promise<MediaRow> {
  if (!ALLOWED.has(file.type)) throw new Error("Formato não suportado. Use PNG, JPG, WEBP ou GIF.");
  if (file.size > MAX_SIZE) throw new Error("Imagem demasiado grande (máximo 5 MB).");
  const ext = extname(file.name).toLowerCase() || ".bin";
  const filename = `${Date.now()}-${randomBytes(6).toString("hex")}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  const bucket = r2Bucket();
  if (bucket) {
    await bucket.put(filename, buffer, { httpMetadata: { contentType: file.type } });
  } else {
    writeFileSync(join(uploadsDir, filename), buffer);
  }
  const result = await dbRun("INSERT INTO media (filename, original_name, mime, size, alt) VALUES (?, ?, ?, ?, ?)", [
    filename,
    file.name,
    file.type,
    file.size,
    alt,
  ]);
  const id = result.lastInsertRowid;
  await logActivity("uploaded", "media", id, file.name);
  return (await dbFirst<MediaRow>("SELECT * FROM media WHERE id=?", [id]))!;
}

export async function deleteMedia(id: number): Promise<boolean> {
  const row = await dbFirst<MediaRow>("SELECT * FROM media WHERE id=?", [id]);
  if (!row) return false;
  const bucket = r2Bucket();
  if (bucket) {
    await bucket.delete(row.filename);
  } else {
    const file = join(uploadsDir, row.filename);
    if (existsSync(file)) unlinkSync(file);
  }
  await dbRun("DELETE FROM media WHERE id=?", [id]);
  await logActivity("deleted", "media", id, row.original_name);
  return true;
}

export interface MediaFile {
  body: ReadableStream | Uint8Array;
  contentType: string;
  size?: number;
}

/** Lê um ficheiro multimédia do R2 (produção) ou da pasta local de uploads (dev). */
export async function getMediaFile(filename: string): Promise<MediaFile | null> {
  const bucket = r2Bucket();
  if (bucket) {
    const object = await bucket.get(filename);
    if (!object) return null;
    return {
      body: object.body,
      contentType: object.httpMetadata?.contentType ?? "application/octet-stream",
      size: object.size,
    };
  }
  const file = join(uploadsDir, filename);
  if (!existsSync(file)) return null;
  const bytes = readFileSync(file);
  return { body: new Uint8Array(bytes), contentType: "application/octet-stream" };
}
