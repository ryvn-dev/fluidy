import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'fluidy — Web 3D Modeling',
  description: 'A beginner-friendly web-based 3D modeling tool. Create game assets, social media content, and product visualizations in your browser.',
}

const FEATURES = [
  {
    icon: '⬜',
    title: 'Primitive CSG Modeler',
    desc: 'Combine cubes, spheres, and cylinders with boolean operations to build anything.',
  },
  {
    icon: '🎨',
    title: 'PBR Material Editor',
    desc: 'Full metalness/roughness/color control. What you see is what you get.',
  },
  {
    icon: '↓',
    title: 'GLB Export',
    desc: 'Export to industry-standard GLB. Works in Unity, Unreal, web, and AR instantly.',
  },
  {
    icon: '↑',
    title: 'Import Existing Models',
    desc: 'Load GLB, GLTF, or OBJ files and continue editing in the browser.',
  },
  {
    icon: '↻',
    title: 'Non-Destructive Undo',
    desc: '50-step undo history so you can experiment freely.',
  },
  {
    icon: '⚡',
    title: 'Zero Install',
    desc: 'Runs entirely in the browser. No GPU required. Works on any device.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0d0d1f] text-white flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-[#2a2a4a]">
        <span className="text-indigo-400 font-bold text-xl tracking-tight">fluidy</span>
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-500 bg-[#1e1e3a] px-2 py-1 rounded-full border border-[#3a3a5a]">
            Phase 1 MVP
          </span>
          <Link
            href="/editor"
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium transition-colors"
          >
            Open Editor
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-6 pt-24 pb-16 gap-6">
        <div className="inline-flex items-center gap-2 text-xs text-indigo-400 bg-indigo-900/30 border border-indigo-500/30 px-3 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
          Now in development — Phase 1
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight leading-tight max-w-3xl">
          3D modeling,<br />
          <span className="text-indigo-400">without the pain</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
          Build 3D assets for games, social media, and the web — entirely in your browser.
          No Blender, no install, no learning curve.
        </p>
        <div className="flex items-center gap-3 mt-2">
          <Link
            href="/editor"
            className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 font-medium transition-colors"
          >
            Start Modeling →
          </Link>
          <a
            href="#features"
            className="px-6 py-3 rounded-lg border border-[#3a3a5a] text-gray-300 hover:border-indigo-500/50 hover:text-white transition-colors text-sm"
          >
            See Features
          </a>
        </div>
      </section>

      {/* Editor preview placeholder */}
      <section className="px-8 pb-16">
        <div className="max-w-5xl mx-auto rounded-2xl border border-[#2a2a4a] bg-[#12122a] aspect-video flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-transparent to-purple-900/20" />
          <div className="flex flex-col items-center gap-3 z-10">
            <div className="text-6xl">🎯</div>
            <p className="text-gray-400 text-sm">Open the editor to start building</p>
            <Link
              href="/editor"
              className="px-4 py-2 rounded-lg bg-indigo-600/80 hover:bg-indigo-500 text-sm transition-colors"
            >
              Launch Editor
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-8 pb-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-10">
            Everything you need,{' '}
            <span className="text-indigo-400">nothing you don&apos;t</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="p-5 rounded-xl bg-[#12122a] border border-[#2a2a4a] hover:border-indigo-500/40 transition-colors"
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold mb-1">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 pb-24">
        <div className="max-w-2xl mx-auto text-center p-10 rounded-2xl bg-gradient-to-br from-indigo-900/30 to-purple-900/20 border border-indigo-500/30">
          <h2 className="text-2xl font-bold mb-3">Ready to build something?</h2>
          <p className="text-gray-400 text-sm mb-6">
            Jump in and create your first 3D model in under 10 minutes.
          </p>
          <Link
            href="/editor"
            className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 font-medium transition-colors"
          >
            Open Editor — it&apos;s free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-[#2a2a4a] px-8 py-4 flex items-center justify-between text-xs text-gray-600">
        <span>fluidy — web 3D modeling</span>
        <span>Phase 1 MVP · Built with Next.js + Three.js</span>
      </footer>
    </div>
  )
}
