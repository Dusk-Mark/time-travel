"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const durationOptions = [
  { label: "5秒", seconds: 5, detail: "瞬时跃迁" },
  { label: "10秒", seconds: 10, detail: "标准测试" },
  { label: "30秒", seconds: 30, detail: "短距未来" },
  { label: "1分钟", seconds: 60, detail: "稳定航程" },
  { label: "10分钟", seconds: 600, detail: "深层穿梭" },
];

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function TravelPage() {
  const [selectedDuration, setSelectedDuration] = useState(10);
  const [remainingSeconds, setRemainingSeconds] = useState(10);
  const [isRunning, setIsRunning] = useState(false);
  const [hasArrived, setHasArrived] = useState(false);

  useEffect(() => {
    if (isRunning) {
      return;
    }

    setRemainingSeconds(selectedDuration);
  }, [isRunning, selectedDuration]);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    if (remainingSeconds === 0) {
      setIsRunning(false);
      setHasArrived(true);
      return;
    }

    const timerId = window.setTimeout(() => {
      setRemainingSeconds((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [isRunning, remainingSeconds]);

  const progress = useMemo(() => {
    if (selectedDuration === 0) {
      return 0;
    }

    if (hasArrived) {
      return 100;
    }

    return ((selectedDuration - remainingSeconds) / selectedDuration) * 100;
  }, [hasArrived, remainingSeconds, selectedDuration]);

  const statusText = isRunning
    ? "时空隧道正在展开"
    : hasArrived
      ? "你已经抵达未来"
      : "等待启动穿越";

  const launchTravel = () => {
    setHasArrived(false);
    setRemainingSeconds(selectedDuration);
    setIsRunning(true);
  };

  const resetTravel = () => {
    setIsRunning(false);
    setHasArrived(false);
    setRemainingSeconds(selectedDuration);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center px-6 py-10">
      <div className="glass-panel glow-ring relative w-full max-w-6xl rounded-[2rem] border px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-14">
        <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
          <section className="glass-panel flex flex-col justify-between rounded-[1.75rem] border p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs tracking-[0.28em] text-cyan-100/55 uppercase">
                    Time Travel Chamber
                  </p>
                  <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    选择你的未来偏移
                  </h1>
                </div>
                <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
                  Online
                </div>
              </div>

              <p className="max-w-xl text-base leading-8 text-slate-300">
                按下按钮你将肉身穿越时空经过时间隧道抵达时光彼岸。
              </p>

              <div className="grid gap-3">
                {durationOptions.map((option) => {
                  const isSelected = selectedDuration === option.seconds;

                  return (
                    <button
                      key={option.seconds}
                      type="button"
                      onClick={() => setSelectedDuration(option.seconds)}
                      disabled={isRunning}
                      className={`rounded-[1.4rem] border px-5 py-4 text-left ${
                        isSelected
                          ? "border-cyan-300/70 bg-cyan-300/12 shadow-[0_0_25px_rgba(34,211,238,0.16)]"
                          : "border-white/10 bg-slate-950/35 hover:border-violet-300/35 hover:bg-violet-400/8"
                      } ${isRunning ? "cursor-not-allowed opacity-60" : ""} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-lg font-semibold text-white">
                            {option.label}
                          </p>
                          <p className="mt-1 text-sm text-slate-400">
                            {option.detail}
                          </p>
                        </div>
                        <div
                          className={`h-4 w-4 rounded-full border ${
                            isSelected
                              ? "border-cyan-200 bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.8)]"
                              : "border-slate-500 bg-transparent"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={launchTravel}
                disabled={isRunning}
                className={`min-h-14 flex-1 rounded-full border border-cyan-300/40 bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-6 text-base font-semibold text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/80 ${
                  isRunning
                    ? "cursor-not-allowed opacity-60"
                    : "hover:shadow-[0_0_46px_rgba(124,58,237,0.45)]"
                }`}
              >
                {isRunning ? "穿越进行中" : "启动穿越"}
              </button>

              <button
                type="button"
                onClick={resetTravel}
                className="min-h-14 rounded-full border border-white/14 bg-white/6 px-6 text-base font-medium text-white hover:border-cyan-300/35 hover:bg-cyan-300/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70"
              >
                重置舱体
              </button>
            </div>
          </section>

          <section className="glass-panel relative rounded-[1.75rem] border p-6 sm:p-8">
            <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/60 to-transparent" />
            <div className="flex h-full flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs tracking-[0.24em] text-slate-400 uppercase">
                      当前状态
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      {statusText}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-violet-300/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-100">
                    {isRunning ? "执行中" : hasArrived ? "已抵达" : "待命中"}
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-white/8 bg-slate-950/45 p-6">
                  <p className="text-sm tracking-[0.2em] text-cyan-100/55 uppercase">
                    穿越协议
                  </p>
                  <p className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {isRunning ? "倒计时弹窗已启动" : "启动前不显示倒计时核心"}
                  </p>
                  <p className="mt-4 text-base leading-8 text-slate-300">
                    按下按钮你将肉身穿越时空经过时间隧道抵达时光彼岸。
                  </p>
                  <div className="mt-6 grid gap-3 text-sm text-slate-400 sm:grid-cols-2">
                    <div className="rounded-2xl border border-cyan-300/12 bg-cyan-300/6 p-4">
                      <p className="text-xs tracking-[0.2em] text-cyan-100/55 uppercase">
                        目标时长
                      </p>
                      <p className="mt-2 text-xl font-semibold text-white">
                        {durationOptions.find((item) => item.seconds === selectedDuration)?.label}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-violet-300/12 bg-violet-400/6 p-4">
                      <p className="text-xs tracking-[0.2em] text-violet-100/55 uppercase">
                        弹窗状态
                      </p>
                      <p className="mt-2 text-xl font-semibold text-white">
                        {isRunning ? "已展开" : "未展开"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.5rem] border border-cyan-300/14 bg-cyan-300/7 p-5">
                    <p className="text-xs tracking-[0.22em] text-cyan-100/55 uppercase">
                      量子稳定度
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-white">
                      {isRunning ? "97%" : "84%"}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      引擎正在持续修正未来坐标偏移。
                    </p>
                  </div>
                  <div className="rounded-[1.5rem] border border-violet-300/14 bg-violet-400/7 p-5">
                    <p className="text-xs tracking-[0.22em] text-violet-100/60 uppercase">
                      时间回响
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-white">
                      {hasArrived ? "已同步" : isRunning ? "扫描中" : "待激活"}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      完成后会显示穿越成功提示框。
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-white/8 bg-white/4 px-5 py-4 text-sm text-slate-300">
                <span>单向协议已启用，本次任务仅允许向未来前进。</span>
                <Link
                  href="/"
                  className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-cyan-100 hover:border-cyan-200/40 hover:bg-cyan-300/16"
                >
                  返回起始舱
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>

      {isRunning ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/72 px-6 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="travel-countdown-title"
            className="glass-panel glow-ring w-full max-w-lg rounded-[2rem] border p-8 text-center"
          >
            <p className="text-xs tracking-[0.3em] text-cyan-100/55 uppercase">
              Countdown Active
            </p>
            <h2
              id="travel-countdown-title"
              className="text-glow mt-4 text-3xl font-semibold text-white"
            >
              倒计时核心
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              请保持稳定，时空舱正在将你送往未来。
            </p>
            <div className="mt-8 rounded-[1.75rem] border border-white/8 bg-slate-950/45 p-6">
              <div className="text-glow text-6xl font-semibold tracking-tight text-white sm:text-7xl">
                {formatTime(remainingSeconds)}
              </div>
              <div className="mt-6 h-4 overflow-hidden rounded-full bg-white/8">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-500 transition-[width] duration-700 ease-out"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
                <span>目标时长：{formatTime(selectedDuration)}</span>
                <span>进度：{Math.round(progress)}%</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {hasArrived ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-6 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="travel-success-title"
            className="glass-panel glow-ring w-full max-w-md rounded-[2rem] border p-8 text-center"
          >
            <p className="text-xs tracking-[0.3em] text-cyan-100/55 uppercase">
              Arrival Confirmed
            </p>
            <h2
              id="travel-success-title"
              className="text-glow mt-4 text-3xl font-semibold text-white"
            >
              穿越成功
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              你已经成功抵达 {durationOptions.find((item) => item.seconds === selectedDuration)?.label}
              之后的未来。
            </p>
            <button
              type="button"
              onClick={() => setHasArrived(false)}
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full border border-cyan-300/40 bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-6 font-semibold text-slate-950 hover:shadow-[0_0_35px_rgba(56,189,248,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/80"
            >
              继续探索
            </button>
          </div>
        </div>
      ) : null}
    </main>
  );
}
