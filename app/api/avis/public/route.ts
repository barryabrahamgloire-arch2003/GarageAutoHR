import { connection } from "next/server";
import { listPublishedTestimonials } from "@/lib/reviews";

const ORIGINS = new Set([
  "https://www.garageautohrco.com",
  "https://garageautohrco.com",
  "http://127.0.0.1:8080",
  "http://localhost:8080",
]);

function cors(request: Request) {
  const origin = request.headers.get("origin") ?? "";
  const allow = ORIGINS.has(origin) ? origin : "https://www.garageautohrco.com";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

export async function OPTIONS(request: Request) {
  return new Response(null, { status: 204, headers: cors(request) });
}

export async function GET(request: Request) {
  await connection();
  const temoignages = await listPublishedTestimonials();
  return Response.json({ temoignages }, { headers: cors(request) });
}
