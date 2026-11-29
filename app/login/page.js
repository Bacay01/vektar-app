"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MorphButton from "@/components/MorphButton";

export default function Login() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  function validate() {
    if (phone.replace(/\D/g, "").length < 10 || !password) {
      setError("Enter your phone number and password.");
      return false;
    }
    setError("");
    return true;
  }

  function onSubmit(e) {
    e.preventDefault();
    if (validate()) router.push("/home");
  }

  const field = "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-sm outline-none transition-colors focus:border-gold";

  return (
    <main className="no-scrollbar flex h-full flex-col overflow-y-auto px-7 pb-8 pt-6">
      <Link href="/welcome" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full border border-line text-lg">
        ←
      </Link>

      <div className="relative mt-6 h-14 w-14">
        <Image src="/brand/vektar-crest.png" alt="Vektar" fill sizes="56px" className="object-contain" />
      </div>

      <h1 className="mt-5 font-serif text-4xl font-medium">Welcome back</h1>
      <p className="mt-2 text-sm text-muted">Sign in to shop your signature scents.</p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <label className="block">
          <span className="mb-2 block text-xs text-muted">Phone number</span>
          <div className="flex gap-2">
            <span className="grid place-items-center rounded-2xl border border-line bg-white px-3 text-sm">+234</span>
            <input type="tel" inputMode="numeric" autoComplete="tel" placeholder="803 000 0000" value={phone} onChange={(e) => setPhone(e.target.value)} className={field} />
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-xs text-muted">Password</span>
          <div className="relative">
            <input type={show ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={`${field} pr-16`} />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gold-deep">
              {show ? "Hide" : "Show"}
            </button>
          </div>
        </label>

        <div className="text-right">
          <button type="button" className="text-xs text-gold-deep">Forgot password?</button>
        </div>

        {error && <p className="text-xs text-red-700">{error}</p>}

        <MorphButton tone="gold" onBefore={validate} onDone={() => router.push("/home")}>
          Sign in
        </MorphButton>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>

      <button type="button" onClick={() => router.push("/home")} className="w-full rounded-full border border-line bg-white py-3.5 text-sm transition-transform active:scale-[0.98]">
        Continue with Google
      </button>
      <Link href="/home" className="mt-3 block py-2 text-center text-sm text-muted underline-offset-4 hover:underline">
        Continue as guest
      </Link>

      <p className="mt-auto pt-6 text-center text-xs text-muted">
        New to Vektar? <span className="text-gold-deep">Create account</span>
      </p>
    </main>
  );
}
