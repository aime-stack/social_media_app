# SocialWave Design QA Checklist

## 🎨 Visual Design System

### Color Palette & Gradients
- [ ] **Background Colors**
  - [ ] Home page uses light palette (#eef2f6, pastel gradients)
  - [ ] Soft gradient backgrounds applied consistently
  - [ ] Pastel color scheme visible in hero section and cards
  - [ ] Contrast ratios meet WCAG AA standards (4.5:1 for text)

- [ ] **Gradients**
  - [ ] Hero section uses soft gradient (from-white via-[#fafbfc] to-[#f5f7fa])
  - [ ] Stats pills use pastel gradients (purple-50 to pink-50)
  - [ ] Story gradient halo matches Instagram style (from-[#F3D8FF] via-[#FFEBE0] to-[#C9E7FF])
  - [ ] Tag badges use gradient backgrounds (purple-100 to pink-100)

### Typography
- [ ] **Hierarchy**
  - [ ] H1 uses bold, 3xl size, leading-tight
  - [ ] Labels use uppercase with tracking-[0.15em] or [0.3em]
  - [ ] Body text uses readable sizes (base, sm)
  - [ ] Font weights follow hierarchy (bold for headings, medium/regular for body)

- [ ] **Labels**
  - [ ] All labels use `.label-uppercase` or `.label-uppercase-wide`
  - [ ] Tracking is consistent (0.15em for standard, 0.3em for wide)
  - [ ] Font weight is semibold for labels

### Rounded Corners
- [ ] **Card Corners**
  - [ ] All cards use `.rounded-card-lg` (40px) or `.rounded-card` (32px)
  - [ ] Hero section card uses 40px corners
  - [ ] Feed cards use 40px corners
  - [ ] Tabs use 32px corners
  - [ ] Buttons use rounded-full or appropriate rounded corners

### Shadows & Elevation
- [ ] **Glassmorphism**
  - [ ] Cards use `.glass-shadow` or `.glass-shadow-elevated`
  - [ ] Shadows are soft and subtle (not harsh)
  - [ ] Elevated cards have stronger shadows on hover

- [ ] **Neumorphic (if used)**
  - [ ] Neumorphic elements use `.neumorphic` class
  - [ ] Inset elements use `.neumorphic-inset`

## 📱 Component-Specific Checks

### Home Page Hero Section
- [ ] **Greeting**
  - [ ] "Hello, [Name]" uses label-uppercase style
  - [ ] Welcome heading is bold, 3xl, slate-900
  - [ ] Description text is readable (slate-600, base size)

- [ ] **Stats Pills**
  - [ ] Pills use rounded-full
  - [ ] Background gradient (purple-50 to pink-50)
  - [ ] Border is subtle (purple-100/60)
  - [ ] Label is uppercase with tracking
  - [ ] Value is bold and prominent

- [ ] **CTA Row**
  - [ ] Primary CTA uses gradient (blue-500 to purple-500)
  - [ ] Secondary CTAs use white background with border
  - [ ] All buttons have hover states (shadow, scale)
  - [ ] Buttons use uppercase tracking
  - [ ] Focus states are visible (focus-soft)

### Stories Bar
- [ ] **Instagram-Style Design**
  - [ ] Horizontal scroll works smoothly
  - [ ] Story circles have gradient halo (story-gradient-halo)
  - [ ] "Your Story" has plus badge (blue-500, white border)
  - [ ] Captions are pill-shaped underneath (truncated if long)
  - [ ] Avatar images are circular with white border
  - [ ] Hover states scale (hover:scale-105)
  - [ ] Focus states are accessible

- [ ] **Spacing**
  - [ ] Gap between stories is 3 (gap-3)
  - [ ] Padding is appropriate (pb-3)
  - [ ] Captions are properly spaced (gap-2.5)

### Feed Cards (HomeFeedCard)
- [ ] **Edge-to-Edge Media**
  - [ ] Images extend full width of card
  - [ ] No padding on sides of images
  - [ ] Images use max-h-[500px] for consistency
  - [ ] Object-cover maintains aspect ratio

- [ ] **Overlay Controls**
  - [ ] Controls appear at bottom of image
  - [ ] Gradient overlay (from-black/60 via-black/40 to-transparent)
  - [ ] Backdrop blur applied (backdrop-blur-sm)
  - [ ] Controls are interactive (hover:opacity-80)
  - [ ] Share button is prominent (white/95 background)

- [ ] **Card Structure**
  - [ ] Header has proper padding (p-5 pb-4)
  - [ ] Avatar has border (border-2 border-slate-100)
  - [ ] Text content has padding (p-5 pt-4)
  - [ ] Tags use gradient backgrounds
  - [ ] Rounded corners (40px) on card

- [ ] **Interactions**
  - [ ] Hover effect (hover:shadow-lg hover:-translate-y-0.5)
  - [ ] Focus states on all interactive elements
  - [ ] Transitions are smooth

### Tabs
- [ ] **Design**
  - [ ] TabsList uses rounded-card (32px)
  - [ ] Background is subtle (slate-100/80)
  - [ ] Border is light (slate-200/60)
  - [ ] Active tab has white background
  - [ ] Active tab has shadow-sm
  - [ ] Text uses uppercase tracking

## ♿ Accessibility

### Focus States
- [ ] **All Interactive Elements**
  - [ ] Buttons have visible focus rings (focus-soft)
  - [ ] Focus ring color is primary-500/40
  - [ ] Focus offset is appropriate (ring-offset-2)
  - [ ] Keyboard navigation works for all elements

### Contrast
- [ ] **Text Contrast**
  - [ ] Headings (slate-900) on light backgrounds meet WCAG AA
  - [ ] Body text (slate-800, slate-600) is readable
  - [ ] Labels (slate-500, slate-700) are visible
  - [ ] White text on dark overlays is readable

### ARIA Labels
- [ ] **Semantic HTML**
  - [ ] Story buttons have aria-label
  - [ ] Images have alt text
  - [ ] Buttons have descriptive text or aria-label
  - [ ] Form inputs have labels

### Screen Reader Support
- [ ] **Navigation**
  - [ ] All interactive elements are keyboard accessible
  - [ ] Tab order is logical
  - [ ] Skip links are available (if needed)

## 📐 Responsive Design

### Mobile (< 640px)
- [ ] **Layout**
  - [ ] Cards stack vertically
  - [ ] Padding is reduced (px-4)
  - [ ] Text sizes are appropriate
  - [ ] Stories bar scrolls horizontally
  - [ ] CTA buttons wrap on small screens

### Tablet (640px - 1024px)
- [ ] **Layout**
  - [ ] Cards maintain max-width
  - [ ] Padding increases (px-6)
  - [ ] Spacing is comfortable

### Desktop (> 1024px)
- [ ] **Layout**
  - [ ] Max-width constraints work
  - [ ] Padding is optimal (lg:p-8)
  - [ ] Hover states are visible
  - [ ] Spacing is generous

## 🎯 Design Consistency

### Shared Components
- [ ] **Buttons**
  - [ ] All buttons use consistent styling
  - [ ] Primary buttons use gradient
  - [ ] Secondary buttons use white/border
  - [ ] Uppercase tracking is consistent
  - [ ] Hover states are uniform

- [ ] **Cards**
  - [ ] All cards use rounded-card-lg (40px)
  - [ ] Glass shadows are consistent
  - [ ] Borders are subtle (slate-200/60)
  - [ ] Padding is consistent (p-5 or p-6)

- [ ] **Typography**
  - [ ] Font sizes follow scale
  - [ ] Line heights are consistent
  - [ ] Tracking is applied correctly
  - [ ] Colors follow palette

## 🐛 Common Issues to Check

- [ ] **Visual Bugs**
  - [ ] No overflow issues on cards
  - [ ] Images don't break layout
  - [ ] Text doesn't overflow containers
  - [ ] Shadows don't cause layout shifts
  - [ ] Gradients render correctly

- [ ] **Performance**
  - [ ] Images are lazy-loaded
  - [ ] Transitions are smooth (60fps)
  - [ ] No layout thrashing
  - [ ] CSS is optimized

- [ ] **Browser Compatibility**
  - [ ] Works in Chrome/Edge
  - [ ] Works in Firefox
  - [ ] Works in Safari
  - [ ] Mobile browsers work correctly

## ✅ Final Checklist

- [ ] All design tokens are used consistently
- [ ] No hardcoded colors (use Tailwind classes)
- [ ] All components follow design system
- [ ] Accessibility requirements met
- [ ] Responsive design works on all breakpoints
- [ ] Performance is acceptable
- [ ] Code is maintainable and documented

---

## 📝 Notes

- Reference mock: Three-phone mock with Instagram-style stories
- Design system: Soft gradients, rounded 40px cards, glassmorphism shadows
- Color palette: Light (#eef2f6), pastel gradients, white cards
- Typography: Uppercase tracking for labels, bold headings, readable body text

