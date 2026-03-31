import Link from 'next/link'
import type { Metadata } from 'next'
import { Box, Layers, Download, Upload, History, Zap, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

export const metadata: Metadata = {
  title: 'fluidy — Web 3D Modeling',
  description: 'A beginner-friendly web-based 3D modeling tool. Create game assets, social media content, and product visualizations in your browser.',
}

const FEATURES = [
  {
    icon: Box,
    title: 'Primitive CSG Modeler',
    desc: 'Combine cubes, spheres, and cylinders with boolean operations to sculpt any shape.',
  },
  {
    icon: Layers,
    title: 'PBR Material Editor',
    desc: 'Full metalness, roughness, and color control. What you see is what you get.',
  },
  {
    icon: Download,
    title: 'GLB Export',
    desc: 'Export to industry-standard GLB. Drop it into Unity, Unreal, or any web scene.',
  },
  {
    icon: Upload,
    title: 'Import Existing Models',
    desc: 'Load GLB, GLTF, or OBJ files and continue editing right in the browser.',
  },
  {
    icon: History,
    title: 'Non-Destructive Undo',
    desc: '50-step undo history so you can experiment without fear.',
  },
  {
    icon: Zap,
    title: 'Zero Install',
    desc: 'Runs entirely in your browser. No GPU required. Works on any device.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0d0d1f] text-white flex flex-col overflow-x-hidden">
      {/* Nav */}
      <nav className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-14 border-b border-white/[0.06] backdrop-blur-sm sticky top-0 z-50 bg-[#0d0d1f]/80">
        <span className="text-indigo-400 font-bold text-xl tracking-tight">fluidy</span>
        <Button asChild size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-white h-8 px-4 text-sm">
          <Link href="/editor">Open Editor</Link>
        </Button>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-4 sm:px-6 pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 gap-6 sm:gap-8 relative">
        {/* Background glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[900px] h-[500px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.12) 0%, transparent 70%)',
          }}
        />

        <Badge variant="outline" className="border-indigo-500/20 bg-indigo-500/10 text-indigo-400 gap-2 z-10">
          <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
          Now in development
        </Badge>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] max-w-3xl z-10">
          3D modeling,
          <br />
          <span className="text-transparent bg-clip-text" style={{
            backgroundImage: 'linear-gradient(135deg, #818cf8 0%, #6366f1 50%, #a78bfa 100%)',
          }}>
            without the pain
          </span>
        </h1>

        <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed z-10">
          Build 3D assets for games, social media, and the web —
          entirely in your browser. No Blender, no install, no learning curve.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 mt-1 z-10 w-full sm:w-auto">
          <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-500 text-white px-7 gap-2 w-full sm:w-auto">
            <Link href="/editor">
              Start Modeling
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg"
            className="border-white/10 bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06] hover:text-white hover:border-indigo-500/40 px-7 w-full sm:w-auto">
            <a href="#features">See Features</a>
          </Button>
        </div>
      </section>

      {/* 3D Scene Preview */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
        <div className="max-w-5xl mx-auto rounded-2xl border border-white/[0.07] bg-[#080812] aspect-video overflow-hidden relative">

          {/* Perspective grid floor */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[65%]"
            style={{ perspective: '500px', perspectiveOrigin: '50% 0%' }}
          >
            <div
              className="absolute inset-0 origin-top"
              style={{
                transform: 'rotateX(72deg)',
                backgroundImage: [
                  'linear-gradient(rgba(99,102,241,0.18) 1px, transparent 1px)',
                  'linear-gradient(90deg, rgba(99,102,241,0.18) 1px, transparent 1px)',
                ].join(', '),
                backgroundSize: '64px 64px',
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)',
              }}
            />
          </div>

          {/* Floating wireframe objects */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 900 506" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            {/* Left: Wireframe cube */}
            <g transform="translate(160, 190)" opacity="0.6" stroke="#6366f1" strokeWidth="1.2">
              <rect x="-50" y="-50" width="100" height="100" />
              <line x1="-50" y1="-50" x2="-20" y2="-80" />
              <line x1="50"  y1="-50" x2="80"  y2="-80" />
              <line x1="-20" y1="-80" x2="80"  y2="-80" />
              <line x1="-20" y1="-80" x2="-20" y2="20"  />
              <line x1="50"  y1="-50" x2="80"  y2="-80" />
              <line x1="50"  y1="50"  x2="80"  y2="20"  />
              <line x1="80"  y1="-80" x2="80"  y2="20"  />
              <line x1="-20" y1="20"  x2="80"  y2="20"  />
            </g>

            {/* Center: Wireframe sphere rings */}
            <g transform="translate(450, 210)" opacity="0.55" stroke="#818cf8" strokeWidth="1">
              <ellipse cx="0" cy="0" rx="70" ry="70" />
              <ellipse cx="0" cy="0" rx="70" ry="25" />
              <ellipse cx="0" cy="0" rx="25" ry="70" transform="rotate(30)" />
              <line x1="-70" y1="0" x2="70" y2="0" strokeOpacity="0.4" />
              <line x1="0" y1="-70" x2="0" y2="70" strokeOpacity="0.4" />
            </g>

            {/* Right: Wireframe torus (simplified) */}
            <g transform="translate(750, 220)" opacity="0.5" stroke="#a78bfa" strokeWidth="1">
              <ellipse cx="0" cy="0" rx="65" ry="28" />
              <ellipse cx="0" cy="0" rx="65" ry="28" transform="rotate(36)" />
              <ellipse cx="0" cy="0" rx="65" ry="28" transform="rotate(72)" />
              <ellipse cx="0" cy="0" rx="65" ry="28" transform="rotate(108)" />
              <ellipse cx="0" cy="0" rx="65" ry="28" transform="rotate(144)" />
            </g>

            {/* Glow points */}
            <circle cx="160" cy="190" r="3" fill="#6366f1" opacity="0.6" />
            <circle cx="450" cy="210" r="3" fill="#818cf8" opacity="0.6" />
            <circle cx="750" cy="220" r="3" fill="#a78bfa" opacity="0.6" />
          </svg>

          {/* Center CTA */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Button asChild size="lg"
              className="bg-indigo-600/90 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/40 gap-2">
              <Link href="/editor">
                Open Editor
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">Capabilities</p>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Everything you need,{' '}
              <span className="text-indigo-400">nothing you don&apos;t</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {FEATURES.map((f) => {
              const IconComp = f.icon
              return (
                <Card
                  key={f.title}
                  className="group bg-white/[0.02] border-white/[0.06] hover:border-indigo-500/30 hover:bg-indigo-500/[0.04] transition-all duration-200"
                >
                  <CardHeader className="p-5 sm:p-6">
                    <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-3 group-hover:bg-indigo-500/20 transition-colors">
                      <IconComp className="text-indigo-400" size={18} />
                    </div>
                    <CardTitle className="text-sm sm:text-base text-[#e2e2f0]">{f.title}</CardTitle>
                    <CardDescription className="leading-relaxed">{f.desc}</CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
        <div className="max-w-2xl mx-auto text-center p-8 sm:p-10 lg:p-12 rounded-2xl relative overflow-hidden border border-indigo-500/20">
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(ellipse 100% 100% at 50% 120%, rgba(99,102,241,0.20) 0%, transparent 70%)',
          }} />
          <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 relative">Get started</p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 relative">Ready to build something?</h2>
          <p className="text-muted-foreground text-sm mb-8 relative leading-relaxed">
            Jump in and create your first 3D model in under 10 minutes.
            No account required.
          </p>
          <Button asChild size="lg" className="relative bg-indigo-600 hover:bg-indigo-500 text-white px-8 gap-2">
            <Link href="/editor">
              Open Editor — it&apos;s free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <Separator className="bg-white/[0.06]" />
      <footer className="mt-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="font-medium text-[#7a7a96]">fluidy</span>
        <span>Built with Three.js</span>
      </footer>
    </div>
  )
}
