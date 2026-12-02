import html2canvas from "html2canvas";

const NOT_IN_PICTURE = ["pt-mark", "pt-remove", "pt-check"];


async function draw(element, scale) {
    let clipping = []
    for (let parent = element.parentElement; parent !== null && parent !== document.body; parent = parent.parentElement) {
        if (window.getComputedStyle(parent).overflow !== "visible") {
            clipping.push([parent, parent.style.overflow])
            parent.style.overflow = "visible"
        }
    }
    try {
        return await html2canvas(element, {
            backgroundColor: "#ffffff",
            scale,
            windowWidth: Math.max(document.documentElement.clientWidth, element.scrollWidth + 100),
            onclone: (page, copy) => {
                copy.classList.add("pt-picture");
                copy.querySelectorAll(NOT_IN_PICTURE.map((name) => "." + name).join(", "))
                    .forEach((part) => { part.style.visibility = "hidden"; });
            },
        });
    } finally {
        clipping.forEach(([parent, overflow]) => { parent.style.overflow = overflow })
    }
}

function trim(canvas, margin) {
    const context = typeof canvas.getContext === "function" ? canvas.getContext("2d") : null
    if (!context || typeof context.getImageData !== "function" || canvas.width === 0 || canvas.height === 0) {
        return canvas
    }
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height)
    let left = canvas.width, top = canvas.height, right = -1, bottom = -1
    for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
            const i = (y * canvas.width + x) * 4
            if (data[i] < 245 || data[i + 1] < 245 || data[i + 2] < 245) {
                if (x < left) left = x
                if (x > right) right = x
                if (y < top) top = y
                if (y > bottom) bottom = y
            }
        }
    }
    if (right < 0) {
        return canvas
    }
    const cut = window.document.createElement("canvas")
    cut.width = right - left + 1 + 2 * margin
    cut.height = bottom - top + 1 + 2 * margin
    const cutContext = cut.getContext("2d")
    cutContext.fillStyle = "#ffffff"
    cutContext.fillRect(0, 0, cut.width, cut.height)
    cutContext.drawImage(canvas, left, top, right - left + 1, bottom - top + 1, margin, margin, right - left + 1, bottom - top + 1)
    return cut
}

function stack(top, bottom, gap) {
    const canvas = window.document.createElement("canvas")
    canvas.width = Math.max(top.width, bottom.width)
    canvas.height = top.height + gap + bottom.height
    const context = canvas.getContext("2d")
    context.fillStyle = "#ffffff"
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(top, 0, 0)
    context.drawImage(bottom, 0, top.height + gap)
    return canvas
}

export async function saveAsImage(element, fileName, above = null) {
    const scale = window.devicePixelRatio || 1
    const zoom = Number(element.dataset && element.dataset.zoom) || 1
    let canvas = trim(await draw(element, scale / zoom), Math.round(20 * scale))
    if (above !== null) {
        canvas = stack(trim(await draw(above, scale), Math.round(20 * scale)), canvas, 0)
    }
    const link = window.document.createElement("a");
    link.style = "display:none;";
    link.download = fileName;
    link.href = canvas.toDataURL("image/png", 1.0);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
