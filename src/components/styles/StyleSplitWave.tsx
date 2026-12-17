import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { ExperiencesInteractive } from '../sections/ExperiencesInteractive';
import { FormationAscent } from '../sections/FormationAscent';
import { ProjectsHorizontal } from '../sections/ProjectsHorizontal';
import { SkillsVault } from '../sections/SkillsVault';
import { useLanguage } from '../../i18n/LanguageContext';

const PROFILE_LINKS = {
  email: 'loiczaercher1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/loïc-zaercher-a68292295',
  github: 'https://github.com/Akune122',
  tryhackme: 'https://tryhackme.com/p/akune.122',
};

export function StyleSplitWave() {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const footerCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress: footerScroll } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const cosmosScale = useTransform(footerScroll, [0, 1], [0.85, 1.05]);
  const cosmosOpacity = useTransform(footerScroll, [0, 0.85], [0.15, 1]);

  const speedRef = useRef(1);
  useEffect(() => {
    const found = t.hero.categories.find((c) => c.label === hoveredCat);
    speedRef.current = found ? found.speed : 1;
  }, [hoveredCat, t.hero.categories]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    interface Star {
      baseAngle: number;
      radiusRatio: number;
      armOffset: number;
      size: number;
      alpha: number;
      isBlue: boolean;
      speedFactor: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
    }

    const STAR_COUNT = 220;
    const stars: Star[] = Array.from({ length: STAR_COUNT }, (_, i) => {
      const arm = i % 3;
      const t = Math.pow(Math.random(), 0.75);
      const spiralAngle = t * Math.PI * 3.2 + (arm * Math.PI * 2) / 3;
      const scatter = (Math.random() - 0.5) * (0.45 + t * 0.65);
      return {
        baseAngle: spiralAngle + scatter,
        radiusRatio: 0.06 + t * 0.44,
        armOffset: (Math.random() - 0.5) * 28,
        size: Math.random() < 0.15 ? 1.8 : 0.7 + Math.random() * 1.1,
        alpha: 0.2 + Math.random() * 0.65,
        isBlue: Math.random() < 0.42,
        speedFactor: 0.6 + (1 - t) * 0.9,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
      };
    });

    let frameId: number;
    let time = 0;
    let currentSpeed = 1;
    let ripple = 0;
    const mouse = { x: -999, y: -999, inside: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.inside =
        mouse.x >= 0 &&
        mouse.x <= rect.width &&
        mouse.y >= 0 &&
        mouse.y <= rect.height;
    };

    const onClick = () => {
      if (mouse.inside) ripple = 1;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('click', onClick);

    const draw = () => {
      currentSpeed += (speedRef.current - currentSpeed) * 0.05;
      time += 0.0018 * currentSpeed;
      ripple *= 0.93;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.52;
      const cy = h * 0.5;
      const maxR = Math.min(w, h) * 0.85;

      const coreGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, maxR * 0.55);
      coreGlow.addColorStop(0, `rgba(45, 104, 255, ${(0.22 + ripple * 0.16).toFixed(3)})`);
      coreGlow.addColorStop(0.35, 'rgba(20, 50, 130, 0.08)');
      coreGlow.addColorStop(1, 'rgba(5, 6, 8, 0)');
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, w, h);

      for (const s of stars) {
        const angle = s.baseAngle + time * s.speedFactor;
        const r = s.radiusRatio * maxR + s.armOffset + ripple * 18;
        const targetX = cx + Math.cos(angle) * r;
        const targetY = cy + Math.sin(angle) * r * 0.72;

        if (s.x === 0 && s.y === 0) {
          s.x = targetX;
          s.y = targetY;
        }

        if (mouse.inside) {
          const dx = mouse.x - s.x;
          const dy = mouse.y - s.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150 && dist > 1) {
            const force = (1 - dist / 150) * 0.9;
            s.vx += (dx / dist) * force;
            s.vy += (dy / dist) * force;
          }
        }

        s.vx += (targetX - s.x) * 0.04;
        s.vy += (targetY - s.y) * 0.04;
        s.vx *= 0.86;
        s.vy *= 0.86;
        s.x += s.vx;
        s.y += s.vy;
      }

      if (mouse.inside) {
        for (let i = 0; i < stars.length; i++) {
          const a = stars[i];
          const dMouse = Math.hypot(mouse.x - a.x, mouse.y - a.y);
          if (dMouse < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(92, 142, 255, ${((1 - dMouse / 135) * 0.28).toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();

            for (let j = i + 1; j < stars.length; j++) {
              const b = stars[j];
              const dNodes = Math.hypot(a.x - b.x, a.y - b.y);
              if (dNodes < 75) {
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = `rgba(45, 104, 255, ${((1 - dNodes / 75) * 0.22).toFixed(3)})`;
                ctx.lineWidth = 0.6;
                ctx.stroke();
              }
            }
          }
        }
      }

      for (const s of stars) {
        const dMouse = mouse.inside ? Math.hypot(mouse.x - s.x, mouse.y - s.y) : 999;
        const boost = dMouse < 140 ? (1 - dMouse / 140) * 0.6 : 0;
        const alpha = Math.min(1, s.alpha + boost);

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size + boost * 1.2, 0, Math.PI * 2);
        ctx.fillStyle =
          s.isBlue || boost > 0.15
            ? `rgba(92, 142, 255, ${alpha.toFixed(3)})`
            : `rgba(244, 246, 250, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      frameId = requestAnimationFrame(draw);
    };

    frameId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('click', onClick);
    };
  }, []);

  // Footer cosmic starfield echoing the hero galaxy
  useEffect(() => {
    const canvas = footerCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stars = Array.from({ length: 140 }, () => ({
      angle: Math.random() * Math.PI * 2,
      rRatio: 0.08 + Math.random() * 0.48,
      size: 0.7 + Math.random() * 1.4,
      alpha: 0.18 + Math.random() * 0.65,
      isBlue: Math.random() < 0.45,
      speed: 0.0008 + Math.random() * 0.0012,
    }));

    let frameId: number;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.55;
      const maxR = Math.max(w, h) * 0.65;

      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, maxR * 0.65);
      glow.addColorStop(0, 'rgba(45, 104, 255, 0.20)');
      glow.addColorStop(0.45, 'rgba(20, 50, 130, 0.07)');
      glow.addColorStop(1, 'rgba(5, 6, 8, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      for (const s of stars) {
        s.angle += s.speed;
        const x = cx + Math.cos(s.angle) * s.rRatio * maxR;
        const y = cy + Math.sin(s.angle) * s.rRatio * maxR * 0.55;
        ctx.beginPath();
        ctx.arc(x, y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.isBlue
          ? `rgba(92, 142, 255, ${s.alpha.toFixed(2)})`
          : `rgba(244, 246, 250, ${s.alpha.toFixed(2)})`;
        ctx.fill();
      }

      frameId = requestAnimationFrame(draw);
    };

    frameId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="bg-[#06070A] text-[#F4F6FA]">
      {/* Hero Split Screen */}
      <section className="relative grid min-h-screen w-full grid-cols-1 overflow-hidden lg:grid-cols-12">
        <div className="relative z-10 flex flex-col justify-between px-6 py-10 sm:px-12 lg:col-span-5 lg:border-r lg:border-white/8">
          <div className="space-y-8">
            <div className="flex items-center justify-between font-mono text-xs tracking-widest text-[#7D8799] uppercase">
              <span>LZ.</span>
              <span className="text-[10px] text-[#5C8EFF]">
                {hoveredCat ? `→ ${hoveredCat}` : 'METZ · FR'}
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="pt-6 sm:pt-10"
            >
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white">
                Loïc ZAERCHER
              </h1>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#7D8799]">
                {t.hero.role}
              </p>
            </motion.div>
          </div>

          <nav className="my-12 flex flex-col items-start gap-2 lg:my-0 lg:pb-8">
            {t.hero.categories.map((item, idx) => {
              const isHovered = hoveredCat === item.label;
              return (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setHoveredCat(item.label)}
                  onMouseLeave={() => setHoveredCat(null)}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex w-full max-w-[260px] items-center justify-between rounded-lg px-3 py-2 -mx-3 text-lg text-[#A1AAB9] transition-all hover:bg-white/[0.03] hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`font-mono text-[11px] transition-colors ${
                        isHovered ? 'text-[#5C8EFF]' : 'text-[#555D6D]'
                      }`}
                    >
                      {item.id}
                    </span>
                    <span
                      className={`h-px bg-[#2D68FF] transition-all duration-300 ${
                        isHovered ? 'w-5' : 'w-0'
                      }`}
                    />
                    <span>{item.label}</span>
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 text-[#5C8EFF] transition-all duration-200 ${
                      isHovered
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 -translate-x-2'
                    }`}
                  />
                </motion.a>
              );
            })}
          </nav>

          <a
            href="#projets-split"
            className="inline-flex items-center gap-2 font-mono text-[11px] text-[#6E7787] transition-colors hover:text-[#5C8EFF]"
          >
            <span>{t.hero.scroll}</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>

        {/* Right: Interactive Galaxy / Tech Constellation */}
        <div className="relative hidden lg:block lg:col-span-7 bg-[#050608]">
          <canvas
            ref={canvasRef}
            className="h-full w-full block cursor-crosshair"
          />
          <div className="pointer-events-none absolute right-6 bottom-6 font-mono text-[10px] uppercase tracking-widest text-[#555D6D]">
            {t.hero.canvasHint}
          </div>
        </div>
      </section>

      {/* 01 — Projets : Défilement horizontal au scroll */}
      <ProjectsHorizontal />

      {/* 02 — Formation : Progression diagonale ascendante + ligne SVG */}
      <FormationAscent />

      {/* 03 — Expériences : Sélecteur interactif + détail dynamique */}
      <ExperiencesInteractive />

      {/* 04 — Compétences : Matrice filtrable + Certifications + Langues/Intérêts */}
      <SkillsVault />

      {/* 05 — Contact : Fermeture cosmique animée au scroll */}
      <footer
        id="contact-split"
        ref={footerRef}
        className="relative overflow-hidden border-t border-white/8 bg-[#050608] px-6 pt-32 pb-16 sm:px-12"
      >
        <motion.div
          style={{ scale: cosmosScale, opacity: cosmosOpacity }}
          className="pointer-events-none absolute inset-0"
        >
          <canvas ref={footerCanvasRef} className="h-full w-full block" />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#5C8EFF]">
                {t.contact.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
                {t.contact.heading}
              </h2>
              <p className="mt-4 max-w-md text-sm text-[#7D8799]">
                {t.contact.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-3 rounded-full border border-[#2D68FF]/60 bg-[#2D68FF]/15 px-6 py-4 font-mono text-xs text-white transition-all hover:bg-[#2D68FF] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{t.contact.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{PROFILE_LINKS.email}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-4 font-mono text-xs text-[#D1D7E3] transition-colors hover:border-white/30 hover:text-white"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          <div className="mt-20 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-white/8 pt-6 font-mono text-[11px] text-[#555D6D]">
            <span>© {new Date().getFullYear()} Loïc ZAERCHER</span>
            <div className="flex items-center gap-6">
              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE_LINKS.tryhackme}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                TryHackMe
              </a>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 text-[#5C8EFF] hover:text-white transition-colors cursor-pointer"
              >
                <span>{t.contact.top}</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
