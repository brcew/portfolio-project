import { useEffect, useRef } from 'react';

function buildFacePointCloud(isMobile) {
  const pts = [];
  const mw = isMobile ? 150 : 180;
  const mh = isMobile ? 185 : 220;
  const mc = document.createElement('canvas');
  mc.width = mw;
  mc.height = mh;
  const mg = mc.getContext('2d');
  if (!mg) return pts;

  const lobe = (cx, cy, rx, ry, val, alpha) => {
    mg.save();
    mg.translate(cx, cy);
    mg.scale(rx, ry);
    const g = mg.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(${val},${val},${val},${alpha})`);
    g.addColorStop(1, `rgba(${val},${val},${val},0)`);
    mg.fillStyle = g;
    mg.beginPath();
    mg.arc(0, 0, 1, 0, Math.PI * 2);
    mg.fill();
    mg.restore();
  };

  if (isMobile) {
    mg.save();
    mg.beginPath();
    mg.moveTo(75, 18);
    mg.bezierCurveTo(104, 18, 114, 42, 112, 72);
    mg.bezierCurveTo(111, 98, 100, 118, 84, 128);
    mg.quadraticCurveTo(75, 133, 66, 128);
    mg.bezierCurveTo(50, 118, 39, 98, 38, 72);
    mg.bezierCurveTo(36, 42, 46, 18, 75, 18);
    mg.closePath();
    const headGrad = mg.createRadialGradient(75, 68, 8, 75, 72, 52);
    headGrad.addColorStop(0, 'rgba(110,110,110,0.92)');
    headGrad.addColorStop(0.7, 'rgba(75,75,75,0.88)');
    headGrad.addColorStop(1, 'rgba(30,30,30,0.75)');
    mg.fillStyle = headGrad;
    mg.fill();
    mg.restore();

    lobe(35, 74, 5.5, 12, 90, 0.8);
    lobe(115, 74, 5.5, 12, 90, 0.8);

    mg.save();
    mg.beginPath();
    mg.moveTo(61, 122);
    mg.lineTo(89, 122);
    mg.lineTo(95, 142);
    mg.bezierCurveTo(116, 148, 136, 160, 144, 180);
    mg.lineTo(6, 180);
    mg.bezierCurveTo(14, 160, 34, 148, 55, 142);
    mg.closePath();
    const neckGrad = mg.createLinearGradient(0, 122, 0, 180);
    neckGrad.addColorStop(0, 'rgba(65,65,65,0.82)');
    neckGrad.addColorStop(0.45, 'rgba(105,105,105,0.88)');
    neckGrad.addColorStop(1, 'rgba(25,25,25,0.0)');
    mg.fillStyle = neckGrad;
    mg.fill();
    mg.restore();

    lobe(75, 28, 36, 15, 155, 0.72);
    lobe(75, 48, 25, 11, 175, 0.6);

    mg.strokeStyle = 'rgba(245,245,245,0.95)';
    mg.lineWidth = 3.6;
    mg.lineCap = 'round';
    mg.beginPath();
    mg.moveTo(47, 61);
    mg.quadraticCurveTo(58, 56, 68, 60);
    mg.moveTo(82, 60);
    mg.quadraticCurveTo(92, 56, 103, 61);
    mg.stroke();

    mg.globalCompositeOperation = 'destination-out';
    lobe(58, 70, 10, 6.5, 255, 0.92);
    lobe(92, 70, 10, 6.5, 255, 0.92);
    mg.strokeStyle = 'rgba(255,255,255,0.9)';
    mg.lineWidth = 2.2;
    mg.beginPath();
    mg.moveTo(63, 105);
    mg.quadraticCurveTo(75, 107.5, 87, 105);
    mg.stroke();
    mg.globalCompositeOperation = 'source-over';

    lobe(58, 70, 4.0, 3.6, 255, 1.0);
    lobe(92, 70, 4.0, 3.6, 255, 1.0);
    lobe(52, 84, 11, 8, 175, 0.58);
    lobe(98, 84, 11, 8, 175, 0.58);
    lobe(75, 77, 4, 14, 240, 0.88);
    lobe(75, 91, 6.5, 4.8, 255, 0.95);
    lobe(75, 101, 10, 3.2, 225, 0.85);
    lobe(75, 109, 8.5, 3.2, 210, 0.8);
    lobe(75, 121, 11, 6, 220, 0.78);
  } else {
    mg.save();
    mg.beginPath();
    mg.moveTo(90, 22);
    mg.bezierCurveTo(124, 22, 136, 50, 134, 84);
    mg.bezierCurveTo(133, 114, 120, 138, 101, 150);
    mg.quadraticCurveTo(90, 156, 79, 150);
    mg.bezierCurveTo(60, 138, 47, 114, 46, 84);
    mg.bezierCurveTo(44, 50, 56, 22, 90, 22);
    mg.closePath();
    const headGrad = mg.createRadialGradient(90, 80, 10, 90, 84, 62);
    headGrad.addColorStop(0, 'rgba(110,110,110,0.92)');
    headGrad.addColorStop(0.7, 'rgba(75,75,75,0.88)');
    headGrad.addColorStop(1, 'rgba(30,30,30,0.75)');
    mg.fillStyle = headGrad;
    mg.fill();
    mg.restore();

    lobe(43, 88, 6, 14, 90, 0.8);
    lobe(137, 88, 6, 14, 90, 0.8);

    mg.save();
    mg.beginPath();
    mg.moveTo(73, 144);
    mg.lineTo(107, 144);
    mg.lineTo(113, 168);
    mg.bezierCurveTo(138, 174, 162, 188, 172, 214);
    mg.lineTo(8, 214);
    mg.bezierCurveTo(18, 188, 42, 174, 67, 168);
    mg.closePath();
    const neckGrad = mg.createLinearGradient(0, 144, 0, 214);
    neckGrad.addColorStop(0, 'rgba(65,65,65,0.82)');
    neckGrad.addColorStop(0.45, 'rgba(105,105,105,0.88)');
    neckGrad.addColorStop(1, 'rgba(25,25,25,0.0)');
    mg.fillStyle = neckGrad;
    mg.fill();
    mg.restore();

    lobe(90, 32, 42, 18, 155, 0.72);
    lobe(90, 56, 30, 13, 175, 0.6);
    mg.strokeStyle = 'rgba(245,245,245,0.95)';
    mg.lineWidth = 4.2;
    mg.lineCap = 'round';
    mg.beginPath();
    mg.moveTo(57, 72);
    mg.quadraticCurveTo(70, 66, 82, 71);
    mg.moveTo(98, 71);
    mg.quadraticCurveTo(110, 66, 123, 72);
    mg.stroke();

    mg.globalCompositeOperation = 'destination-out';
    lobe(70, 82, 12, 7.5, 255, 0.92);
    lobe(110, 82, 12, 7.5, 255, 0.92);
    mg.strokeStyle = 'rgba(255,255,255,0.9)';
    mg.lineWidth = 2.6;
    mg.beginPath();
    mg.moveTo(76, 124);
    mg.quadraticCurveTo(90, 127, 104, 124);
    mg.stroke();
    mg.globalCompositeOperation = 'source-over';

    lobe(70, 82, 4.6, 4.2, 255, 1.0);
    lobe(110, 82, 4.6, 4.2, 255, 1.0);
    lobe(62, 99, 14, 10, 175, 0.58);
    lobe(118, 99, 14, 10, 175, 0.58);
    lobe(90, 91, 4.5, 17, 240, 0.88);
    lobe(90, 107, 7.5, 5.5, 255, 0.95);
    lobe(90, 120, 12, 3.8, 225, 0.85);
    lobe(90, 129, 10, 3.8, 210, 0.8);
    lobe(90, 144, 13, 7, 220, 0.78);
  }

  const imgData = mg.getImageData(0, 0, mw, mh).data;
  const step = isMobile ? 2.1 : 1.95;
  let seed = isMobile ? 7 : 1;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const scaleFactor = isMobile ? 2.0 : 2.05;
  const zScale = isMobile ? 0.7 : 0.72;

  for (let gy = 4; gy < mh - 4; gy += step) {
    for (let gx = 4; gx < mw - 4; gx += step) {
      const jx = gx + (rand() - 0.5) * step * 0.75;
      const jy = gy + (rand() - 0.5) * step * 0.75;
      const px = Math.min(mw - 1, Math.max(0, Math.floor(jx)));
      const py = Math.min(mh - 1, Math.max(0, Math.floor(jy)));
      const idx = (py * mw + px) * 4;
      const a = imgData[idx + 3] / 255;
      if (a < 0.12) continue;
      const val = imgData[idx] / 255;
      pts.push({
        x: ((jx - mw / 2) / mh) * scaleFactor,
        y: (-(jy - mh * 0.48) / mh) * scaleFactor,
        z: (val - 0.28) * zScale,
        shade: Math.max(0.14, Math.min(1, Math.pow(val, 1.15) * 1.15)) * a,
        ambient: false,
        phase: rand() * Math.PI * 2,
      });
    }
  }

  const ambientCount = isMobile ? 140 : 240;
  for (let i = 0; i < ambientCount; i++) {
    const ang = rand() * Math.PI * 2;
    const rad = 0.72 + rand() * (isMobile ? 0.5 : 0.55);
    pts.push({
      x: Math.cos(ang) * rad,
      y: Math.sin(ang) * rad * 0.85 + 0.05,
      z: (rand() - 0.5) * (isMobile ? 0.5 : 0.6),
      shade: 0.35 + rand() * 0.5,
      ambient: true,
      phase: rand() * Math.PI * 2,
    });
  }

  return pts;
}

export default function ParticlePortrait({ containerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const bustCanvas = canvasRef.current;
    const heroSection = containerRef?.current;
    if (!bustCanvas || !heroSection) return;

    const bg = bustCanvas.getContext('2d');
    if (!bg) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isMobile = window.innerWidth < 768;
    let pts = buildFacePointCloud(isMobile);

    let W = isMobile ? 390 : 1280;
    let H = isMobile ? 844 : 800;
    let dpr = 1;
    const ptr = { x: 0, y: 0, inside: false, nx: 0, ny: 0 };
    const look = { yaw: 0, pitch: 0 };
    let rafId = 0;

    function resize() {
      const rect = heroSection.getBoundingClientRect();
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      bustCanvas.width = Math.round(W * dpr);
      bustCanvas.height = Math.round(H * dpr);

      const nextMobile = window.innerWidth < 768;
      if (nextMobile !== isMobile) {
        isMobile = nextMobile;
        pts = buildFacePointCloud(isMobile);
      }
    }

    const onPointerMove = (e) => {
      const rect = heroSection.getBoundingClientRect();
      ptr.x = e.clientX - rect.left;
      ptr.y = e.clientY - rect.top;
      ptr.nx = (ptr.x / W) * 2 - 1;
      ptr.ny = (ptr.y / H) * 2 - 1;
      ptr.inside = true;
    };

    const onPointerLeave = () => {
      ptr.inside = false;
    };

    heroSection.addEventListener('pointermove', onPointerMove);
    heroSection.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', resize);

    resize();

    let lastT = performance.now();
    const lime = [227, 234, 140];
    const lilac = [214, 198, 251];

    function frame(now) {
      if (!reduceMotion) {
        rafId = requestAnimationFrame(frame);
      }
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      const time = now / 1000;

      const targetYaw = ptr.inside && !reduceMotion ? ptr.nx * (isMobile ? 0.34 : 0.36) : 0;
      const targetPitch = ptr.inside && !reduceMotion ? ptr.ny * 0.16 : 0;
      const ease = reduceMotion ? 1 : 1 - Math.exp(-dt * 4);
      look.yaw += (targetYaw - look.yaw) * ease;
      look.pitch += (targetPitch - look.pitch) * ease;

      const cy = Math.cos(look.yaw);
      const sy = Math.sin(look.yaw);
      const cp = Math.cos(look.pitch);
      const sp = Math.sin(look.pitch);

      const scale = Math.min(W, H) * (isMobile ? 0.38 : 0.44);
      const cx = W * (isMobile ? 0.56 : 0.66);
      const cyPos = H * (isMobile ? 0.45 : 0.48);
      const camZ = 3.2;

      bg.setTransform(dpr, 0, 0, dpr, 0, 0);
      bg.clearRect(0, 0, W, H);
      bg.globalCompositeOperation = 'lighter';

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const px0 = p.ambient && !reduceMotion ? p.x + Math.sin(time * 0.7 + p.phase) * 0.04 : p.x;
        const py0 = p.ambient && !reduceMotion ? p.y + Math.cos(time * 0.6 + p.phase) * 0.04 : p.y;
        const x1 = px0 * cy - p.z * sy;
        const z1 = px0 * sy + p.z * cy;
        const y2 = py0 * cp - z1 * sp;
        const z2 = py0 * sp + z1 * cp;

        const persp = camZ / (camZ - z2);
        let sx = cx + x1 * scale * persp;
        let syPos = cyPos - y2 * scale * persp;

        let fadePush = 0;
        if (!isMobile && ptr.inside && !reduceMotion) {
          const dx = sx - ptr.x;
          const dy = syPos - ptr.y;
          const d = Math.hypot(dx, dy);
          if (d < 130 && d > 0.5) {
            const push = Math.exp(-(d * d) / 3800);
            const wave = 1 + 0.35 * Math.sin(d * 0.14 - time * 6.5);
            sx += (dx / d) * push * 26 * wave;
            syPos += (dy / d) * push * 26 * wave;
            fadePush = push * 0.5;
          }
        }

        const mix = 0.5 + 0.5 * Math.sin(time * 0.6 + p.y * 2.2 + p.x * (isMobile ? 1 : 1.1));
        const r = Math.round(lime[0] + (lilac[0] - lime[0]) * mix);
        const g = Math.round(lime[1] + (lilac[1] - lime[1]) * mix);
        const b = Math.round(lime[2] + (lilac[2] - lime[2]) * mix);

        const alpha = isMobile
          ? 0.22 + 0.74 * p.shade
          : Math.max(0.08, Math.min(0.95, (0.22 + 0.75 * p.shade) * (1 - fadePush)));
        const size = isMobile
          ? Math.max(1.5, (p.ambient ? 1.9 : 2.2) * persp)
          : Math.max(1.6, (p.ambient ? 2.1 : 2.5) * persp);

        bg.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(2)})`;
        bg.fillRect(sx - size * 0.5, syPos - size * 0.5, size, size);
      }
    }

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      heroSection.removeEventListener('pointermove', onPointerMove);
      heroSection.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', resize);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      id="particle-bust-canvas"
      className="absolute inset-0 w-full h-full z-10 md:cursor-crosshair"
      aria-label="Interactive 3D particle face portrait"
    />
  );
}
