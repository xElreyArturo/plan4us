"use strict";

async function loadRelease() {
  const button = document.getElementById("android-download");
  const version = document.getElementById("android-version");
  try {
    const response = await fetch("version.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Release metadata unavailable");
    const release = await response.json();
    if (!release.android?.available) return;
    const url = new URL(release.android.url);
    // The page never downloads an executable from an arbitrary metadata host.
    if (url.protocol !== "https:" || url.hostname !== "github.com") return;
    button.href = url.href;
    button.classList.remove("disabled");
    button.removeAttribute("aria-disabled");
    button.replaceChildren(document.createTextNode("Descargar para Android"));
    const arrow = document.createElement("span");
    arrow.textContent = "↓";
    arrow.setAttribute("aria-hidden", "true");
    button.append(arrow);
    const megabytes = (release.android.size_bytes / 1024 / 1024).toFixed(0);
    version.textContent = `Versión ${release.version} · Android · ${megabytes} MB`;
  } catch {
    version.textContent = "La descarga ofrece la última versión publicada. No se ha podido consultar su número de versión.";
  }
}

loadRelease();
