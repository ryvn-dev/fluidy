'use client'

import { useEditorStore, PrimitiveType, TransformMode } from '@/store/editorStore'
import Icon, { IconName } from './Icon'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

const PRIMITIVES: { type: PrimitiveType; label: string; icon: IconName }[] = [
  { type: 'box',      label: 'Box',      icon: 'Box'      },
  { type: 'sphere',   label: 'Sphere',   icon: 'Sphere'   },
  { type: 'cylinder', label: 'Cylinder', icon: 'Cylinder' },
  { type: 'cone',     label: 'Cone',     icon: 'Cone'     },
  { type: 'torus',    label: 'Torus',    icon: 'Torus'    },
  { type: 'plane',    label: 'Plane',    icon: 'Plane'    },
]

const TRANSFORM_MODES: { mode: TransformMode; label: string; key: string; icon: IconName }[] = [
  { mode: 'select',    label: 'Select', key: 'V', icon: 'Select'    },
  { mode: 'translate', label: 'Move',   key: 'G', icon: 'Move'      },
  { mode: 'rotate',    label: 'Rotate', key: 'R', icon: 'Rotate'    },
  { mode: 'scale',     label: 'Scale',  key: 'S', icon: 'Scale'     },
]

interface ToolbarProps {
  onImport: () => void
  onExport: () => void
  onClear: () => void
}

export default function Toolbar({ onImport, onExport, onClear }: ToolbarProps) {
  const { addObject, transformMode, setTransformMode, undo, redo } = useEditorStore()

  return (
    <TooltipProvider delayDuration={400}>
      <div className="flex items-center gap-2 px-3 h-11 bg-[var(--color-surface)] border-b border-[var(--color-border)] select-none shrink-0">
        {/* Brand */}
        <span className="text-indigo-400 font-bold text-base tracking-tight mr-1">fluidy</span>
        <Separator orientation="vertical" className="h-5 bg-[var(--color-border)]" />

        {/* Transform mode */}
        <div className="flex items-center gap-0.5">
          {TRANSFORM_MODES.map(({ mode, label, key, icon }) => (
            <Tooltip key={mode}>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setTransformMode(mode)}
                  className={`flex items-center gap-1.5 px-2 h-7 text-xs font-medium transition-colors ${
                    transformMode === mode
                      ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                      : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-3)] hover:text-[var(--color-text)]'
                  }`}
                >
                  <Icon name={icon} size={13} />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="text-[11px] font-mono text-[var(--color-text-dim)]">{key}</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="bg-[var(--color-surface-2)] border-[var(--color-border)] text-[var(--color-text)] text-xs">
                {label} <kbd className="ml-1 font-mono opacity-60">{key}</kbd>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>

        <Separator orientation="vertical" className="h-5 bg-[var(--color-border)]" />

        {/* Undo / Redo */}
        <div className="flex items-center gap-0.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="sm" onClick={undo}
                className="flex items-center gap-1.5 px-2 h-7 text-xs font-medium text-[var(--color-text-muted)] hover:bg-[var(--color-surface-3)] hover:text-[var(--color-text)]">
                <Icon name="Undo" size={13} />
                <span>Undo</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="bg-[var(--color-surface-2)] border-[var(--color-border)] text-[var(--color-text)] text-xs">
              Undo <kbd className="ml-1 font-mono opacity-60">⌘Z</kbd>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="sm" onClick={redo}
                className="flex items-center gap-1.5 px-2 h-7 text-xs font-medium text-[var(--color-text-muted)] hover:bg-[var(--color-surface-3)] hover:text-[var(--color-text)]">
                <Icon name="Redo" size={13} />
                <span>Redo</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="bg-[var(--color-surface-2)] border-[var(--color-border)] text-[var(--color-text)] text-xs">
              Redo <kbd className="ml-1 font-mono opacity-60">⌘⇧Z</kbd>
            </TooltipContent>
          </Tooltip>
        </div>

        <Separator orientation="vertical" className="h-5 bg-[var(--color-border)]" />

        {/* Add primitives */}
        <div className="flex items-center gap-0.5">
          <span className="panel-label uppercase tracking-wider mr-1">Add</span>
          {PRIMITIVES.map(({ type, label, icon }) => (
            <Tooltip key={type}>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => addObject(type)}
                  className="flex items-center gap-1.5 px-2 h-7 text-xs text-[var(--color-text-muted)] hover:bg-indigo-600/20 hover:text-indigo-300 border border-transparent hover:border-indigo-500/30 transition-colors"
                >
                  <Icon name={icon} size={13} />
                  <span className="hidden md:inline">{label}</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="bg-[var(--color-surface-2)] border-[var(--color-border)] text-[var(--color-text)] text-xs">
                Add {label}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>

        <div className="flex-1" />

        {/* File ops */}
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="sm"
            onClick={onImport}
            className="flex items-center gap-1.5 h-7 px-3 text-xs text-[var(--color-text-muted)] bg-transparent border-[var(--color-border-2)] hover:bg-[var(--color-surface-3)] hover:border-indigo-500/40 hover:text-[var(--color-text)]"
          >
            <Icon name="Upload" size={13} />
            Import
          </Button>
          <Button
            size="sm"
            onClick={onExport}
            className="flex items-center gap-1.5 h-7 px-3 text-xs bg-indigo-600 hover:bg-indigo-500 text-white"
          >
            <Icon name="Download" size={13} />
            Export GLB
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="flex items-center gap-1.5 h-7 px-2 text-xs text-red-400 hover:bg-[var(--color-danger-muted)] hover:text-red-300"
          >
            <Icon name="Trash" size={13} />
            Clear
          </Button>
        </div>
      </div>
    </TooltipProvider>
  )
}
