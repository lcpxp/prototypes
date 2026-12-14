# Current state

Updated: 2026-12-14 (London ingested; roadmap changes await approval)

## In progress
London workshop 8-9 Dec ingested (document b3fc393a): EIT first, then
Payment Service and Unity; pre-screening reshaped (submit anytime, AI-read
output); inbound API drops and becomes a "bucket" API; PCI/Ixopay and partner
onboarding automation drop; contract-led onboarding (contract builder) is the
new theme. Five PM projects created 14 Dec. The roadmap changes are proposed
in scratch/london.md section 8 and NOT yet written: owner approval first.
Saga: terms, MCC 7999 and regeneration done by script 11 Dec; Maria's 12
points (scratch/maria.md) wait on a pricing-save HAR. Dev credentials mostly
handed over 11 Dec. Session record: document "Session record, 11-14 Dec".

## Next steps
1. Owner approves section 8, then apply it through ROADMAP-INTAKE and the
   playbook; the swap-out removal and contract-builder items join it.
2. Saga: from the pricing-save HAR, the pricing script (595, DCC lines off,
   swap-out off), then rebuild the price sheet, acknowledgement and enrolled
   services pages; contract defects go to the contract builder.
3. The 26-25 close, still not run: read-back, recalibration, the slide, the
   KPI row refresh, then rerun /qa philipp.
4. KPI import v1.4 (scratch/kpi-run-sheet.html) needs a doc home.

## Blocked on the owner
- Roadmap table approval; the Salv and Chris survey (scratch/survey.html).
- Saga pricing-save HAR and Chris's amended Chipotle contract.
- DaoPay production secret and restart via Tsvetan (82d79a95).
- PDF cover; MATCH report mockup; DaoPay approval clause; per-MCC
  addenda; leaked-password protection; tag v0.1.0.

## Open decisions
- 26-25 close date: overdue since 10 Dec; one-sprint or two-sprint slide?
- Contract builder: improve the current contract piece or rebuild it (Salv)?
- Public sector tiers (65/30/10%): which scheme programme, if any?
- Contract item 1d895119: may PXP issue without its standard terms? (Legal)
- Access PaySuite: the buy-rate floor per product is untested (2cbdb124).
