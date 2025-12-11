"use client"

import { useEffect, useState } from "react"
import { AlertTriangle } from "lucide-react"

export default function SecurityWarningPage() {
  const [glitch, setGlitch] = useState(false)
  const [flicker, setFlicker] = useState(false)

  useEffect(() => {
    // Random glitch effect
    const glitchInterval = setInterval(
      () => {
        setGlitch(true)
        setTimeout(() => setGlitch(false), 100)
      },
      3000 + Math.random() * 2000,
    )

    // Flickering text effect
    const flickerInterval = setInterval(
      () => {
        setFlicker(true)
        setTimeout(() => setFlicker(false), 150)
      },
      5000 + Math.random() * 3000,
    )

    return () => {
      clearInterval(glitchInterval)
      clearInterval(flickerInterval)
    }
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Scanlines overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 255, 255, 0.1) 2px, rgba(255, 255, 255, 0.1) 4px)",
          }}
        />
      </div>

      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="h-full w-full animate-pulse"
          style={{
            backgroundImage:
              "linear-gradient(rgba(220, 38, 38, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(220, 38, 38, 0.1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Red vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial from-transparent via-transparent to-red-950/50" />

      {/* Scrolling code background */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="animate-scroll-up font-mono text-xs text-red-500">
          {Array.from({ length: 50 }).map((_, i) => (
            <div key={i} className="whitespace-nowrap">
              {`[${new Date().toISOString()}] SECURITY_ALERT: Suspicious activity detected on network 192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)} | STATUS: ${i % 3 === 0 ? "COMPROMISED" : "SCANNING"} | THREAT_LEVEL: ${["LOW", "MEDIUM", "HIGH", "CRITICAL"][Math.floor(Math.random() * 4)]}`}
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-20 flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl space-y-8">
          {/* Warning icon */}
          <div className="flex justify-center">
            <div
              className={`relative ${glitch ? "animate-glitch" : ""}`}
              style={{
                filter: glitch ? "hue-rotate(90deg)" : "none",
              }}
            >
              <AlertTriangle
                className="h-32 w-32 text-red-600 drop-shadow-[0_0_25px_rgba(220,38,38,0.8)]"
                strokeWidth={1.5}
              />
              {/* Glitch layers */}
              {glitch && (
                <>
                  <AlertTriangle
                    className="absolute left-1 top-0 h-32 w-32 text-cyan-500 opacity-70"
                    strokeWidth={1.5}
                  />
                  <AlertTriangle
                    className="absolute -left-1 top-0 h-32 w-32 text-yellow-500 opacity-70"
                    strokeWidth={1.5}
                  />
                </>
              )}
            </div>
          </div>

          {/* Main title */}
          <div className="space-y-4 text-center">
            <h1
              className={`font-mono text-4xl font-bold tracking-wider text-red-500 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)] md:text-6xl ${
                flicker ? "animate-flicker" : ""
              }`}
            >
              ⚠️ ALERTE SÉCURITÉ
            </h1>
            <p className="font-mono text-xl text-red-400 md:text-2xl">
              Et comme ceci, votre poste aurait pu être compromis
            </p>
          </div>

          {/* Warning box */}
          <div className="border-2 border-red-600 bg-red-950/30 p-6 shadow-[0_0_30px_rgba(220,38,38,0.3)] backdrop-blur-sm md:p-8">
            <div className="space-y-6 text-red-100">
              <p className="text-balance text-lg leading-relaxed">
                Vous venez d'accéder à un lien dangereusement similaire au site officiel, mais faux :
              </p>

              <div className="space-y-2 rounded bg-black/50 p-4 font-mono text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-red-500">❌</span>
                  <span className="font-bold text-red-400">wooclap.vercel.app</span>
                </div>
                <div className="text-center text-red-300">au lieu de</div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="font-bold text-green-400">wooclap.com</span>
                </div>
              </div>

              <div className="space-y-4 border-l-4 border-red-600 pl-4">
                <p className="text-balance leading-relaxed">
                  Dans le cadre de cet exercice de sensibilisation, aucune action malveillante n'a été réalisée. Mais
                  dans une situation réelle — et si tel avait été mon objectif —{" "}
                  <span className="font-bold text-red-400">votre poste serait infecté à l'heure actuelle.</span>
                </p>

                <p className="text-balance leading-relaxed">
                  C'est précisément ainsi que commencent les attaques qui compromettent :
                </p>

                <ul className="space-y-2 pl-6">
                  <li className="text-red-300">• données professionnelles,</li>
                  <li className="text-red-300">• identifiants d'accès,</li>
                  <li className="text-red-300">• réseaux internes,</li>
                  <li className="text-red-300">• infrastructures complètes.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Attack type section */}
          <div className="border border-red-600/50 bg-black/50 p-6 backdrop-blur-sm md:p-8">
            <h2 className="mb-4 flex items-center gap-3 font-mono text-2xl font-bold text-red-500">
              🎭 Le type d'attaque que vous avez subi (simulation) : Typosquatting
            </h2>

            <div className="space-y-4 text-red-100">
              <p className="text-balance leading-relaxed">Un domaine trompeur est créé pour :</p>

              <ul className="space-y-2 pl-6">
                <li className="text-red-300">• voler vos données,</li>
                <li className="text-red-300">• vous faire saisir vos identifiants,</li>
                <li className="text-red-300">• installer un malware,</li>
                <li className="text-red-300">• contourner les protections de l'entreprise.</li>
              </ul>

              <p className="font-bold text-red-400">
                Cette simulation montre à quel point un simple clic peut suffire.
              </p>
            </div>
          </div>

          {/* Best practices section */}
          <div className="border border-green-600/50 bg-green-950/20 p-6 backdrop-blur-sm md:p-8">
            <h2 className="mb-4 flex items-center gap-3 font-mono text-2xl font-bold text-green-500">
              ✔️ Ce que vous DEVIEZ faire
            </h2>

            <div className="space-y-6 text-green-100">
              <p className="text-balance leading-relaxed">Avant d'ouvrir un lien :</p>

              <div className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-bold text-green-400">Vérifier le domaine exact</h3>
                  <p className="text-sm text-green-200">Regarder la fin du domaine : ...com vs ...vercel.app</p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-green-400">Analyser le lien</h3>
                  <p className="text-sm text-green-200">
                    Outils recommandés : VirusTotal, URLScan, ou solutions internes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer warning */}
          <div className="text-center">
            <p className="font-mono text-sm text-red-400/70">[ EXERCICE DE SENSIBILISATION À LA CYBERSÉCURITÉ ]</p>
            <p className="mt-2 font-mono text-xs text-red-500/50">Cette page est uniquement à des fins éducatives</p>
          </div>
        </div>
      </div>
    </div>
  )
}
