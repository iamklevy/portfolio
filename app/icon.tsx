import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const avatar = await readFile(join(process.cwd(), "public", profile.avatar));

  return new ImageResponse(
    // ImageResponse renders the image directly into a PNG.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt=""
      src={`data:image/jpeg;base64,${avatar.toString("base64")}`}
      width={size.width}
      height={size.height}
      style={{ borderRadius: "50%", objectFit: "cover" }}
    />,
    size,
  );
}
