import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

// 메일의 로그인 링크를 누르면 여기로 돌아온다.
// 링크에 붙은 code로 로그인을 마치고 /groups로 보낸다.
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(new URL("/groups", request.url));
    }
    console.error("로그인 처리 실패:", error.message);
  }

  return NextResponse.redirect(new URL("/login?error=callback", request.url));
}
