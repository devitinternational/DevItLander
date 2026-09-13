import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { BLOGS_TAG } from "@/lib/blogs";

/**
 * Sanity publish webhook. Verifies the signature with SANITY_REVALIDATE_SECRET,
 * then busts the `blogs` cache tag so published edits appear without a
 * redeploy. Configure at sanity.io/manage → API → Webhooks, pointing at
 * https://www.devitinternational.com/api/revalidate.
 */
export async function POST(req: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<{ _type: string }>(
      req,
      process.env.SANITY_REVALIDATE_SECRET
    );

    if (!isValidSignature) {
      return new NextResponse("Invalid signature", { status: 401 });
    }
    if (!body?._type) {
      return new NextResponse("Bad Request", { status: 400 });
    }

    revalidateTag(BLOGS_TAG, "max");
    return NextResponse.json({ revalidated: true, tag: BLOGS_TAG, now: Date.now() });
  } catch (err) {
    console.error("[revalidate]", err);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
