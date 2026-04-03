import type { Meta, StoryObj } from '@storybook/angular';
import { BoardletComponent } from './boardlet.component';

const meta: Meta<BoardletComponent> = {
  title: 'ADK/Boardlet',
  component: BoardletComponent,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Boardlet heading — Headline/headline-03 (GermanedgeSans, 18px, 600)',
    },
    supportingText: {
      control: 'text',
      description: 'Optional subtitle — Body/Regular/body-02 (GermanedgeSansCn, 14px, 400)',
    },
    placeholder: {
      control: 'boolean',
      description: 'Show placeholder body when no content is projected',
    },
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
**ADK / Boardlet** — Figma node \`4066:1286276\`

The foundational container for all dashboard content. Every boardlet shares the same shell:
a header (title + optional subtitle + optional actions slot) and a body area.

**Token reference:**
- Background: \`--adk-boardlet-bg\` (#ffffff)
- Shadow: \`--elevation-height\` (Elevation/ADK Height)
- Radius: \`--radius-card\` (4px)
- Title: Headline/headline-03 — GermanedgeSans, 18px/24px, 600
- Subtitle: Body/Regular/body-02 — GermanedgeSansCn, 14px/18px, 400
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<BoardletComponent>;

// ── Base variants ─────────────────────────────────────────────────────────────

export const Default: Story = {
  args: {
    title: 'Boardlet Title',
    supportingText: 'Supporting text description',
    placeholder: true,
  },
};

export const TitleOnly: Story = {
  name: 'Title only',
  args: {
    title: 'Boardlet Title',
    placeholder: true,
  },
};

export const WithContent: Story = {
  name: 'With content',
  args: {
    title: 'Boardlet Title',
    supportingText: 'Supporting text description',
    placeholder: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <app-boardlet [title]="title" [supportingText]="supportingText">
        <div style="padding: 24px; font-family: var(--font-body); font-size: 14px; color: var(--adk-a60);">
          Projected content renders here.
        </div>
      </app-boardlet>
    `,
  }),
};

export const WithActions: Story = {
  name: 'With header actions',
  args: {
    title: 'Boardlet Title',
    supportingText: 'Supporting text description',
    placeholder: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <app-boardlet [title]="title" [supportingText]="supportingText" [placeholder]="placeholder">
        <div boardletActions style="display:flex; gap:8px; align-items:center;">
          <button style="background:none; border:none; cursor:pointer; width:24px; height:24px; color:var(--adk-a80); padding:0;">
            ···
          </button>
        </div>
      </app-boardlet>
    `,
  }),
};

// ── Grid context — shows how boardlets behave in a 3-col dashboard grid ───────

export const InDashboardGrid: Story = {
  name: 'In dashboard grid',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Boardlets in a 3-col × 4-row CSS Grid — the App Composer dashboard layout. Gap: 8px uniform.',
      },
    },
  },
  render: () => ({
    template: `
      <div style="
        padding: 24px;
        background: var(--adk-a10);
        min-height: 100vh;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-template-rows: repeat(4, minmax(0, 1fr));
        gap: 8px;
        height: 100vh;
        box-sizing: border-box;
      ">
        <div style="grid-column: 1 / span 2; grid-row: 1;">
          <app-boardlet title="Data Sources" supportingText="Connected sources" [placeholder]="true" />
        </div>
        <div style="grid-column: 1 / span 2; grid-row: 2 / span 3;">
          <app-boardlet title="Dashboard" supportingText="Primary content area" [placeholder]="true" />
        </div>
        <div style="grid-column: 3; grid-row: 1 / span 2;">
          <app-boardlet title="Dialogs" [placeholder]="true" />
        </div>
        <div style="grid-column: 3; grid-row: 3 / span 2;">
          <app-boardlet title="Policies" [placeholder]="true" />
        </div>
      </div>
    `,
  }),
};
