declare module "canvas-confetti" {
  interface ConfettiOptions {
    particleCount?: number;
    angle?: number;
    spread?: number;
    origin?: { x?: number; y?: number };
    colors?: string[];
  }

  interface ConfettiFn {
    (options?: ConfettiOptions): Promise<null> | null;
  }

  const confetti: ConfettiFn;
  export default confetti;
}
