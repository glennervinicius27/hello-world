import { NextResponse } from "next/server";
import sql from "@/lib/db";

export async function GET() {
  try {
    const resultado = await sql`
      SELECT 'Hello World!' AS mensagem, NOW() AS horario
    `;

    return NextResponse.json({
      sucesso: true,
      banco: "Neon PostgreSQL",
      dados: resultado,
    });
  } catch (erro) {
    console.error(erro);

    return NextResponse.json(
      { sucesso: false, erro: "Falha na conexão com o banco" },
      { status: 500 }
    );
  }
}