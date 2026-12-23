import React, { useEffect, useRef } from 'react';
import { usePointerFine, usePrefersReducedMotion } from '../hooks/usePointerFine';

const NODES = [
  { id: 'frontend', label: 'Frontend', rx: 0.54, ry: 0.16 },
  { id: 'api', label: 'API', rx: 0.62, ry: 0.52 },
  { id: 'database', label: 'Database', rx: 0.88, ry: 0.2 },
  { id: 'email', label: 'Email', rx: 0.86, ry: 0.82 },
];

const EDGES = [
  { from: 0, to: 1 },
  { from: 1, to: 2 },
  { from: 1, to: 3 },
  { from: 0, to: 2 },
  { from: 2, to: 3 },
];

const PACKET_SEEDS = [
  { edge: 0, t: 0.08, speed: 0.0042, dir: 1 },
  { edge: 0, t: 0.62, speed: 0.0034, dir: -1 },
  { edge: 1, t: 0.2, speed: 0.0039, dir: 1 },
  { edge: 1, t: 0.78, speed: 0.0031, dir: -1 },
  { edge: 2, t: 0.35, speed: 0.004, dir: 1 },
  { edge: 3, t: 0.5, speed: 0.0024, dir: 1 },
  { edge: 4, t: 0.15, speed: 0.0029, dir: -1 },
];

function getPalette() {
  const isDark = document.documentElement.classList.contains('dark');
  return isDark
    ? {
        nodeBg: 'rgba(13, 20, 36, 0.92)',
        nodeBorder: 'rgba(0, 229, 255, 0.38)',
        nodeActive: 'rgba(0, 229, 255, 0.9)',
        text: 'rgba(226, 232, 240, 0.88)',
        edge: 'rgba(148, 163, 184, 0.18)',
        edgeActive: 'rgba(0, 229, 255, 0.55)',
        packet: '#00E5FF',
        packetGlow: 'rgba(0, 229, 255, 0.24)',
        dot: 'rgba(0, 229, 255, 0.65)',
      }
    : {
        nodeBg: 'rgba(255, 255, 255, 0.9)',
        nodeBorder: 'rgba(14, 116, 144, 0.34)',
        nodeActive: 'rgba(14, 116, 144, 0.92)',
        text: 'rgba(11, 18, 32, 0.8)',
        edge: 'rgba(15, 23, 42, 0.12)',
        edgeActive: 'rgba(14, 116, 144, 0.5)',
        packet: '#0E7490',
        packetGlow: 'rgba(14, 116, 144, 0.2)',
        dot: 'rgba(14, 116, 144, 0.65)',
      };
}

const SystemMapCanvas = () => {
  const canvasRef = useRef(null);
  const isFine = usePointerFine();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let width = 0;
    let height = 0;
    let palette = getPalette();

    const pointer = { x: -9999, y: -9999, active: false };
    const offsets = NODES.map(() => ({ x: 0, y: 0 }));
    const packets = PACKET_SEEDS.map((p) => ({ ...p }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getNodePositions = () =>
      NODES.map((node, i) => ({
        ...node,
        x: node.rx * width + offsets[i].x,
        y: node.ry * height + offsets[i].y,
      }));

    const distToSegment = (px, py, x1, y1, x2, y2) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const lenSq = dx * dx + dy * dy || 1;
      let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
      t = Math.max(0, Math.min(1, t));
      return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
    };

    const drawFrame = (advance) => {
      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 768;

      // Update gentle pointer drift on fine pointers only
      for (let i = 0; i < NODES.length; i++) {
        let tx = 0;
        let ty = 0;
        if (isFine && pointer.active && !reduced) {
          const bx = NODES[i].rx * width;
          const by = NODES[i].ry * height;
          const dx = pointer.x - bx;
          const dy = pointer.y - by;
          const d = Math.hypot(dx, dy);
          if (d < 260 && d > 1) {
            const pull = (1 - d / 260) * 16;
            tx = (dx / d) * pull;
            ty = (dy / d) * pull;
          }
        }
        offsets[i].x += (tx - offsets[i].x) * 0.08;
        offsets[i].y += (ty - offsets[i].y) * 0.08;
      }

      const positions = getNodePositions();

      // Edges
      ctx.lineCap = 'round';
      EDGES.forEach((edge) => {
        const a = positions[edge.from];
        const b = positions[edge.to];
        const nearPointer =
          isFine && pointer.active && distToSegment(pointer.x, pointer.y, a.x, a.y, b.x, b.y) < 110;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = nearPointer ? palette.edgeActive : palette.edge;
        ctx.lineWidth = nearPointer ? 1.8 : 1.1;
        ctx.setLineDash([4, 6]);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Moving data packets
      if (!reduced) {
        packets.forEach((p) => {
          const edge = EDGES[p.edge];
          const a = positions[edge.from];
          const b = positions[edge.to];

          const nearEdge =
            isFine && pointer.active && distToSegment(pointer.x, pointer.y, a.x, a.y, b.x, b.y) < 120;

          if (advance) {
            const mult = nearEdge ? 1.6 : 1;
            p.t += p.speed * p.dir * mult;
            if (p.t > 1) p.t -= 1;
            if (p.t < 0) p.t += 1;
          }

          const x = a.x + (b.x - a.x) * p.t;
          const y = a.y + (b.y - a.y) * p.t;

          // Glow halo (cheap layered circle, no shadowBlur)
          ctx.beginPath();
          ctx.arc(x, y, nearEdge ? 10 : 7, 0, Math.PI * 2);
          ctx.fillStyle = palette.packetGlow;
          ctx.fill();

          // Core packet
          ctx.beginPath();
          ctx.arc(x, y, nearEdge ? 3.2 : 2.4, 0, Math.PI * 2);
          ctx.fillStyle = palette.packet;
          ctx.fill();
        });
      }

      // Nodes
      ctx.font = isMobile
        ? '500 10px "JetBrains Mono", monospace'
        : '500 11px "JetBrains Mono", monospace';
      ctx.textBaseline = 'middle';

      positions.forEach((node) => {
        // Hide system map labels on mobile; show minimal node dots only
        if (isMobile) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = palette.nodeBg;
          ctx.fill();
          ctx.strokeStyle = palette.nodeBorder;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = palette.dot;
          ctx.fill();
          return;
        }

        const labelW = ctx.measureText(node.label).width;
        const padX = 12;
        const pillW = labelW + padX * 2 + 12;
        const pillH = 30;
        const x = node.x - pillW / 2;
        const y = node.y - pillH / 2;
        const r = pillH / 2;

        const isHovered =
          isFine && pointer.active && Math.hypot(pointer.x - node.x, pointer.y - node.y) < 120;

        // Pill background
        ctx.beginPath();
        ctx.roundRect(x, y, pillW, pillH, r);
        ctx.fillStyle = palette.nodeBg;
        ctx.fill();
        ctx.strokeStyle = isHovered ? palette.nodeActive : palette.nodeBorder;
        ctx.lineWidth = isHovered ? 1.5 : 1;
        ctx.stroke();

        // Status dot
        ctx.beginPath();
        ctx.arc(x + padX + 2, node.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? palette.nodeActive : palette.dot;
        ctx.fill();

        // Label
        ctx.fillStyle = palette.text;
        ctx.fillText(node.label, x + padX + 10, node.y + 0.5);
      });
    };

    const loop = () => {
      if (!isVisible || !isTabVisible || reduced) {
        rafId = null;
        return;
      }
      drawFrame(true);
      rafId = requestAnimationFrame(loop);
    };

    const startIfReady = () => {
      if (rafId === null && isVisible && isTabVisible && !reduced) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    resize();
    drawFrame(false);
    startIfReady();

    // Pointer listeners on parent hero section (fine pointer only)
    const parent = canvas.parentElement;
    const onPointerMove = (e) => {
      if (!isFine || !parent) return;
      const rect = parent.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    if (parent && isFine) {
      parent.addEventListener('pointermove', onPointerMove, { passive: true });
      parent.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    // Pause when off screen
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          drawFrame(false);
          startIfReady();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    // Pause when tab hidden
    const onVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        startIfReady();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    // React to dark/light mode changes immediately
    const mo = new MutationObserver(() => {
      palette = getPalette();
      drawFrame(false);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const onResize = () => {
      resize();
      drawFrame(false);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      stopLoop();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      if (parent && isFine) {
        parent.removeEventListener('pointermove', onPointerMove);
        parent.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [isFine, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="system-map-mask absolute inset-0 w-full h-full pointer-events-none opacity-75 md:opacity-85"
    />
  );
};

export default SystemMapCanvas;
