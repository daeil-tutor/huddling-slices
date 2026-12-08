import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// 서버(페이지, 서버 액션, 라우트 핸들러)에서 Supabase에 접속한다.
// 주소와 공개용 키는 .env.local(그리고 Vercel 환경 변수)에서만 읽는다.
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // 페이지를 그리는 중에는 쿠키를 쓸 수 없다.
            // 로그인 상태 새로 고침은 proxy.ts가 대신 한다.
          }
        },
      },
    },
  );
}

// 지금 로그인한 운영자의 이메일을 돌려준다. 로그인하지 않았으면 null.
export async function getCurrentOperator() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;
  return { id: claims.sub, email: (claims.email as string | undefined) ?? "" };
}
