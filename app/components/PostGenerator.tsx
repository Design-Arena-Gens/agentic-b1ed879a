'use client';

import { useState } from 'react';
import type { AgentPersona, AgentPost } from '@/types/agent';

const platformOptions = ['twitter', 'linkedin', 'mastodon', 'bluesky'];

type PostGeneratorProps = {
  persona: AgentPersona;
  onGenerated: (post: AgentPost, context: { topic: string; platforms: string[] }) => void;
};

export const PostGenerator = ({ persona, onGenerated }: PostGeneratorProps) => {
  const [topic, setTopic] = useState('AI onboarding funnels that convert');
  const [audience, setAudience] = useState('B2B startup founders');
  const [callToAction, setCallToAction] = useState('DM me “FUNNEL” for the swipe file.');
  const [format, setFormat] = useState<'thread' | 'short' | 'long'>('thread');
  const [platforms, setPlatforms] = useState<string[]>(['twitter', 'linkedin']);
  const [includeEmojis, setIncludeEmojis] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const togglePlatform = (platform: string) => {
    setPlatforms((prev) =>
      prev.includes(platform) ? prev.filter((item) => item !== platform) : [...prev, platform],
    );
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          persona,
          topic,
          audience,
          callToAction,
          format,
          platforms,
          includeEmojis,
        }),
      });

      if (!res.ok) {
        const payload = await res.json();
        throw new Error(payload.error || 'Failed to generate.');
      }

      const payload = await res.json();
      onGenerated(payload.result as AgentPost, { topic, platforms });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate content');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="gradient-border">
      <div className="inner">
        <div className="badge">Creative Engine</div>
        <h2 className="section-title">Generate multi-platform drops</h2>
        <p className="section-description">
          Feed the agent topics and it will architect hooks, posts, and guidance tuned to your persona.
        </p>

        <div className="card-grid">
          <label style={{ display: 'grid', gap: '0.4rem' }}>
            <span>What are we riffing on?</span>
            <input value={topic} onChange={(event) => setTopic(event.target.value)} />
          </label>

          <label style={{ display: 'grid', gap: '0.4rem' }}>
            <span>Who is this for?</span>
            <input value={audience} onChange={(event) => setAudience(event.target.value)} />
          </label>

          <label style={{ display: 'grid', gap: '0.4rem' }}>
            <span>Call to action</span>
            <input value={callToAction} onChange={(event) => setCallToAction(event.target.value)} />
          </label>

          <label style={{ display: 'grid', gap: '0.4rem' }}>
            <span>Format</span>
            <select value={format} onChange={(event) => setFormat(event.target.value as typeof format)}>
              <option value="short">Short punchy post</option>
              <option value="thread">Thread / carousel cadence</option>
              <option value="long">Long-form drop</option>
            </select>
          </label>

          <div>
            <span className="section-description" style={{ marginBottom: '0.5rem', display: 'block' }}>
              Target platforms
            </span>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {platformOptions.map((platform) => {
                const active = platforms.includes(platform);
                return (
                  <button
                    key={platform}
                    type="button"
                    onClick={() => togglePlatform(platform)}
                    className={active ? 'primary-button' : 'secondary-button'}
                    style={{ padding: '0.6rem 1.1rem' }}
                  >
                    {platform}
                  </button>
                );
              })}
            </div>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <input
              type="checkbox"
              checked={includeEmojis}
              onChange={(event) => setIncludeEmojis(event.target.checked)}
              style={{ width: 'auto', accentColor: '#38bdf8', cursor: 'pointer' }}
            />
            <span>Season with emojis</span>
          </label>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1.5rem' }}>
          <button className="primary-button" type="button" onClick={handleGenerate} disabled={loading}>
            {loading ? 'Synthesizing…' : 'Spin up post'}
          </button>
          <span className={`status-indicator ${loading ? 'offline' : 'online'}`}>
            Agent {loading ? 'busy calibrating' : 'ready'}
          </span>
        </div>

        {error && (
          <div className="toast error" style={{ position: 'relative', marginTop: '1.5rem' }}>
            <strong>Generation failed</strong>
            <span>{error}</span>
          </div>
        )}
      </div>
    </section>
  );
};
