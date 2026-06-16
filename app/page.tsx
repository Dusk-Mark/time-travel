import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-10">
      <div className="glass-panel glow-ring relative w-full max-w-6xl rounded-[2rem] border px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-14">
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <section className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-300/8 px-4 py-2 text-sm tracking-[0.28em] text-cyan-100/80 uppercase">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.85)]" />
              Future Gate Protocol
            </div>

            <div className="space-y-5">
              <p className="text-sm tracking-[0.38em] text-cyan-100/55 uppercase">
                Chrono Mission 01
              </p>
              <h1 className="text-glow max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-7xl">
                你想穿越到未来么？
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                按下按钮你将肉身穿越时空经过时间隧道抵达时光彼岸。
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/travel"
                className="group inline-flex min-h-14 items-center justify-center rounded-full border border-cyan-300/40 bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-7 text-base font-semibold text-slate-950 shadow-[0_0_35px_rgba(56,189,248,0.35)] hover:shadow-[0_0_50px_rgba(124,58,237,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/80"
              >
                <span className="transition-transform duration-200 ease-out group-hover:translate-x-1">
                  是，带我去未来
                </span>
              </Link>
            </div>

            <div className="grid gap-3 text-sm text-slate-300/80 sm:grid-cols-3">
              <div className="glass-panel rounded-2xl border p-4">
                <p className="text-xs tracking-[0.24em] text-cyan-100/50 uppercase">
                  引擎状态
                </p>
                <p className="mt-3 text-lg text-white">已预热</p>
              </div>
              <div className="glass-panel rounded-2xl border p-4">
                <p className="text-xs tracking-[0.24em] text-cyan-100/50 uppercase">
                  舱门权限
                </p>
                <p className="mt-3 text-lg text-white">仅限前进</p>
              </div>
              <div className="glass-panel rounded-2xl border p-4">
                <p className="text-xs tracking-[0.24em] text-cyan-100/50 uppercase">
                  目的地
                </p>
                <p className="mt-3 text-lg text-white">未来坐标</p>
              </div>
            </div>
          </section>

          <section className="glass-panel relative rounded-[1.75rem] border p-6 sm:p-8">
            <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/60 to-transparent" />
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs tracking-[0.24em] text-slate-400 uppercase">
                    时间扫描
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    穿越准备完成
                  </p>
                </div>
                <div className="rounded-2xl border border-violet-300/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-100">
                  Ready
                </div>
              </div>

              <div className="space-y-4 rounded-[1.5rem] border border-white/8 bg-slate-950/45 p-5">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>跃迁通道</span>
                  <span>稳定</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/8">
                  <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-500" />
                </div>
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>未来锚点</span>
                  <span>已锁定</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/8">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-300" />
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-cyan-300/14 bg-cyan-300/6 p-5 text-sm leading-7 text-slate-300">
                按下按钮你将肉身穿越时空经过时间隧道抵达时光彼岸。
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
