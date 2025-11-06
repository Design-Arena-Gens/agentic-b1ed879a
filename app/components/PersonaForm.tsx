'use client';

import { useState } from 'react';
import type { AgentPersona } from '@/types/agent';

const presetVoices: Record<string, Partial<AgentPersona>> = {
  strategist: {
    tone: 'bold analytical',
    hooks: ['playbook drop', 'meta-analysis'],
    hashtags: ['growth', 'gtm', 'saas'],
    goals: ['pipeline velocity', 'brand equity'],
    cadence: 'weekly',
  },
  creator: {
    tone: 'high-energy storytelling',
    hooks: ['origin story', 'personal pivot'],
    hashtags: ['buildinpublic', 'creator', 'content'],
    goals: ['audience expansion', 'engagement depth'],
    cadence: 'daily',
  },
  operator: {
    tone: 'systems-first, gritty',
    hooks: ['process unlock', 'ops teardown'],
    hashtags: ['ops', 'automation', 'nocode'],
    goals: ['efficiency gains', 'retention'],
    cadence: 'weekly',
  },
};

export type PersonaFormProps = {
  value: AgentPersona;
  onChange: (persona: AgentPersona) => void;
};

export const PersonaForm = ({ value, onChange }: PersonaFormProps) => {
  const [selectedPreset, setSelectedPreset] = useState('strategist');

  const handlePreset = (presetKey: string) => {
    setSelectedPreset(presetKey);
    const preset = presetVoices[presetKey];
    onChange({
      ...value,
      ...preset,
    } as AgentPersona);
  };

  return (
    <section className="gradient-border">
      <div className="inner">
        <div className="badge">Agent Persona</div>
        <h2 className="section-title">Calibrate your voice</h2>
        <p className="section-description">
          Define how the agent shows up. Adjust tone, hooks, and campaign objectives to match your brand.
        </p>

        <div className="tab-list" role="tablist">
          {Object.entries(presetVoices).map(([key, preset]) => (
            <button
              key={key}
              type="button"
              className={`tab-button ${selectedPreset === key ? 'active' : ''}`}
              onClick={() => handlePreset(key)}
            >
              {preset.tone?.split(' ')[0] ?? 'Persona'}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gap: '1.2rem', marginTop: '1.5rem' }}>
          <label style={{ display: 'grid', gap: '0.4rem' }}>
            <span>Persona codename</span>
            <input
              value={value.name}
              onChange={(event) =>
                onChange({ ...value, name: event.target.value || 'PulsePilot' })
              }
              placeholder="PulsePilot"
            />
          </label>

          <label style={{ display: 'grid', gap: '0.4rem' }}>
            <span>Voice & tone</span>
            <input
              value={value.tone}
              onChange={(event) => onChange({ ...value, tone: event.target.value })}
              placeholder="Bold, data-backed, candid"
            />
          </label>

          <label style={{ display: 'grid', gap: '0.4rem' }}>
            <span>Signature hooks (comma separated)</span>
            <input
              value={value.hooks.join(', ')}
              onChange={(event) =>
                onChange({ ...value, hooks: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })
              }
              placeholder="Playbook drop, Counter-intuitive insight, Behind-the-scenes"
            />
          </label>

          <label style={{ display: 'grid', gap: '0.4rem' }}>
            <span>Primary hashtags (comma separated)</span>
            <input
              value={value.hashtags.join(', ')}
              onChange={(event) =>
                onChange({
                  ...value,
                  hashtags: event.target.value
                    .split(',')
                    .map((item) => item.trim())
                    .filter(Boolean),
                })
              }
              placeholder="#growth, #marketing, #startups"
            />
          </label>

          <label style={{ display: 'grid', gap: '0.4rem' }}>
            <span>Primary objectives (comma separated)</span>
            <input
              value={value.goals.join(', ')}
              onChange={(event) =>
                onChange({
                  ...value,
                  goals: event.target.value
                    .split(',')
                    .map((item) => item.trim())
                    .filter(Boolean),
                })
              }
              placeholder="Lead velocity, Demo requests, Brand awareness"
            />
          </label>

          <label style={{ display: 'grid', gap: '0.4rem' }}>
            <span>Publishing cadence</span>
            <select
              value={value.cadence}
              onChange={(event) =>
                onChange({
                  ...value,
                  cadence: event.target.value as AgentPersona['cadence'],
                })
              }
            >
              <option value="daily">Daily sprints</option>
              <option value="weekly">Weekly rhythm</option>
              <option value="campaign">Campaign bursts</option>
            </select>
          </label>
        </div>
      </div>
    </section>
  );
};
