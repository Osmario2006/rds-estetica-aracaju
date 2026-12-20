import { whatsappUrl } from "@/lib/catalog";

const headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const service = params.get("service");
  const vehicle = params.get("vehicle");
  if (params.size !== 2 || !service || !vehicle) {
    return Response.json(
      { error: "Informe apenas o serviço e o tipo de veículo." },
      { status: 400, headers },
    );
  }

  try {
    return Response.json({ url: whatsappUrl(service, vehicle) }, { headers });
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return Response.json({ error: error.message }, { status: 400, headers });
  }
}
