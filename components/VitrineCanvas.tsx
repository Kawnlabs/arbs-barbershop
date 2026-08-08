'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function VitrineCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        precision: 'mediump',
      });
    } catch (e) {
      canvas.style.display = 'none';
      return;
    }

    let w = canvas.clientWidth || window.innerWidth;
    let h = canvas.clientHeight || window.innerHeight;

    // Limit pixel ratio to 1.25 for buttery smooth 60fps performance on all GPUs
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
    camera.position.set(0, 0, 6.6);

    const CHAMP = new THREE.Color(0xc8a97e);

    const isMobile = window.innerWidth <= 760;
    const isFine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---- Gold Dust motes (Optimized particle count) ---- */
    const D = isMobile ? 700 : 1800;
    const dpos = new Float32Array(D * 3);
    const dsiz = new Float32Array(D);
    const doff = new Float32Array(D);

    for (let k = 0; k < D; k++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.pow(Math.random(), 0.55) * 5.4;
      dpos[k * 3] = Math.cos(a) * r;
      dpos[k * 3 + 1] = (Math.random() - 0.5) * 8.2;
      dpos[k * 3 + 2] = Math.sin(a) * r - 1;
      dsiz[k] = 0.011 + Math.random() * 0.048;
      doff[k] = Math.random() * 10;
    }

    const dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
    dg.setAttribute('aSize', new THREE.BufferAttribute(dsiz, 1));
    dg.setAttribute('aOff', new THREE.BufferAttribute(doff, 1));

    const dustMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uT: { value: 0 }, uA: { value: CHAMP } },
      vertexShader: `
        precision mediump float;
        attribute float aSize;
        attribute float aOff;
        uniform float uT;
        varying float vF;
        void main() {
          vec3 p = position;
          p.y += sin(uT*0.25 + aOff)*0.35;
          p.x += sin(uT*0.18 + aOff*1.7)*0.22;
          vec4 mv = modelViewMatrix*vec4(p,1.0);
          vF = 0.30 + 0.70*smoothstep(3.4, -0.6, abs(p.x)*1.15);
          gl_PointSize = aSize * 580.0 / -mv.z;
          gl_Position = projectionMatrix*mv;
        }
      `,
      fragmentShader: `
        precision mediump float;
        uniform vec3 uA;
        varying float vF;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if(d > 0.5) discard;
          float a = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(uA, a*a*vF*0.8);
        }
      `,
    });

    const dust = new THREE.Points(dg, dustMat);
    scene.add(dust);

    /* ---- Light shafts ---- */
    const beamMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: { uA: { value: CHAMP } },
      vertexShader: `
        precision mediump float;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }
      `,
      fragmentShader: `
        precision mediump float;
        uniform vec3 uA;
        varying vec2 vUv;
        void main() {
          float hgt = smoothstep(0.0,0.45,vUv.y)*smoothstep(1.0,0.55,vUv.y);
          float wid = smoothstep(0.0,0.5,vUv.x)*smoothstep(1.0,0.5,vUv.x);
          gl_FragColor = vec4(uA, hgt*wid*0.12);
        }
      `,
    });

    const beams = new THREE.Group();
    [-1.8, 0.4, 2.1].forEach((bx, bi) => {
      const b = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 10), beamMat);
      b.position.set(bx, 0, -2.4 - bi * 0.4);
      b.rotation.z = 0.17 - bi * 0.13;
      beams.add(b);
    });
    scene.add(beams);

    const updateLayout = () => {
      const mob = window.innerWidth <= 760;
      beams.position.x = mob ? 0 : 1.2;
      dust.position.x = mob ? 0 : 0.7;
      camera.position.z = mob ? 7.8 : 6.6;
    };
    updateLayout();

    let resizeTimer: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        w = canvas.clientWidth;
        h = canvas.clientHeight;
        if (!w || !h) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        updateLayout();
      }, 100);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    let mx = 0;
    let my = 0;
    let cx = 0;
    let cy = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    if (isFine) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    const clock = new THREE.Clock();
    let visible = true;
    let reqId: number;

    const heroEl = document.querySelector('.hero');
    let observer: IntersectionObserver | null = null;

    if (heroEl) {
      observer = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
        },
        { threshold: 0 }
      );
      observer.observe(heroEl);
    }

    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      cx = lerp(cx, mx, 0.045);
      cy = lerp(cy, my, 0.045);

      dustMat.uniforms.uT.value = t;
      dust.rotation.y = t * 0.045 + cx * 0.28;
      dust.rotation.x = -cy * 0.06;
      beams.rotation.y = cx * 0.1;
      camera.position.y = -cy * 0.3;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    if (isReduced) {
      renderFrame();
    } else {
      const animate = () => {
        reqId = requestAnimationFrame(animate);
        if (visible) renderFrame();
      };
      reqId = requestAnimationFrame(animate);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (isFine) window.removeEventListener('mousemove', handleMouseMove);
      if (observer) observer.disconnect();
      cancelAnimationFrame(reqId);
      dg.dispose();
      dustMat.dispose();
      beamMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas id="vitrine" ref={canvasRef} className="vitrine-canvas" />;
}
