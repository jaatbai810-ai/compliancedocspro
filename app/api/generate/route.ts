import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { type, data } = await req.json();

    if (type !== "sssp") {
      return NextResponse.json({ error: "Document type not supported yet." }, { status: 400 });
    }

    const prompt = `You are a professional safety consultant generating a Site-Specific Safety Plan (SSSP) for a construction company. Generate a complete, professional, OSHA-compliant Site-Specific Safety Plan based on the following information.

COMPANY INFORMATION:
- Company Name: ${data.companyName}
- Company Address: ${data.companyAddress}
- State: ${data.state}

PROJECT INFORMATION:
- Project Name: ${data.projectName}
- Project Location: ${data.projectLocation}
- Project Type: ${data.projectType}
- Scope of Work: ${data.scopeOfWork?.join(", ") || "General construction"}
- Number of Employees on Site: ${data.numEmployees}
- Project Start Date: ${data.startDate || "TBD"}
- Project End Date: ${data.endDate || "TBD"}
- Prime Contractor: ${data.primeContractor || "N/A (Self-performing)"}

IDENTIFIED HAZARDS:
${data.hazards?.join(", ") || "General construction hazards"}

REQUIRED PPE:
${data.ppe?.join(", ") || "Standard construction PPE"}

SAFETY PERSONNEL:
- Safety Coordinator: ${data.safetyCoordinator}
- Safety Coordinator Phone: ${data.safetyCoordinatorPhone || "TBD"}
- Emergency Contact: ${data.emergencyContact || data.safetyCoordinator}
- Emergency Phone: ${data.emergencyPhone}
- Nearest Hospital: ${data.nearestHospital || "Nearest available medical facility"}

IMPORTANT INSTRUCTIONS:
1. Generate a COMPLETE Site-Specific Safety Plan with ALL standard sections
2. Include state-specific requirements for ${data.state}
3. Include specific control measures for EACH identified hazard
4. Be detailed and professional — this needs to pass inspection by a prime contractor or OSHA inspector
5. Include the company name and project details throughout the document
6. Format with clear section headers using UPPERCASE for main sections
7. Include a signature/acknowledgment section at the end
8. Make it at least 2000 words — this needs to be comprehensive
9. Do NOT include any markdown formatting like ** or ## — use plain text with UPPERCASE headers
10. Include specific OSHA regulation references (29 CFR numbers) where applicable

Generate the complete document now:`;

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const textContent = message.content.find((block) => block.type === "text");
    const document = textContent ? textContent.text : "Error generating document.";

    return NextResponse.json({ document });
  } catch (error: unknown) {
    console.error("Generation error:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to generate document";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
