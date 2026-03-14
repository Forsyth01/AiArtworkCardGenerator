import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

// Type definition for the artwork analysis response
export interface ArtworkAnalysis {
  title: string;
  artist: string;
  style: string;
  description: string;
  themes: string[];
  priceRange: string;
  instagramCaption: string;
  alternateTitles: string[];
}

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image, artistName } = body;

    // Validate inputs
    if (!image) {
      return NextResponse.json(
        { error: "Image is required" },
        { status: 400 }
      );
    }

    if (!artistName || typeof artistName !== "string") {
      return NextResponse.json(
        { error: "Artist name is required" },
        { status: 400 }
      );
    }

    // Validate image format
    const matches = image.match(/^data:([^;]+);base64,(.+)$/);
    if (!matches) {
      return NextResponse.json(
        { error: "Invalid image format. Please provide a valid base64 image." },
        { status: 400 }
      );
    }

    const mediaType = matches[1] as "image/jpeg" | "image/png" | "image/gif" | "image/webp";
    const base64Data = matches[2];
    const validMediaTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    if (!validMediaTypes.includes(mediaType)) {
      return NextResponse.json(
        { error: "Invalid image type. Supported types: JPEG, PNG, GIF, WebP" },
        { status: 400 }
      );
    }

    // Check for API key
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "API key not configured. Please set ANTHROPIC_API_KEY in your environment variables." },
        { status: 500 }
      );
    }

    // Call Claude API with the image
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mediaType,
                data: base64Data,
              },
            },
            {
              type: "text",
              text: `You are an expert art critic and curator. Analyze this artwork created by ${artistName.trim()} and provide a detailed analysis.

Respond with ONLY a valid JSON object (no markdown, no code blocks, no additional text) with the following structure:
{
  "title": "A creative, evocative title for this artwork",
  "artist": "${artistName.trim()}",
  "style": "The artistic style or movement (e.g., Impressionism, Abstract Expressionism, Contemporary, etc.)",
  "description": "A 2-3 sentence description of the artwork, its composition, technique, and emotional impact",
  "themes": ["Theme 1", "Theme 2", "Theme 3"],
  "priceRange": "An estimated price range for this artwork (e.g., $500 - $1,500)",
  "instagramCaption": "An engaging Instagram caption with relevant hashtags",
  "alternateTitles": ["Alternate Title 1", "Alternate Title 2", "Alternate Title 3"]
}

Be creative and thoughtful in your analysis. The title should be poetic and evocative. The description should highlight the unique qualities of the artwork. Include 3-5 themes and 3 alternate titles.`,
            },
          ],
        },
      ],
    });

    // Extract the text content from the response
    const textContent = response.content.find((block) => block.type === "text");
    if (!textContent || textContent.type !== "text") {
      return NextResponse.json(
        { error: "Failed to get analysis from AI" },
        { status: 500 }
      );
    }

    // Parse the JSON response
    let analysis: ArtworkAnalysis;
    try {
      analysis = JSON.parse(textContent.text);
    } catch {
      console.error("Failed to parse AI response:", textContent.text);
      return NextResponse.json(
        { error: "Failed to parse AI response. Please try again." },
        { status: 500 }
      );
    }

    // Ensure the artist name matches what was provided
    analysis.artist = artistName.trim();

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Error analyzing artwork:", error);

    if (error instanceof Anthropic.APIError) {
      console.error("Anthropic API Error:", error.status, error.message);
      if (error.status === 401) {
        return NextResponse.json(
          { error: "Invalid API key. Please check your ANTHROPIC_API_KEY." },
          { status: 401 }
        );
      }
      if (error.status === 429) {
        return NextResponse.json(
          { error: "Rate limit exceeded. Please try again later." },
          { status: 429 }
        );
      }
      return NextResponse.json(
        { error: `API Error: ${error.message}` },
        { status: error.status || 500 }
      );
    }

    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: `An unexpected error occurred: ${errorMessage}` },
      { status: 500 }
    );
  }
}
