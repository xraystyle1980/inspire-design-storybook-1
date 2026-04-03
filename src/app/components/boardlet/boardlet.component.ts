/**
 * ADK / Boardlet
 *
 * Figma node: 4066:1286276 (Master / Boardlet)
 * Tokens used:
 *   bg         → --adk-boardlet-bg  (Boardlets/Boardlet Background, #ffffff)
 *   shadow     → --elevation-height (Elevation/ADK Height, 0 1px 8px rgba(15,14,13,0.18))
 *   radius     → 4px
 *   header px  → 24px  (Padding/Padding-24)
 *   header pt  → 20px
 *   header pb  → 16px
 *   title      → Headline/headline-03 — GermanedgeSans, 18px/24px, 600, --adk-a80
 *   subtitle   → Body/Regular/body-02 — GermanedgeSansCn, 14px/18px, 400, --adk-a80
 *   placeholder→ --adk-a10 bg + 1px dashed --adk-a30 border (replaces #FF00C4)
 */

import { Component, input } from '@angular/core';

@Component({
  selector: 'app-boardlet',
  standalone: true,
  imports: [],
  templateUrl: './boardlet.component.html',
  styleUrl: './boardlet.component.scss',
})
export class BoardletComponent {
  /** Boardlet heading — Headline/headline-03 */
  title = input.required<string>();

  /** Optional subtitle below heading — Body/Regular/body-02 */
  supportingText = input<string>('');

  /** Whether to show the placeholder body (use when no content is projected) */
  placeholder = input<boolean>(false);
}
