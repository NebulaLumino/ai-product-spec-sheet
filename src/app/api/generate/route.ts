import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const client = new OpenAI({
    baseURL: "https://api.deepseek.com/v1",
    apiKey: process.env.DEEPSEEK_API_KEY,
  });

  try {
    const { productName, productType, targetMarket, topFeatures, pricingModel, keyDifferentiator } = await req.json();

    const prompt = `You are an expert product marketing manager and technical writer. Generate a comprehensive, professional product spec sheet / one-pager for the following product:

**Product Name:** ${productName || "AI Pipeline Predictor"}
**Product Type:** ${productType || "SaaS analytics platform"}
**Target Market:** ${targetMarket || "B2B SaaS sales teams (10-500 users)"}
**Top Features (3-5):** ${topFeatures || "AI-powered deal scoring, real-time pipeline visibility, rep performance analytics, CRM auto-sync, revenue forecasting"}
**Pricing Model:** ${pricingModel || "$49/seat/month, enterprise custom pricing"}
**Key Differentiator:** ${keyDifferentiator || "Most accurate AI deal prediction in market (94% vs industry avg 72%)"}

Generate a complete product spec sheet with ALL of the following sections:

## 1. Product Overview (100 words)
Write a compelling product overview that:
- Names the product with a tagline (max 6 words)
- States the core value proposition in one sentence
- Identifies the primary user and their main benefit
- Sets up the key differentiator

## 2. The Problem
Define the core problem this product solves (2 paragraphs):
- What's broken in the current state?
- Who feels it most and what does it cost them?
- Why do existing solutions fall short?

## 3. The Solution
Write how the product addresses each pain point named above (3-4 sentences). Be specific and outcome-focused — not feature lists.

## 4. Feature Deep-Dive
For each of the top features provided, write:
- **Feature Name** — [2-sentence description of what it does and the outcome it delivers]
- Include 2-3 specific capabilities within each feature
- Note any integration or compatibility details

## 5. Technical Specifications
Provide a technical specs table with:
- Deployment: [cloud / on-premise / hybrid]
- Integrations: [top 5-7 integrations with logos/platforms]
- Security: [certifications, encryption, compliance standards]
- Languages supported
- Mobile: [iOS / Android / web / none]
- API availability: [yes/no, REST/GraphQL, developer docs link]

## 6. Use Cases
Write 3 specific use cases:
- Use Case 1: [Who is using it, what they're doing, outcome they achieve]
- Use Case 2: [same format]
- Use Case 3: [same format]

## 7. Customer Success Stories
Write 2 mini case studies:
### Story 1:
- Company type: [e.g. Series B SaaS, 150 employees]
- Challenge: [1-2 sentences]
- Solution: [1-2 sentences]
- Results: [2 specific quantified outcomes]
- Quote: [realistic quote from fictional persona]

### Story 2: (different industry/size)
- Same format

## 8. Pricing Table
Create a clean pricing table:
- Starter / Pro / Enterprise tiers
- Price per seat or flat rate
- Key features included at each tier
- Annual vs monthly options
- Free trial or freemium mention
- Enterprise custom pricing note

## 9. Competitive Comparison
Create a comparison table:
- Your Product | Competitor A | Competitor B | Competitor C
- Feature 1: ✓ | Partial | ✓ | ✗
- Feature 2: ✓ | ✓ | ✗ | ✓
- [5-7 key features]
- Price comparison row
- AI/ML capability row

## 10. Who It's For
Define the ideal customer:
- Company size
- Industry fit
- Use case fit
- Who should NOT buy this (honest disqualification)

## 11. Get Started
- Free trial CTA
- Link placeholder: [Start Free Trial →]
- Contact sales CTA
- Link placeholder: [Talk to Sales →]
- Demo booking CTA
- Link placeholder: [Book a Demo →]

Format as a professional product one-pager. Every section should make a buyer say "I need this." Be specific, technical where needed, and outcome-driven throughout.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are a senior product marketing manager who has written spec sheets for products at Stripe, Notion, and Linear. You write product one-pagers that close deals and convert trials.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 5000,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
