import type React from 'react';
import {Easing, useCurrentFrame} from 'remotion';
import {lerp, prog} from '../anim';
import {C, mono, sans} from '../theme';
import {T} from '../timeline';
import {Button, Caption, Card, Check} from '../ui';

const Field: React.FC<{
  readonly label: string;
  readonly value: string;
  readonly at: number;
  readonly accent?: boolean;
}> = ({label, value, at, accent = false}) => {
  const frame = useCurrentFrame();
  const shown = prog(frame, at, 16);
  return (
    <div style={{flex: 1}}>
      <Caption>{label}</Caption>
      <div
        style={{
          marginTop: 6,
          height: 44,
          boxSizing: 'border-box',
          padding: '0 16px',
          display: 'flex',
          alignItems: 'center',
          borderRadius: 12,
          backgroundColor: '#0b0b0e',
          border: `1px solid ${accent ? C.emeraldLine : C.line}`,
          fontSize: 18,
          fontWeight: accent ? 600 : 500,
          color: accent ? C.emerald : C.strong,
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{opacity: shown, translate: `${lerp(-10, 0, shown)}px 0px`}}>{value}</span>
      </div>
    </div>
  );
};

const DealRow: React.FC<{
  readonly name: string;
  readonly value: string;
  readonly stage: string;
  readonly fresh?: number;
}> = ({name, value, stage, fresh = 0}) => (
  <div
    style={{
      height: 46,
      boxSizing: 'border-box',
      padding: '0 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      borderRadius: 10,
      backgroundColor: `rgba(52,211,153,${0.1 * fresh})`,
      border: `1px solid rgba(52,211,153,${0.4 * fresh})`,
    }}
  >
    <span style={{flex: 1, fontSize: 17, fontWeight: 600, color: C.strong, whiteSpace: 'nowrap'}}>
      {name}
    </span>
    <span style={{fontSize: 15, color: C.muted, whiteSpace: 'nowrap'}}>{stage}</span>
    <span
      style={{
        width: 92,
        textAlign: 'right',
        fontFamily: mono,
        fontSize: 17,
        color: fresh > 0 ? C.emerald : C.text,
      }}
    >
      {value}
    </span>
  </div>
);

export const DealsPane: React.FC = () => {
  const frame = useCurrentFrame();
  const fill = T.deals + 10;
  const pressed = prog(frame, T.clickSave, 10, Easing.linear);
  const saved = prog(frame, T.clickSave + 3, 16);
  const row = prog(frame, T.clickSave + 5, 24);

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 14, fontFamily: sans}}>
      <div style={{height: 62}}>
        <div style={{fontSize: 23, fontWeight: 600, letterSpacing: '-0.02em', color: C.strong}}>
          Log Deal to Agency CRM &amp; Ledger
        </div>
        <div style={{marginTop: 6, fontSize: 17, color: C.muted}}>
          Saved to the local deals database and pipeline
        </div>
      </div>

      <Card
        style={{
          height: 264,
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          backgroundColor: C.cardRaised,
        }}
      >
        <Field label="Deal / client name" value="Acme · SaaS MVP Build & Retainer" at={fill} />
        <div style={{display: 'flex', gap: 14}}>
          <Field label="Expected value (USD)" value="$15,000" at={fill + 5} accent />
          <Field label="Win probability" value="75% - In Negotiation" at={fill + 10} />
        </div>
        <div style={{display: 'flex', gap: 14}}>
          <Field label="Stage" value="Negotiation / Scoping" at={fill + 15} />
          <Field label="Next action" value="Send SOW at $15,000" at={fill + 20} />
        </div>
      </Card>

      <div style={{position: 'relative', height: 60}}>
        <Button
          primary
          pressed={pressed}
          style={{position: 'absolute', inset: 0, opacity: 1 - saved}}
        >
          Save to Deals Database &amp; Pipeline
        </Button>
        <Button
          style={{
            position: 'absolute',
            inset: 0,
            opacity: saved,
            color: C.emerald,
            backgroundColor: 'rgba(52,211,153,0.1)',
            border: `1px solid ${C.emeraldLine}`,
            boxShadow: `0 0 ${40 * saved}px rgba(52,211,153,0.25)`,
          }}
        >
          <Check checked={saved} size={24} /> Saved to deals database
        </Button>
      </div>

      <Card style={{height: 204, padding: '14px 12px 0', overflow: 'hidden', backgroundColor: '#0b0b0e'}}>
        <div style={{padding: '0 14px', height: 24, display: 'flex', alignItems: 'center'}}>
          <Caption>Deals · local database</Caption>
          <span style={{flex: 1}} />
          <Caption>{row > 0.5 ? '3 deals' : '2 deals'}</Caption>
        </div>
        <div style={{marginTop: 8, display: 'flex', flexDirection: 'column', gap: 4}}>
          <div
            style={{
              height: 50 * row,
              marginBottom: -4 * (1 - row),
              opacity: row,
              scale: String(lerp(0.96, 1, row)),
              overflow: 'hidden',
            }}
          >
            <DealRow
              name="Acme · SaaS MVP Build & Retainer"
              stage="Negotiation / Scoping"
              value="$15,000"
              fresh={row * (1 - prog(frame, T.clickSave + 50, 40) * 0.5)}
            />
          </div>
          <DealRow name="Northstar · Platform scoping" stage="Proposal Sent" value="$32,000" />
          <DealRow name="Forma Studio · Brand & 3D direction" stage="Contract Out" value="$12,400" />
        </div>
      </Card>
    </div>
  );
};
