import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentOperator } from "@/lib/supabase/server";
import { logout } from "./actions";

export default function GroupsPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-col gap-4 p-6">
      <h1 className="text-xl font-bold">내 모임</h1>
      <Suspense fallback={<p>불러오는 중…</p>}>
        <OperatorInfo />
      </Suspense>
    </main>
  );
}

// 로그인한 운영자만 볼 수 있다. proxy.ts가 먼저 막지만, 여기서 한 번 더 확인한다.
async function OperatorInfo() {
  const operator = await getCurrentOperator();
  if (!operator) redirect("/login");

  return (
    <div className="flex flex-col gap-3">
      <p>{operator.email} 로 로그인됨</p>
      <form action={logout}>
        <button type="submit" className="rounded border px-3 py-2">
          로그아웃
        </button>
      </form>
    </div>
  );
}
