'use client';

import { useMemo, useState } from 'react';

type PlatformKey = 'twitter' | 'linkedin' | 'mastodon' | 'bluesky';

type PlatformPosterProps = {
  content: string | null;
};

type CredentialField = {
  key: string;
  label: string;
  placeholder?: string;
  type?: 'password' | 'text';
};

type PlatformConfig = {
  title: string;
  description: string;
  fields: CredentialField[];
  urlHint: string;
};

const platformConfigs: Record<PlatformKey, PlatformConfig> = {
  twitter: {
    title: 'X (Twitter)',
    description: 'Requires OAuth 1.0a tokens with write permissions.',
    urlHint: 'https://developer.twitter.com/en/portal/dashboard',
    fields: [
      { key: 'consumerKey', label: 'Consumer key (API key)' },
      { key: 'consumerSecret', label: 'Consumer secret', type: 'password' },
      { key: 'accessToken', label: 'Access token' },
      { key: 'accessSecret', label: 'Access secret', type: 'password' },
    ],
  },
  linkedin: {
    title: 'LinkedIn',
    description:
      'Use a user access token with w_member_social scope and provide your author URN (urn:li:person:XXX or urn:li:organization:XXX).',
    urlHint: 'https://www.linkedin.com/developers/',
    fields: [
      { key: 'accessToken', label: 'Access token', type: 'password' },
      { key: 'authorUrn', label: 'Author URN', placeholder: 'urn:li:person:ABC123' },
    ],
  },
  mastodon: {
    title: 'Mastodon',
    description: 'Generate a token with write:statuses and point to your home instance.',
    urlHint: 'https://joinmastodon.org/apps',
    fields: [
      { key: 'instanceUrl', label: 'Instance URL', placeholder: 'https://your.instance' },
      { key: 'accessToken', label: 'Access token', type: 'password' },
      { key: 'visibility', label: 'Visibility (public/unlisted/private)' },
    ],
  },
  bluesky: {
    title: 'Bluesky',
    description: 'Use an app password (Settings → Advanced → App passwords) with your handle.',
    urlHint: 'https://bsky.app/settings/app-passwords',
    fields: [
      { key: 'identifier', label: 'Handle or DID', placeholder: 'your-handle.bsky.social' },
      { key: 'appPassword', label: 'App password', type: 'password' },
      { key: 'service', label: 'Service URL (optional)', placeholder: 'https://bsky.social' },
    ],
  },
};

export const PlatformPoster = ({ content }: PlatformPosterProps) => {
  const [credentials, setCredentials] = useState<Record<PlatformKey, Record<string, string>>>(
    {
      twitter: {},
      linkedin: {},
      mastodon: {},
      bluesky: {},
    },
  );

  const [overrides, setOverrides] = useState<Record<PlatformKey, string>>({
    twitter: '',
    linkedin: '',
    mastodon: '',
    bluesky: '',
  });

  const [status, setStatus] = useState<
    Record<PlatformKey, { state: 'idle' | 'loading' | 'success' | 'error'; message?: string }>
  >({
    twitter: { state: 'idle' },
    linkedin: { state: 'idle' },
    mastodon: { state: 'idle' },
    bluesky: { state: 'idle' },
  });

  const activeContent = useMemo(
    () => ({
      twitter: overrides.twitter || content || '',
      linkedin: overrides.linkedin || content || '',
      mastodon: overrides.mastodon || content || '',
      bluesky: overrides.bluesky || content || '',
    }),
    [overrides, content],
  );

  const handleInputChange = (platform: PlatformKey, key: string, value: string) => {
    setCredentials((prev) => ({
      ...prev,
      [platform]: {
        ...prev[platform],
        [key]: value,
      },
    }));
  };

  const handleOverrideChange = (platform: PlatformKey, value: string) => {
    setOverrides((prev) => ({
      ...prev,
      [platform]: value,
    }));
  };

  const dispatchPost = async (platform: PlatformKey) => {
    const payload = {
      platform,
      content: activeContent[platform],
      credentials: credentials[platform],
    };

    if (!payload.content.trim()) {
      setStatus((prev) => ({
        ...prev,
        [platform]: { state: 'error', message: 'No content available.' },
      }));
      return;
    }

    setStatus((prev) => ({ ...prev, [platform]: { state: 'loading' } }));

    try {
      const res = await fetch('/api/post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to publish');
      }

      setStatus((prev) => ({
        ...prev,
        [platform]: {
          state: 'success',
          message: data.url ? `Scheduled live → ${data.url}` : 'Post dispatched',
        },
      }));
    } catch (error) {
      setStatus((prev) => ({
        ...prev,
        [platform]: {
          state: 'error',
          message: error instanceof Error ? error.message : 'Unknown error',
        },
      }));
    }
  };

  return (
    <section className="gradient-border">
      <div className="inner">
        <div className="badge">Cross-post Studio</div>
        <h2 className="section-title">Ship it to your socials</h2>
        <p className="section-description">
          Connect platform credentials temporarily, tweak copy per channel, and fire posts straight from the agent.
        </p>

        <div className="card-grid">
          {(Object.keys(platformConfigs) as PlatformKey[]).map((platform) => {
            const config = platformConfigs[platform];
            const state = status[platform];

            return (
              <div className="platform-card" key={platform}>
                <div>
                  <h3>{config.title}</h3>
                  <small>{config.description}</small>
                </div>

                <textarea
                  value={activeContent[platform]}
                  onChange={(event) => handleOverrideChange(platform, event.target.value)}
                  placeholder="Review or customize copy for this platform"
                />

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    dispatchPost(platform);
                  }}
                >
                  {config.fields.map((field) => (
                    <label key={field.key} style={{ display: 'grid', gap: '0.35rem' }}>
                      <span>{field.label}</span>
                      <input
                        type={field.type ?? 'text'}
                        value={credentials[platform][field.key] ?? ''}
                        onChange={(event) =>
                          handleInputChange(platform, field.key, event.target.value)
                        }
                        placeholder={field.placeholder}
                      />
                    </label>
                  ))}

                  <button
                    className="primary-button"
                    type="submit"
                    disabled={state.state === 'loading'}
                  >
                    {state.state === 'loading' ? 'Posting…' : `Post to ${config.title}`}
                  </button>
                </form>

                <div style={{ display: 'grid', gap: '0.4rem' }}>
                  <small>
                    Credential console → <a href={config.urlHint}>{config.urlHint}</a>
                  </small>
                  {state.state !== 'idle' && (
                    <div
                      className={`status-indicator ${
                        state.state === 'success' ? 'online' : 'offline'
                      }`}
                    >
                      {state.message}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
