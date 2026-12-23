import { LOGO_FONT } from "./techData";
export function drawLogo(ctx, shapes, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    const k = size / 32;
    ctx.scale(k, k);
    for (const s of shapes) {
        ctx.save();
        ctx.globalAlpha = s.o ?? 1;
        if (s.t === "p") {
            if (s.r180) {
                ctx.translate(16, 16);
                ctx.rotate(Math.PI);
                ctx.translate(-16, -16);
            }
            const path = new Path2D(s.d);
            if (s.f && s.f !== "none") {
                ctx.fillStyle = s.f;
                ctx.fill(path);
            }
            if (s.s) {
                ctx.strokeStyle = s.s;
                ctx.lineWidth = s.sw ?? 1;
                ctx.lineJoin = "round";
                ctx.lineCap = "round";
                ctx.stroke(path);
            }
        }
        else if (s.t === "c") {
            ctx.beginPath();
            ctx.arc(s.cx, s.cy, s.r, 0, Math.PI * 2);
            if (s.f && s.f !== "none") {
                ctx.fillStyle = s.f;
                ctx.fill();
            }
            if (s.s) {
                ctx.strokeStyle = s.s;
                ctx.lineWidth = s.sw ?? 1;
                ctx.stroke();
            }
        }
        else {
            ctx.font = `${s.w ?? 700} ${s.size}px ${LOGO_FONT}`;
            ctx.textAlign = s.a === "end" ? "right" : s.a === "middle" ? "center" : "left";
            ctx.textBaseline = "alphabetic";
            ctx.fillStyle = s.f;
            ctx.fillText(s.text, s.x, s.y);
        }
        ctx.restore();
    }
    ctx.restore();
}
