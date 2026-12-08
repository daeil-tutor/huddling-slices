"use client";

import { useActionState } from "react";
import { sendLoginLink, type LoginState } from "./actions";

const initialState: LoginState = { status: "idle" };

export function LoginForm() {
  const [state, action, pending] = useActionState(sendLoginLink, initialState);

  if (state.status === "sent") {
    return <p className="rounded border p-3">메일함을 확인해 주세요</p>;
  }

  return (
    <form action={action} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1">
        이메일
        <input
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="rounded border px-3 py-2"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded bg-black px-3 py-2 text-white disabled:opacity-50"
      >
        {pending ? "보내는 중…" : "로그인 링크 받기"}
      </button>
      {state.status === "error" && (
        <p className="text-red-600">메일을 보내지 못했어요</p>
      )}
    </form>
  );
}
