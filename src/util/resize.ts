export function resizeHandler (ctx: TContext, logicWidth: number, logicHeight: number) {
  const scaleFactor = Math.min(
    window.innerWidth / logicWidth,
    window.innerHeight / logicHeight
  );
  const newWidth = Math.ceil(logicWidth * scaleFactor);
  const newHeight = Math.ceil(logicHeight * scaleFactor);

  ctx.app.renderer.resize(newWidth, newHeight);
}