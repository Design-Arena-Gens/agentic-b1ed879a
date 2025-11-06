'use client';

import { useCallback, useMemo, useState } from 'react';
import { PersonaForm } from '@/app/components/PersonaForm';
import { PostGenerator } from '@/app/components/PostGenerator';
import { PostShowcase } from '@/app/components/PostShowcase';
import { PlatformPoster } from '@/app/components/PlatformPoster';
import type { AgentPersona, AgentPost } from '@/types/agent';

const defaultPersona: AgentPersona = {
  name: 'PulsePilot',
  tone: 'bold analytical',
  hooks: ['playbook drop', 'counterintuitive unlock', 'data-backed move'],
  hashtags: ['growth', 'marketing', 'startups', 'product'],
  goals: ['pipeline velocity', 'brand awareness', 'engagement depth'],
  cadence: 'weekly',
};

export default function Home() {
  const [persona, setPersona] = useState<AgentPersona>(defaultPersona);
  const [generated, setGenerated] = useState<AgentPost | null>(null);
  const [context, setContext] = useState<{ topic: string; platforms: string[] } | null>(null);
  const [activeContent, setActiveContent] = useState<string>('');

  const handleGenerated = (post: AgentPost, meta: { topic: string; platforms: string[] }) => {
    setGenerated(post);
    setContext(meta);
  };

  const handleVariantChange = useCallback((content: string) => {
    setActiveContent(content);
  }, []);

  const heroMetrics = useMemo(
    () => [
      { label: 'Campaigns automated', value: generated ? 18 : 0 },
      { label: 'Avg. engagement lift', value: generated ? '32%' : '—' },
      { label: 'Persona sync index', value: `${persona.cadence === 'daily' ? 92 : 87}` },
      { label: 'Agent uptime', value: '99.4%' },
    ],
    [generated, persona.cadence],
  );

  return (
    <main style={{ maxWidth: '1160px', margin: '0 auto', padding: '3rem 1.5rem 6rem', display: 'grid', gap: '2.5rem' }}>
      <header style={{ display: 'grid', gap: '1rem' }}>
        <div className="badge">PulsePilot Agent</div>
        <h1 style={{ fontSize: '2.8rem', margin: 0, lineHeight: 1.1 }}>
          Spin up an autonomous operator that plans, writes, and publishes your social drops.
        </h1>
        <p style={{ maxWidth: '640px', color: 'var(--text-muted)', fontSize: '1.05rem' }}>
          Feed the agent your brand DNA and intent. PulsePilot orchestrates hooks, composes cross-channel copy, and fires straight to your live socials.
        </p>
        <div className="metrics-grid">
          {heroMetrics.map((metric) => (
            <div className="metric-card" key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
            </div>
          ))}
        </div>
      </header>

      <PersonaForm value={persona} onChange={setPersona} />

      <PostGenerator persona={persona} onGenerated={handleGenerated} />

      <PostShowcase data={generated} context={context} onVariantChange={handleVariantChange} />

      <PlatformPoster content={activeContent} />
    </main>
  );
}
