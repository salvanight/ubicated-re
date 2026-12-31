import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    app: "ubicated-re",
    name: "Ubicated™ RE",
    credit_cost: "2 cr",
    tier1_vercel_db: Boolean(process.env.DATABASE_URL),
    tier2_aws_rds: Boolean(process.env.AWS_DATABASE_URL),
    ubicated_api: process.env.UBICATED_API_URL || "https://ubicated.com",
  });
}
