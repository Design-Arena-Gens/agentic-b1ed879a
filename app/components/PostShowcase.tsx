'use client';

import { useEffect, useState } from 'react';
import type { AgentPost } from '@/types/agent';

type PostShowcaseProps = {
  data: AgentPost | null;
  context: { topic: string; platforms: string[] } | null;
  onVariantChange: (content: string) => void;
};

export const PostShowcase = ({ data, context, onVariantChange }: PostShowcaseProps) => {
  const [activeTab, setActiveTab] = useState<'primary' | 'alt1' | 'alt2'>('primary');
  const [toast, setToast] = useState<string | null>(null);

  const tabContent = data
    ? {
        primary: data.primary,
        alt1: data.alternates[0],
        alt2: data.alternates[1],
      }[activeTab]
    : null;

  useEffect(() => {
    if (tabContent) {
      onVariantChange(tabContent);
    }
  }, [tabContent, onVariantChange]);

  if (!data) {
    return (
      <section className="gradient-border">
        <div className="inner" style={{ minHeight: '300px', display: 'grid', placeItems: 'center' }}>
          <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            <strong>Awaiting your first prompt.</strong>
            <p>Generate a post to inspect agent output, alternate riffs, and delivery metrics.</p>
          </div>
        </div>
      </section>
    );
  }

  const handleCopy = async () => {
    if (!tabContent) return;
    await navigator.clipboard.writeText(tabContent);
    setToast('Copied to clipboard');
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <section className="gradient-border">
      <div className="inner">
        <div className="badge">Agent Output</div>
        <h2 className="section-title">Ready-to-post copy</h2>
        {context && (
          <p className="section-description">
            Topic: <strong>{context.topic}</strong> · Platforms: {context.platforms.join(', ')}
          </p>
        )}

        <div className="tab-list" style={{ marginBottom: '1.25rem' }}>
          <button
            type="button"
            className={`tab-button ${activeTab === 'primary' ? 'active' : ''}`}
            onClick={() => setActiveTab('primary')}
          >
            Primary drop
          </button>
          <button
            type="button"
            className={`tab-button ${activeTab === 'alt1' ? 'active' : ''}`}
            onClick={() => setActiveTab('alt1')}
          >
            Remix 1
          </button>
          <button
            type="button"
            className={`tab-button ${activeTab === 'alt2' ? 'active' : ''}`}
            onClick={() => setActiveTab('alt2')}
          >
            Remix 2
          </button>
        </div>

        <div className="agent-output">
          <pre style={{ margin: 0, fontFamily: 'inherit', fontSize: '0.95rem' }}>{tabContent}</pre>
        </div>

        <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1.2rem', flexWrap: 'wrap' }}>
          <button className="primary-button" type="button" onClick={handleCopy}>
            Copy to clipboard
          </button>
        </div>

        <div style={{ marginTop: '2rem', display: 'grid', gap: '1.5rem' }}>
          <div>
            <h3 style={{ marginBottom: '0.6rem' }}>Agent outline</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.5rem' }}>
              {data.outline.map((item, index) => (
                <li key={index} style={{ color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--text)', marginRight: '0.4rem' }}>#{index + 1}</strong>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="metrics-grid">
            <div className="metric-card">
              <span>Resonance forecast</span>
              <strong>{data.metrics.resonance}%</strong>
            </div>
            <div className="metric-card">
              <span>Clarity score</span>
              <strong>{data.metrics.clarity}%</strong>
            </div>
            <div className="metric-card">
              <span>Virality pulse</span>
              <strong>{data.metrics.virality}%</strong>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div className="toast success">
          <strong>{toast}</strong>
          <button type="button" onClick={() => setToast(null)}>
            Close
          </button>
        </div>
      )}
    </section>
  );
};
