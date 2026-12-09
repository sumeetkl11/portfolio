"use client";

const ASSET_BASE_URL = (process.env.NEXT_PUBLIC_ASSET_BASE_URL ?? "").replace(/\/+$/, "");

export function getAssetUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return ASSET_BASE_URL ? `${ASSET_BASE_URL}${normalizedPath}` : normalizedPath;
}

export const HERO_FRAME_COUNT = 192;
export const MODEL_URL = getAssetUrl("/models/katana.glb");
export const HERO_PORTRAIT_URL = "/sumeet-hero.jpg";
export const PROFILE_3D_URL = "/sumeet-profile-3d.png";

export const getHeroFrameUrl = (idx: number) => {
  const num = String(idx + 1).padStart(3, "0");
  return getAssetUrl(`/frames-v2/frame-${num}.webp`);
};

// Compressed WebP Blob bank (~8.87 MB total for all 192 frames)
const blobBank = new Map<number, Blob>();
const inflightMap = new Map<number, Promise<Blob | null>>();

let backgroundFillStarted = false;
let tier0Promise: Promise<void> | null = null;

export function getCachedFrameBlob(idx: number): Blob | undefined {
  return blobBank.get(idx);
}

export async function fetchFrameBlob(
  idx: number,
  priority: "high" | "low" | "auto" = "auto"
): Promise<Blob | null> {
  const existing = blobBank.get(idx);
  if (existing) return existing;

  const inflight = inflightMap.get(idx);
  if (inflight) return inflight;

  const promise = (async () => {
    try {
      const res = await fetch(getHeroFrameUrl(idx), {
        cache: "force-cache",
        priority,
      } as RequestInit);
      if (!res.ok) return null;
      const blob = await res.blob();
      blobBank.set(idx, blob);
      return blob;
    } catch {
      return null;
    } finally {
      inflightMap.delete(idx);
    }
  })();

  inflightMap.set(idx, promise);
  return promise;
}

async function fetchUrlWithProgress(
  url: string,
  priority: "high" | "low",
  onBytes: (delta: number, totalHint?: number) => void
): Promise<void> {
  try {
    const res = await fetch(url, {
      cache: "force-cache",
      priority,
    } as RequestInit);
    if (!res.ok) return;

    const lenHeader = res.headers.get("Content-Length");
    const totalHint = lenHeader ? Number(lenHeader) : undefined;

    if (res.body && typeof res.body.getReader === "function") {
      const reader = res.body.getReader();
      let received = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          received += value.byteLength;
          onBytes(value.byteLength, totalHint);
        }
      }
      if (received === 0 && totalHint) onBytes(totalHint, totalHint);
      return;
    }

    const blob = await res.blob();
    onBytes(blob.size, blob.size);
  } catch {
    // Non-blocking fail-open
  }
}

export function runTier0PriorityPreload(
  onProgress: (percent: number, stageLabel: string) => void
): Promise<void> {
  if (tier0Promise) return tier0Promise;

  tier0Promise = (async () => {
    // Load anchors first, then every remaining Hero frame so 100% of frames sit in blobBank before reveal
    const anchorSet = new Set<number>([0, HERO_FRAME_COUNT - 1]);
    for (let i = 0; i < HERO_FRAME_COUNT; i += 8) anchorSet.add(i);
    for (let i = 1; i <= 12; i++) anchorSet.add(i);

    const orderedFrameIds: number[] = Array.from(anchorSet).sort((a, b) => a - b);
    for (let i = 0; i < HERO_FRAME_COUNT; i++) {
      if (!anchorSet.has(i)) orderedFrameIds.push(i);
    }

    const totalTasks = orderedFrameIds.length + 3; // + katana.glb + 2 portraits
    let completed = 0;
    let framesLoaded = 0;

    const report = (label: string) => {
      const pct = Math.min(99, Math.round((completed / totalTasks) * 100));
      onProgress(pct, label);
    };

    report("LOADING HERO FRAME 0...");

    // Step 1: Frame 0 + KatanaScene chunk warm-up immediately at highest priority
    void import("@/components/ui/KatanaScene");
    await fetchFrameBlob(0, "high");
    completed++;
    framesLoaded++;
    report("LOADING 3D KATANA & PORTRAITS...");

    // Step 2: Parallel queue (10 concurrent HTTP/2 slots) for Katana GLB, portraits, and all 192 frames
    type Task = { isFrame?: boolean; label: string; run: () => Promise<void> };
    const queue: Task[] = [
      {
        label: "LOADING 3D KATANA MODEL...",
        run: () => fetchUrlWithProgress(MODEL_URL, "high", () => {}),
      },
      {
        label: "LOADING PORTRAIT ASSETS...",
        run: () => fetchUrlWithProgress(HERO_PORTRAIT_URL, "high", () => {}),
      },
      {
        label: "LOADING PORTRAIT ASSETS...",
        run: () => fetchUrlWithProgress(PROFILE_3D_URL, "high", () => {}),
      },
      ...orderedFrameIds
        .filter((id) => id !== 0)
        .map((id) => ({
          isFrame: true,
          label: "LOADING HERO FRAMES",
          run: async () => {
            await fetchFrameBlob(id, "high");
          },
        })),
    ];

    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const workerCount = conn?.saveData ? 4 : 10;

    let cursor = 0;
    const workers = Array.from({ length: workerCount }, async () => {
      while (cursor < queue.length) {
        const task = queue[cursor++];
        await task.run();
        completed++;
        if (task.isFrame) {
          framesLoaded++;
          report(`LOADING HERO FRAMES (${framesLoaded}/${HERO_FRAME_COUNT})...`);
        } else {
          report(task.label);
        }
      }
    });

    await Promise.all(workers);
    onProgress(100, "READY");
  })();

  return tier0Promise;
}

export function startTier1BackgroundPreload(): void {
  if (backgroundFillStarted || typeof window === "undefined") return;
  backgroundFillStarted = true;

  // Warm 3D Katana scene chunk + GLB immediately (covers reloads where Tier 0 is skipped)
  void import("@/components/ui/KatanaScene");
  void fetchUrlWithProgress(MODEL_URL, "high", () => {});

  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const concurrency = conn?.saveData ? 2 : 6;

  const remaining: number[] = [];
  for (let i = 0; i < HERO_FRAME_COUNT; i++) {
    if (!blobBank.has(i)) remaining.push(i);
  }

  let cursor = 0;
  const runWorkers = () => {
    for (let w = 0; w < concurrency; w++) {
      (async () => {
        while (cursor < remaining.length) {
          const idx = remaining[cursor++];
          await fetchFrameBlob(idx, "low");
        }
      })();
    }
  };

  if ("requestIdleCallback" in window) {
    (window as Window & { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(
      runWorkers
    );
  } else {
    setTimeout(runWorkers, 50);
  }
}
