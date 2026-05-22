import { Activity } from "lucide-react";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <section className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-xl bg-teal-400 text-slate-950">
            <Activity size={30} />
          </div>
          <h1 className="text-3xl font-bold tracking-normal text-white">Emocionometro</h1>
          <p className="mt-2 text-sm text-muted">{subtitle}</p>
        </div>

        <div className="panel p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          {children}
        </div>
      </section>
    </main>
  );
}
