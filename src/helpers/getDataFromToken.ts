import { NextRequest } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";

export function getDataFromToken(request: NextRequest) {
  try {
    const token = request.cookies.get("token")?.value || "";
    const decodedToken = jwt.verify(
      token,
      process.env.TOKEN_SECRET!,
    ) as JwtPayload & { id: string };

    return decodedToken.id;
  } catch (error: any) {
    throw new Error(error.message);
  }
}
