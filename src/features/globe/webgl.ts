let support: boolean | undefined;

/** Also false when the browser could only render in slow software mode. */
export function supportsWebGL(): boolean {
  if (support === undefined) {
    const context = document
      .createElement('canvas')
      .getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    support = Boolean(context);
    context?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  return support;
}
