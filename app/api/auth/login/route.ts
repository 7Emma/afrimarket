import { successResponse } from "@/app/lib/utils/response";

// ==========================================
// POST /api/auth/login
// ==========================================
// NOTE: Login est maintenant géré par NextAuth/CredentialsProvider
// Cette route n'est utilisée que pour les tests / diagnostics
export async function POST() {
  return successResponse(
    {
      message: "Login is handled by NextAuth. Use signIn() from next-auth/react",
    },
    "NextAuth credentials provider active"
  );
}
