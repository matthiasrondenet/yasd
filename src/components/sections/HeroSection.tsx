import React from 'react';
import { PALETTE, MONO } from '../../theme';
import { HoverLink } from '../HoverLink';
import { HeroTerminal } from '../HeroTerminal';

interface HeroSectionProps {
  isMobile: boolean;
  isNarrow: boolean;
}

const launchTerminal = () => {
  const input = document.getElementById('terminal-input') as HTMLInputElement | null;
  input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => input?.focus({ preventScroll: true }), 400);
};

export const HeroSection: React.FC<HeroSectionProps> = ({ isMobile, isNarrow }) => {
  const hp = isMobile ? 20 : 40;
  const spy = isMobile ? 64 : 96;

  return (
    <section
      id="top"
      style={{
        padding: `${isMobile ? 48 : 80}px ${hp}px ${spy}px`,
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isNarrow ? '1fr' : 'minmax(0, 1fr) 380px',
          gap: isNarrow ? 40 : 56,
          alignItems: 'center',
        }}
      >
        <div>
          <h1
            style={{
              fontSize: isMobile ? 44 : isNarrow ? 64 : 'clamp(48px, 4.6vw, 76px)',
              lineHeight: 0.98,
              margin: 0,
              letterSpacing: '-.04em',
              fontWeight: 500,
              fontFamily: MONO,
            }}
          >
            <span style={{ color: PALETTE.dim }}>&gt; </span>Yet_Another
            <br />
            <span style={{ color: 'transparent' }}>&gt; </span>Software_
            <wbr />
            <span style={{ color: PALETTE.accent }}>Developer</span>
          </h1>

          <p
            style={{
              marginTop: isMobile ? 24 : 36,
              maxWidth: 560,
              fontSize: isMobile ? 14 : 15,
              lineHeight: 1.75,
              color: 'rgba(233,230,223,.76)',
            }}
          >
            A freelance full-stack practice. <span style={{ color: PALETTE.ink }}>.NET</span> on the
            backend, <span style={{ color: PALETTE.ink }}>React</span> on the frontend, shipped by
            one human who reads the stack trace before asking the channel.
          </p>

          <div style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <HoverLink
              href="#contact"
              style={{
                border: `1px solid ${PALETTE.accent}`,
                color: PALETTE.accent,
                padding: isMobile ? '12px 18px' : '14px 22px',
                fontSize: isMobile ? 11 : 12,
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'background .15s',
              }}
              hoverStyle={{ background: 'rgba(126,231,135,.1)' }}
            >
              &gt; ./start-project
            </HoverLink>
            <button
              onClick={launchTerminal}
              style={{
                border: `1px solid ${PALETTE.warn}`,
                color: PALETTE.warn,
                padding: isMobile ? '12px 18px' : '14px 22px',
                fontSize: isMobile ? 11 : 12,
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                background: 'transparent',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = PALETTE.ink;
                e.currentTarget.style.borderColor = PALETTE.ink;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = PALETTE.warn;
                e.currentTarget.style.borderColor = PALETTE.warn;
              }}
            >
              ./cli
            </button>
          </div>
        </div>

        <HeroTerminal isMobile={isMobile} />
      </div>
    </section>
  );
};
