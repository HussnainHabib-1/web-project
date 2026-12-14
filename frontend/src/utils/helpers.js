export function openLandingSection(go, sectionId) {
  const scroll = () =>
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  if (location.hash !== "#landing" && location.hash !== "") {
    go("landing");
    window.setTimeout(scroll, 80);
  } else {
    scroll();
  }
}

export function downloadFile(filename, content) {
  const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function getStatusTone(status) {
  if (status.includes("Ready") || status === "Paid" || status === "Delivered") {
    return "green";
  }
  if (status === "Partial" || status === "Cutting") {
    return "amber";
  }
  if (status === "Cancelled" || status === "Unpaid") {
    return "red";
  }
  return "blue";
}
