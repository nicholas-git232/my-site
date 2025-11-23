# Digital Book Creator & Reader - Design Guidelines

## Design Approach
**Reference-Based Approach** drawing inspiration from Canva's creative tools, Medium's reading experience, and Notion's clean editor interface. The design should feel professional yet approachable, empowering creators while providing readers with an immersive experience.

## Core Design Principles
1. **Dual-Mode Excellence**: Distinct visual treatments for creation mode (tool-rich, functional) vs. reading mode (distraction-free, content-focused)
2. **Creative Empowerment**: Tools should be accessible without overwhelming the canvas
3. **Content Showcase**: Books and covers deserve prominent, beautiful presentation

## Typography System
- **Headings**: Bold, modern sans-serif (600-700 weight)
  - H1: text-4xl to text-5xl
  - H2: text-3xl to text-4xl  
  - H3: text-xl to text-2xl
- **Body Text**: Clean serif for book content (text-base to text-lg), sans-serif for UI
- **Book Editor**: Large, comfortable reading size (text-lg, leading-relaxed)
- **Metadata**: Smaller, subtle text (text-sm, opacity-70)

## Layout & Spacing System
**Tailwind Units**: Consistently use 2, 4, 6, 8, 12, 16 for spacing primitives
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-20
- Card gaps: gap-6 to gap-8
- Editor margins: Generous whitespace (max-w-3xl centered with px-8)

## Page Structure

### 1. Library/Homepage
**Hero Section** (60-70vh):
- Large hero image showcasing beautiful book spreads/reading experience
- Centered headline: "Create & Share Your Digital Stories"
- Primary CTA: "Create Your First Book" (prominent button with blurred background overlay)
- Subtext highlighting key features

**Book Grid** (multi-column):
- Desktop: 3-4 columns (grid-cols-1 md:grid-cols-3 lg:grid-cols-4)
- Tablet: 2 columns
- Mobile: Single column
- Card design: Book cover thumbnail (3:4 aspect ratio), title, author, page count, last edited date
- Hover effect: Subtle lift/shadow increase
- Add Book card: Prominent, dashed border design

**Features Section**:
- 3-column grid showcasing: Unlimited Pages, Custom Covers, Rich Editing Tools
- Each feature: Icon, bold title, description paragraph

### 2. Book Editor Interface
**Top Toolbar**:
- Left: Book title (editable inline), auto-save indicator
- Center: Page counter ("Page 5 of 12")
- Right: Exit/Publish buttons

**Side Panel** (collapsible, 280px-320px width):
- Page thumbnails (vertical list, reorderable)
- Add/Remove page controls
- "Edit Cover" shortcut button

**Main Canvas**:
- Centered content area (max-w-4xl)
- Clean, distraction-free editing surface
- Floating formatting toolbar appears on text selection
- Formatting options: Bold, italic, headings (H1-H3), bullet lists, numbered lists, quotes, alignment

**Bottom Actions**:
- Previous/Next page navigation (large, friendly buttons)

### 3. Cover Creator Tool
**Canvas Area**:
- Large preview (2:3 aspect ratio book cover mockup)
- Real-time updates as user edits

**Design Panel** (right sidebar, 360px):
Organized sections:
- **Background**: Solid colors, gradients, pattern options
- **Title**: Text input, font selector, size slider, positioning controls
- **Subtitle/Author**: Similar text controls
- **Graphics**: Simple shape library, icon picker, image upload placeholder
- **Templates**: Pre-designed starting points (3x3 grid of thumbnails)

**Action Bar**:
- Save Cover, Reset, Cancel buttons

### 4. Reading Mode
**Immersive Layout**:
- Full-screen option toggle
- Book cover display on entry
- Clean page view: Centered text (max-w-2xl), generous line-height (leading-relaxed)
- Minimal navigation: Subtle prev/next buttons in corners
- Progress indicator (thin bar at top or page X of Y)
- Exit to library button (top-left corner)

**Navigation**:
- Swipe gestures on mobile
- Arrow keys on desktop
- Optional table of contents (slide-in panel)

## Component Library

### Navigation
- Top bar: Logo/home link, "My Books", "Create New" button, user avatar/menu
- Sticky behavior on scroll

### Cards
- Book cards: Rounded corners (rounded-lg), shadow (shadow-md), hover shadow increase
- Consistent padding (p-4 to p-6)
- Thumbnail aspect ratio: 3:4 for covers

### Buttons
- Primary: Solid, rounded-md, px-6 py-3, font-medium
- Secondary: Border style, same padding
- Icon buttons: Square, p-2, rounded-md
- All buttons on images: Blurred backdrop (backdrop-blur-sm)

### Forms/Inputs
- Text fields: Border, rounded-md, px-4 py-2
- Focus states: Ring emphasis
- Inline editing: Borderless until focus

### Modals
- Centered overlay with backdrop
- Rounded corners (rounded-xl)
- Max-width constraints (max-w-2xl for dialogs)
- Padding: p-6 to p-8

## Images
**Hero Section**: Large, inspiring image showing someone reading or creating on a device, or beautiful book/page spreads in an artistic layout. Should convey creativity and storytelling.

**Feature Section**: Consider small illustrative icons or simple graphics for each feature highlight (optional based on available assets).

## Accessibility
- Keyboard navigation throughout editor
- Focus indicators on all interactive elements
- Sufficient contrast ratios
- Screen reader labels for icon-only buttons
- ARIA labels for page navigation and toolbar actions

## Animations
Minimal, purposeful motion:
- Page transitions: Smooth fade or slide (200-300ms)
- Hover states: Subtle scale/shadow changes
- Modal appearance: Gentle fade-in
- No distracting scroll animations

This design balances creative power with reading comfort, ensuring both book creators and readers have exceptional experiences.