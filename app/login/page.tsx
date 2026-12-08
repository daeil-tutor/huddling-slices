import { Suspense } from "react";
import { LoginForm } from "./login-form";

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-col gap-4 p-6">
      <h1 className="text-xl font-bold">운영자 로그인</h1>
      <LoginForm />
      <Suspense fallback={null}>
        <CallbackError searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

// 메일 링크로 돌아왔는데 로그인 처리에 실패했을 때만 보인다.
async function CallbackError({
  searchParams,
}: {
  searchParams: PageProps<"/login">["searchParams"];
}) {
  const { error } = await searchParams;
  if (!error) return null;
  return (
    <p className="text-red-600">
      로그인 링크가 만료됐거나 다른 브라우저에서 열렸어요. 다시 받아 주세요.
    </p>
  );
}
