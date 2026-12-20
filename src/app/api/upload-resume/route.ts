import { NextRequest, NextResponse } from "next/server";
import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/sanity/env";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXTENSIONS = /\.(pdf|doc|docx)$/i;

export async function POST(req: NextRequest) {
  try {
    const token = process.env.SANITY_API_TOKEN;
    if (!token) {
      return NextResponse.json(
        { success: false, message: "SANITY_API_TOKEN is not configured on the server." },
        { status: 500 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("resume");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "Please attach a resume file (PDF, DOC, or DOCX)." },
        { status: 400 }
      );
    }

    if (!ALLOWED_EXTENSIONS.test(file.name)) {
      return NextResponse.json(
        { success: false, message: "Only PDF, DOC, and DOCX files are supported." },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, message: "Resume file must be under 5 MB." },
        { status: 400 }
      );
    }

    const writeClient = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      token,
    });

    const buffer = Buffer.from(await file.arrayBuffer());
    const asset = await writeClient.assets.upload("file", buffer, {
      filename: file.name,
      contentType: file.type || "application/octet-stream",
    });

    return NextResponse.json({
      success: true,
      url: asset.url,
      filename: file.name,
    });
  } catch (error) {
    console.error("Sanity resume upload error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to upload resume. Please try again." },
      { status: 500 }
    );
  }
}
