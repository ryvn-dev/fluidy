import type { Metadata } from 'next'
import EditorLayout from '@/components/editor/EditorLayout'

export const metadata: Metadata = {
  title: 'Editor — fluidy',
  description: 'Web-based 3D modeling editor',
}

export default function EditorPage() {
  return <EditorLayout />
}
