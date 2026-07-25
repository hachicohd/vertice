"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ReactLenis } from "@studio-freight/react-lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

 const WHATSAPP_NUMBER = "584120000000";

export default function Home() {
  const mainContainer = useRef<HTMLDivElement>(null);

  // Nav Refs
  const navRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Hero Section Refs
  const heroRef = useRef<HTMLElement>(null);
  const heroImgContainerRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroLinesRef = useRef<SVGSVGElement>(null);

  // Problem Section Refs
  const problemRef = useRef<HTMLElement>(null);
  const problemImgRef = useRef<HTMLImageElement>(null);
  const redFrameRef = useRef<HTMLDivElement>(null);
  const symptomsRef = useRef<HTMLUListElement>(null);

  // Diagnosis Section Refs
  const diagnosisRef = useRef<HTMLElement>(null);
  const diagLineProgress = useRef<HTMLDivElement>(null);

  // Alignment Section Refs
  const alignmentRef = useRef<HTMLElement>(null);
  const panel1Ref = useRef<HTMLDivElement>(null);
  const panel2Ref = useRef<HTMLDivElement>(null);
  const panel3Ref = useRef<HTMLDivElement>(null);

  // Final Section Refs
  const finalRef = useRef<HTMLElement>(null);
  const finalRedShapeRef = useRef<HTMLDivElement>(null);
  const finalImgRef = useRef<HTMLImageElement>(null);
  const finalTextRef = useRef<HTMLDivElement>(null);

  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Configuración de responsividad para GSAP
    let mm = gsap.matchMedia();

    // ================= ANIMACIONES GLOBALES (Aplican a todos) =================
    if (progressBarRef.current) {
      gsap.to(progressBarRef.current, {
        scaleX: 1, transformOrigin: "left center", ease: "none",
        scrollTrigger: { trigger: mainContainer.current, start: "top top", end: "bottom bottom", scrub: true }
      });
    }

    if (navRef.current) {
      gsap.to(navRef.current, {
        backgroundColor: "rgba(9, 9, 9, 0.8)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(229, 229, 227, 0.1)",
        scrollTrigger: { trigger: mainContainer.current, start: "100px top", end: "+=100", scrub: true }
      });
    }

    const tlHeroInit = gsap.timeline();
    if (heroImgRef.current) {
      tlHeroInit.fromTo(heroImgRef.current, { filter: "grayscale(100%)" }, { filter: "grayscale(30%)", duration: 1.5, ease: "power2.out" });
    }
    const lines = heroLinesRef.current?.querySelectorAll("line");
    if (lines && lines.length > 0) {
      tlHeroInit.fromTo(lines, { strokeDasharray: 1000, strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 2, stagger: 0.2, ease: "power3.out" }, "-=1");
    }
    if (heroTextRef.current?.children) {
      tlHeroInit.fromTo(heroTextRef.current.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out" }, "-=1.5");
    }

    if (diagLineProgress.current) {
      gsap.to(diagLineProgress.current, {
        height: "100%", ease: "none",
        scrollTrigger: { trigger: diagnosisRef.current, start: "top top", end: "bottom bottom", scrub: true }
      });
    }

    gsap.utils.toArray<HTMLElement>(".diag-block").forEach((block) => {
      gsap.to(block, {
        color: "#111111", opacity: 1,
        scrollTrigger: { trigger: block, start: "top center", end: "bottom center", toggleActions: "play reverse play reverse" }
      });
    });

    if (finalRef.current) {
      const tlFinal = gsap.timeline({ scrollTrigger: { trigger: finalRef.current, start: "top center", end: "bottom bottom", scrub: 1 } });
      if (finalRedShapeRef.current) tlFinal.fromTo(finalRedShapeRef.current, { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }, { clipPath: "polygon(0 0, 65% 0, 50% 100%, 0 100%)", ease: "none" }, 0);
      if (finalImgRef.current) tlFinal.to(finalImgRef.current, { filter: "grayscale(0%)" }, 0.2);
      if (finalTextRef.current) tlFinal.fromTo(finalTextRef.current, { opacity: 0, x: -50 }, { opacity: 1, x: 0 }, 0.3);
    }

    // ================= ANIMACIONES RESPONSIVAS =================
    mm.add({
      isDesktop: "(min-width: 768px)",
      isMobile: "(max-width: 767px)"
    }, (context) => {
      let { isDesktop } = context.conditions as { isDesktop: boolean; isMobile: boolean };

      // 1. Hero Scroll
      if (heroRef.current) {
        const tlHeroScroll = gsap.timeline({ scrollTrigger: { trigger: heroRef.current, start: "top top", end: "+=80%", scrub: 1, pin: true } });
        if (heroImgContainerRef.current) {
          tlHeroScroll.to(heroImgContainerRef.current, { 
            width: isDesktop ? "82vw" : "92vw", 
            height: isDesktop ? "80vh" : "65vh", 
            borderRadius: "8px", border: "1px solid #F22222", ease: "none" 
          }, 0);
        }
        if (heroImgRef.current) tlHeroScroll.to(heroImgRef.current, { filter: "grayscale(0%)", ease: "none" }, 0);
        if (heroTextRef.current) tlHeroScroll.to(heroTextRef.current, { y: isDesktop ? -50 : -20, ease: "none" }, 0);
      }

      // 2. Problem Section
      if (problemRef.current) {
        const tlProblem = gsap.timeline({ scrollTrigger: { trigger: problemRef.current, start: "top top", end: "+=150%", scrub: 1, pin: true } });
        if (problemImgRef.current) tlProblem.to(problemImgRef.current, { scale: 1.05, ease: "none" }, 0);
        if (redFrameRef.current) {
          tlProblem.fromTo(redFrameRef.current, 
            { y: "100vh", width: "10vw", height: "10vh", opacity: 0 }, 
            { y: "0", width: isDesktop ? "30vw" : "85vw", height: isDesktop ? "40vh" : "55vh", opacity: 1, ease: "power2.out" }, 0.2);
        }
        if (symptomsRef.current?.children) tlProblem.fromTo(symptomsRef.current.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.3 }, 0.5);
        if (redFrameRef.current) tlProblem.to(redFrameRef.current, { width: "100vw", height: "100vh", backgroundColor: "#F22222", ease: "power2.inOut" }, 1.5);
        if (symptomsRef.current) tlProblem.to(symptomsRef.current, { opacity: 0, duration: 0.2 }, 1.4);
      }

      // 3. Alignment Section (Horizontal en Desktop, Vertical en Móvil)
      if (alignmentRef.current) {
        const tlAlignment = gsap.timeline({ scrollTrigger: { trigger: alignmentRef.current, start: "center center", end: "+=100%", scrub: 1, pin: true } });
        
        // Fase 1: Expansión (x para PC, y para Móvil)
        if (panel1Ref.current) tlAlignment.to(panel1Ref.current, isDesktop ? { x: "-20vw", ease: "power1.inOut" } : { y: "-15vh", ease: "power1.inOut" }, 0);
        if (panel3Ref.current) tlAlignment.to(panel3Ref.current, isDesktop ? { x: "20vw", ease: "power1.inOut" } : { y: "15vh", ease: "power1.inOut" }, 0);
        
        tlAlignment.to(".alignment-text", { opacity: 1, y: 0, stagger: 0.2, ease: "power1.out" }, 0.2);
        
        // Fase 2: Contracción
        if (panel1Ref.current) tlAlignment.to(panel1Ref.current, isDesktop ? { x: "0vw", ease: "power1.inOut" } : { y: "0vh", ease: "power1.inOut" }, 1);
        if (panel3Ref.current) tlAlignment.to(panel3Ref.current, isDesktop ? { x: "0vw", ease: "power1.inOut" } : { y: "0vh", ease: "power1.inOut" }, 1);
        
        const panels = [panel1Ref.current, panel2Ref.current, panel3Ref.current].filter(Boolean) as HTMLElement[];
        if (panels.length > 0) tlAlignment.to(panels, { borderRadius: "16px", scale: isDesktop ? 0.9 : 0.95, ease: "power2.inOut" }, 1.5);
      }
    });

  }, { scope: mainContainer });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    setTimeout(() => setFormState("success"), 1500);
  };

  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2 }}>
      
      <nav ref={navRef} className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 transition-all duration-300">
        <div className="font-sans font-bold text-base sm:text-lg tracking-tight text-white">Vértice Advisory.</div>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-white">
          <a href="#proceso" className="hover:text-main-red transition-colors">Proceso</a>
          <a href="#entregables" className="hover:text-main-red transition-colors">Entregables</a>
          <a href="#aplicar" className="hover:text-main-red transition-colors">Aplicar</a>
        </div>
        <a href="#aplicar" className="bg-main-red text-white text-[10px] sm:text-xs uppercase font-bold py-2 px-3 sm:px-4 hover:bg-dark-red transition-colors">
          Solicitar evaluación
        </a>
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10">
          <div ref={progressBarRef} className="h-full bg-main-red scale-x-0 w-full"></div>
        </div>
      </nav>

      <main ref={mainContainer} className="font-sans selection:bg-main-red/30 selection:text-white bg-carbon text-white">
        
        {/* SECTION 1: HERO */}
        <section ref={heroRef} className="relative h-[100svh] w-full flex items-center justify-center bg-carbon overflow-hidden">
          <div ref={heroImgContainerRef} className="absolute top-0 left-0 w-full h-full flex items-center justify-center overflow-hidden">
            <Image ref={heroImgRef} src="/01-estructura-direccion.webp" alt="Estructura" fill sizes="100vw" className="object-cover" priority />
            <div className="absolute inset-0 bg-carbon/60"></div>
            <svg ref={heroLinesRef} className="absolute inset-0 w-full h-full pointer-events-none stroke-main-red opacity-60" fill="none" strokeWidth="1">
              <line x1="20%" y1="0" x2="20%" y2="100%" />
              <line x1="0" y1="60%" x2="100%" y2="60%" />
              <line x1="80%" y1="0" x2="80%" y2="100%" />
            </svg>
          </div>
          <div className="relative z-10 w-full max-w-6xl px-4 sm:px-6 flex flex-col justify-center h-full pt-16 md:pt-20 pointer-events-none">
            <div ref={heroTextRef} className="max-w-3xl pointer-events-auto">
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-cement block mb-4 md:mb-6">01 / Estructura — Consultoría Estratégica B2B</span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold leading-[1.05] tracking-tight mb-6 md:mb-8 text-balance">
                Toda empresa crece.<br/>No toda empresa crece<br/><span className="text-main-red">con dirección.</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-light-grey mb-8 md:mb-10 max-w-xl font-light text-pretty">
                Ayudamos a equipos B2B a identificar qué está frenando su siguiente etapa y convertirlo en una ruta clara de decisiones.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <a href="#aplicar" className="w-full sm:w-auto text-center bg-main-red hover:bg-dark-red text-white font-medium py-3 px-6 transition-colors inline-flex justify-center items-center gap-2 group">
                  Solicitar evaluación <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: PROBLEM */}
        <section ref={problemRef} className="relative h-[100svh] w-full bg-carbon overflow-hidden flex items-center justify-center">
          <Image ref={problemImgRef} src="/02-espacio-decision.webp" alt="Problema" fill sizes="100vw" className="object-cover opacity-50" />
          <div className="absolute top-16 left-6 md:top-20 md:left-10 z-10 pr-6">
            <span className="font-mono text-[10px] sm:text-xs text-cement tracking-widest uppercase block mb-2">02 / El Problema</span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold max-w-2xl leading-tight text-balance">
              Cuando todo parece prioritario, nada recibe verdadera dirección.
            </h2>
          </div>
          <div ref={redFrameRef} className="absolute z-20 border-2 border-main-red flex flex-col items-center justify-center p-4 sm:p-8 bg-carbon/80 backdrop-blur-sm">
             <ul ref={symptomsRef} className="text-center font-mono text-xs sm:text-sm md:text-base space-y-4 md:space-y-6">
                <li>[ Demasiadas prioridades abiertas ]</li>
                <li>[ Una oferta difícil de explicar ]</li>
                <li>[ Decisiones sin un sistema compartido ]</li>
             </ul>
          </div>
        </section>

        {/* SECTION 3: DIAGNOSIS */}
        <section ref={diagnosisRef} id="proceso" className="relative bg-warm-white text-carbon flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 h-[40vh] md:h-screen md:sticky top-0 overflow-hidden relative">
            <Image src="/03-diagnostico-ejecutivo.webp" alt="Diagnóstico" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="w-full md:w-1/2 py-16 px-6 md:py-32 md:px-20 relative">
            <div className="absolute top-0 left-6 md:left-12 bottom-0 w-[1px] bg-cement/30">
               <div ref={diagLineProgress} className="w-full bg-main-red h-0"></div>
            </div>
            
            <div className="pl-6 md:pl-10">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-tight mb-12 md:mb-16 text-balance">
                Antes de recomendar, entendemos qué ocurre.
              </h2>
              <div className="space-y-16 md:space-y-32">
                <div className="diag-block opacity-40 transition-colors duration-500">
                  <span className="font-mono text-[10px] md:text-xs uppercase mb-2 block text-main-red">01 / Realidad</span>
                  <p className="text-lg sm:text-xl md:text-2xl font-medium text-pretty">Qué está ocurriendo hoy, cómo opera el equipo y qué decisiones están produciendo fricción.</p>
                </div>
                <div className="diag-block opacity-40 transition-colors duration-500">
                  <span className="font-mono text-[10px] md:text-xs uppercase mb-2 block text-main-red">02 / Impacto</span>
                  <p className="text-lg sm:text-xl md:text-2xl font-medium text-pretty">Qué está costando mantener la situación actual y qué oportunidades están quedando bloqueadas.</p>
                </div>
                <div className="diag-block opacity-40 transition-colors duration-500">
                  <span className="font-mono text-[10px] md:text-xs uppercase mb-2 block text-main-red">03 / Prioridad</span>
                  <p className="text-lg sm:text-xl md:text-2xl font-medium text-pretty">Qué decisión debe resolverse primero para desbloquear el siguiente nivel.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: EL SERVICIO (SPRINT) */}
        <section className="bg-carbon text-warm-white py-20 md:py-32 px-4 sm:px-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#A7A7A7_1px,transparent_1px),linear-gradient(90deg,#A7A7A7_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          <div className="max-w-6xl mx-auto relative z-10 text-center mb-16 md:mb-24">
            <span className="font-mono text-main-red text-[10px] md:text-xs uppercase tracking-widest mb-4 block">Sprint de Dirección Estratégica</span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight max-w-3xl mx-auto text-balance">
              Cuatro semanas para convertir complejidad en una ruta ejecutable.
            </h2>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10 border-t border-white/10 pt-10">
            {[
              { num: "01", title: "Diagnosticar", desc: "Comprendemos la situación actual, los objetivos y obstáculos." },
              { num: "02", title: "Priorizar", desc: "Definimos qué debe resolverse primero y qué debe esperar." },
              { num: "03", title: "Diseñar", desc: "Convertimos la dirección en decisiones, responsables y plazos." },
              { num: "04", title: "Activar", desc: "Entregamos una ruta de 90 días y acompañamos la ejecución." }
            ].map((fase) => (
              <div key={fase.num} className="group relative pt-2 md:pt-4 text-center sm:text-left">
                <div className="font-mono text-3xl md:text-4xl text-white/20 mb-3 md:mb-4">{fase.num}</div>
                <h3 className="text-lg md:text-xl font-medium mb-2 md:mb-3">{fase.title}</h3>
                <p className="text-sm text-cement">{fase.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: ALIGNMENT */}
        <section ref={alignmentRef} className="h-[100svh] bg-carbon overflow-hidden flex flex-col justify-center relative">
          <div className="absolute top-16 left-6 md:top-20 md:left-10 z-20 text-warm-white max-w-xl pr-6">
             <h2 className="text-3xl md:text-5xl font-semibold leading-tight text-balance">
               Una estrategia solo sirve cuando el equipo puede ejecutarla.
             </h2>
          </div>
          {/* Contenedor adaptativo: flex-col en móvil, flex-row en desktop */}
          <div className="flex flex-col md:flex-row w-full h-[65vh] md:h-[60vh] absolute top-[60%] md:top-1/2 -translate-y-1/2 px-4 md:px-0 gap-2">
            <div ref={panel1Ref} className="w-full h-1/3 md:w-1/3 md:h-full relative overflow-hidden rounded-md md:rounded-none">
               <div className="absolute inset-0 bg-[url('/04-alineacion-estrategica.webp')] bg-cover bg-[position:center_0%] md:bg-[position:0%_center] opacity-80"></div>
               <div className="alignment-text opacity-0 absolute bottom-4 left-4 md:bottom-10 md:left-10 text-white z-10 translate-y-6 md:translate-y-10">
                 <h4 className="font-mono text-main-red text-[10px] md:text-sm mb-1 md:mb-2">DIRECCIÓN</h4>
                 <p className="text-xs md:text-sm">Cambios necesarios y por qué.</p>
               </div>
            </div>
            <div ref={panel2Ref} className="w-full h-1/3 md:w-1/3 md:h-full relative overflow-hidden rounded-md md:rounded-none">
               <div className="absolute inset-0 bg-[url('/04-alineacion-estrategica.webp')] bg-cover bg-[position:center_50%] md:bg-[position:50%_center] opacity-80"></div>
               <div className="alignment-text opacity-0 absolute bottom-4 left-4 md:bottom-10 md:left-10 text-white z-10 translate-y-6 md:translate-y-10">
                 <h4 className="font-mono text-main-red text-[10px] md:text-sm mb-1 md:mb-2">PRIORIDADES</h4>
                 <p className="text-xs md:text-sm">Secuencia concreta de acciones.</p>
               </div>
            </div>
            <div ref={panel3Ref} className="w-full h-1/3 md:w-1/3 md:h-full relative overflow-hidden rounded-md md:rounded-none">
               <div className="absolute inset-0 bg-[url('/04-alineacion-estrategica.webp')] bg-cover bg-[position:center_100%] md:bg-[position:100%_center] opacity-80"></div>
               <div className="alignment-text opacity-0 absolute bottom-4 left-4 md:bottom-10 md:left-10 text-white z-10 translate-y-6 md:translate-y-10">
                 <h4 className="font-mono text-main-red text-[10px] md:text-sm mb-1 md:mb-2">SEGUIMIENTO</h4>
                 <p className="text-xs md:text-sm">Indicadores para sostener el avance.</p>
               </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: ENTREGABLES */}
        <section id="entregables" className="bg-warm-white text-carbon py-20 md:py-32 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mb-12 md:mb-16 text-balance">
              Claridad que no termina en una conversación.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {[
                { id: "DOC-01", title: "Diagnóstico Ejecutivo" },
                { id: "DOC-02", title: "Mapa del Problema Principal" },
                { id: "DOC-03", title: "Definición de Prioridades" },
                { id: "DOC-04", title: "Plan de Acción de 90 Días" },
                { id: "DOC-05", title: "Matriz de Responsables" },
                { id: "DOC-06", title: "Sistema de Seguimiento" }
              ].map((doc) => (
                <div key={doc.id} className="group border border-cement/30 bg-white p-6 transition-all hover:border-main-red hover:-translate-y-1">
                  <span className="font-mono text-[10px] md:text-xs text-cement mb-4 md:mb-6 block">{doc.id} / ESTADO: ACTIVO</span>
                  <h3 className="font-medium text-base md:text-lg">{doc.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: PARA QUIÉN ES */}
        <section className="bg-carbon text-warm-white py-20 md:py-32 px-4 sm:px-6 relative overflow-hidden">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <h3 className="text-xl md:text-2xl font-medium mb-6 md:mb-8">Es una intervención adecuada cuando…</h3>
              <ul className="space-y-3 md:space-y-4 text-sm md:text-base text-light-grey">
                <li className="flex gap-3"><span className="text-main-red">+</span> La empresa crece sin prioridades claras.</li>
                <li className="flex gap-3"><span className="text-main-red">+</span> Áreas persiguen objetivos contradictorios.</li>
                <li className="flex gap-3"><span className="text-main-red">+</span> El equipo necesita una ruta compartida.</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-medium mb-6 md:mb-8 text-cement">No es adecuado cuando…</h3>
              <ul className="space-y-3 md:space-y-4 text-sm md:text-base text-cement/70">
                <li className="flex gap-3"><span className="text-cement">-</span> Se busca una fórmula rápida sin participar.</li>
                <li className="flex gap-3"><span className="text-cement">-</span> No hay disposición para compartir información.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 8 & 9: PROCESO & FORMULARIO */}
        <section id="aplicar" className="bg-warm-white text-carbon py-20 md:py-32 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold mb-10 md:mb-12 tracking-tight text-balance">
                Empezamos por comprender, no por presentar soluciones.
              </h2>
              <div className="space-y-6 md:space-y-8 relative">
                <div className="absolute top-4 bottom-4 left-[15px] w-[1px] bg-cement/30"></div>
                {[
                  { n: "1", title: "Solicitud", desc: "Breve evaluación inicial." },
                  { n: "2", title: "Revisión", desc: "Analizamos si existe encaje estratégico." },
                  { n: "3", title: "Conversación", desc: "Llamada para profundizar en el problema." },
                  { n: "4", title: "Propuesta", desc: "Definimos el siguiente paso y condiciones." }
                ].map((step) => (
                  <div key={step.n} className="flex gap-4 md:gap-6 relative z-10">
                    <div className="w-8 h-8 rounded-full bg-warm-white border border-main-red flex items-center justify-center font-mono text-[10px] md:text-xs text-main-red font-bold shrink-0">{step.n}</div>
                    <div>
                      <h4 className="font-bold text-base md:text-lg">{step.title}</h4>
                      <p className="text-sm md:text-base text-soft-black/80">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-6 sm:p-8 md:p-12 border border-cement/20 shadow-sm w-full">
              {formState === "success" ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 md:py-20">
                   <h3 className="text-xl md:text-2xl font-bold text-main-red mb-2">✓ Recibimos tu evaluación</h3>
                   <p className="text-sm md:text-base text-cement">Te contactaremos pronto.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6 md:space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    <input required placeholder="Nombre completo" type="text" className="w-full text-sm md:text-base border-b border-cement/30 pb-2 focus:border-main-red outline-none bg-transparent" />
                    <input required placeholder="Correo" type="email" className="w-full text-sm md:text-base border-b border-cement/30 pb-2 focus:border-main-red outline-none bg-transparent" />
                    <input required placeholder="Empresa" type="text" className="w-full text-sm md:text-base border-b border-cement/30 pb-2 focus:border-main-red outline-none bg-transparent" />
                    <input required placeholder="Cargo" type="text" className="w-full text-sm md:text-base border-b border-cement/30 pb-2 focus:border-main-red outline-none bg-transparent" />
                  </div>
                  <textarea required placeholder="Principal desafío" rows={3} className="w-full text-sm md:text-base border-b border-cement/30 pb-2 focus:border-main-red outline-none bg-transparent resize-none"></textarea>
                  <button disabled={formState === "loading"} type="submit" className="w-full bg-carbon text-white py-3 md:py-4 font-bold uppercase tracking-widest text-[10px] md:text-sm hover:bg-main-red transition-colors mt-4">
                    {formState === "loading" ? "Enviando..." : "Enviar evaluación"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 10: FINAL CTA */}
        <section ref={finalRef} className="relative h-[80svh] w-full flex items-center bg-carbon overflow-hidden">
          <Image ref={finalImgRef} src="/05-direccion-en-accion.webp" alt="Final" fill sizes="100vw" className="object-cover opacity-60 filter grayscale" />
          <div ref={finalRedShapeRef} className="absolute inset-0 bg-main-red mix-blend-multiply opacity-90"></div>
          <div ref={finalTextRef} className="relative z-10 w-full max-w-4xl px-6 md:px-20 text-white">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-semibold leading-tight mb-8 md:mb-10 text-balance">
              La siguiente etapa no necesita más improvisación.
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <a href="#aplicar" className="w-full sm:w-auto text-center bg-white text-main-red font-bold py-3 md:py-4 px-6 md:px-8 uppercase tracking-widest text-[10px] md:text-sm">
                Solicitar evaluación
              </a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" className="w-full sm:w-auto text-center py-3 md:py-4 px-6 md:px-8 border border-white text-white font-medium uppercase tracking-widest text-[10px] md:text-sm hover:bg-white/10 transition-colors">
                WhatsApp
              </a>
            </div>
          </div>
        </section>

        <footer className="bg-carbon border-t border-white/10 py-12 md:py-16 px-4 md:px-6 text-cement text-center text-[10px] md:text-xs">
          <p>© {new Date().getFullYear()} Vértice Advisory. Consultoría Estratégica B2B.</p>
        </footer>

      </main>
    </ReactLenis>
  );
}