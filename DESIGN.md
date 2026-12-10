# EDUVANCE · Design direction

## The brief, in one paragraph

The visitor is someone who has finished courses without changing what they can do. They arrive
skeptical of online learning, looking for something rigorous enough to respect their time. The page
must drive one action: start with one course. The emotional register is calm authority with a warm,
scholarly edge, not startup hype. The proof available is real: a small catalogue, practitioners who
teach, assessment with explanations, and three coherent workspaces.

## Three directions considered

### 1. Campus dashboard
The default education SaaS look: bento stats, purple gradients, a student dashboard illustration,
three feature cards with Lucide icons in rounded squares. **Rejected.** It describes software, not
learning, and would be interchangeable with any productivity product.

### 2. Editorial syllabus
A learning platform that borrows the structure of a course catalogue and an academic press:
margin notes, numbered sections, course codes, an index of disciplines, typographic covers instead
of stock photography, and a restrained ink-and-indigo palette. **Chosen.**

### 3. Academic brutalism
Oversized type, hard black rules, monospaced metadata, almost no color. Memorable but hostile in
the moments that matter: checkout, settings, grading. **Rejected** as the primary direction, though
its honesty (real numbers, visible structure, no decoration) survives inside the chosen direction.

## Why the syllabus direction

- It is specific to education: the artifacts are course codes, modules, folios, reading lists.
- It scales down. The same margin rule and section numbering work on a marketing page and inside a
  grading drawer.
- It resists the generic AI aesthetic without sacrificing trust. The interface is quiet; the
  structure carries the personality.

## Identity system

- **The margin rule.** A thin rule with a square tick recurs in headers, footers, auth panels, and
  empty states. It behaves like a notebook margin: structure, not ornament.
- **Section numbers.** Public pages number their sections (`01 / The platform`). The numbering is a
  navigation device, not an eyebrow label above every heading.
- **Course codes.** Every course has a code (`EDU-001`). Instructors and students share the
  vocabulary in tables and support contexts.
- **Typographic covers.** No stock photography. Each course cover is a generated composition from a
  small set of patterns, driven by the course accent and its initials. They look like book covers,
  and they stay legible at 54 px in a table.
- **The dossier.** The marketing hero uses stacked index cards instead of a fake product dashboard:
  real course titles, codes, prices, and instructors.

## Tokens

- **Type.** Plus Jakarta Sans for display (`-0.03em` tracking, 600–800 weights); Inter for body and
  UI (400–600). Fluid display sizes via `clamp()`. Body copy never below 15 px in the app.
- **Color.** The brief's palette, used semantically: ink and surfaces dominate; the indigo is an
  accent for action and focus; teal marks instructor space and positive state; amber marks admin and
  warnings; rose marks danger. OKLCH-style `color-mix` is used for tints so both themes stay honest.
- **Space.** 4 px rhythm, 8 px increments for layout. Content caps at 1200 px public, 1560 px app.
- **Shape.** 5/8/11/14/18/24 px radii. Pills only for tags, avatars, and status where a pill reads as
  a state, not a container.
- **Shadow.** Layered and low-contrast in light; deeper and tighter in dark. No glow.
- **Motion.** 140/220/380 ms with the same ease-out curve. Entrance animations are CSS; overlays,
  toasts, and palette transitions use Framer Motion. Reduced motion removes all of it.

## The three rooms

The same system, different jobs:

- **Student portal** (indigo): momentum. Continue-learning cards, streaks, deadlines, a
  distraction-free player, and a calendar that keeps the week honest.
- **Instructor studio** (teal): production. Tables, a seven-step course wizard, a drag-and-drop
  curriculum editor, grading drawers, earnings, and a two-pane inbox.
- **Admin console** (amber): operations. Dense tables, approval queues, moderation, payment records,
  reports, roles, and platform settings.

## What we refused

Centered hero with a pill badge and two buttons; gradient headline words; three equal feature cards;
glassmorphism as an idea; fake dashboards in marketing; emoji as icons; hover-only interactions;
carousels that delay reading; lorem ipsum; invented testimonials or metrics without context.
