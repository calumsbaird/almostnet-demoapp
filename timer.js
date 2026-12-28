export function format(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

if (typeof document !== "undefined") {
  const left = document.getElementById("left");
  let tick;
  document.getElementById("start").onclick = () => {
    clearInterval(tick);
    const end = Date.now() + document.getElementById("minutes").value * 60_000;
    tick = setInterval(() => {
      const seconds = Math.max(0, Math.round((end - Date.now()) / 1000));
      left.textContent = seconds ? format(seconds) : "Tea is ready";
      if (!seconds) clearInterval(tick);
    }, 250);
  };
}
