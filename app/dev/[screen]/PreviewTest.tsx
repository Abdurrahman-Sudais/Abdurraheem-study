'use client'
import { useState } from 'react'
import { TestRunner } from '@/components/test/TestRunner'
import { saveTest, type StoredTest } from '@/lib/test-storage'
import { STUDENT_NAME } from '@/lib/brand'

export function PreviewTest({ fixture }: { fixture: StoredTest }) {
  // Seed localStorage before the runner mounts, exactly as /api/test/start + SetupForm would.
  const [ready] = useState(() => {
    if (typeof window !== 'undefined') saveTest(fixture)
    return true
  })
  return ready ? <TestRunner name={STUDENT_NAME} /> : null
}
