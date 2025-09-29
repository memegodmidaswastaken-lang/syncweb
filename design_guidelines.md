# Design Guidelines: Shared Browser Application

## Design Approach
**Selected Framework:** Design System Approach (Material Design-inspired)
**Rationale:** Utility-focused collaborative tool requiring clear hierarchy, efficient information density, and consistent interaction patterns for multi-user browser control and admin management.

## Core Design Principles
- **Functional Clarity:** Every UI element serves a clear purpose in browser control or admin management
- **Role-Based Hierarchy:** Visual distinction between regular user interface and admin privileged controls
- **Efficient Density:** Maximize screen real estate for browser content while maintaining accessible controls
- **Real-time Feedback:** Clear visual indicators for multi-user activity and state changes

## Color Palette

**Light Mode:**
- Primary: 220 85% 55% (Professional blue for primary actions, tab highlights)
- Surface: 0 0% 100% (White backgrounds)
- Surface Variant: 220 20% 97% (Subtle gray for panels, inactive tabs)
- Border: 220 15% 88% (Dividers, input borders)
- Text Primary: 220 20% 20% (Main content)
- Text Secondary: 220 15% 45% (Secondary info, timestamps)
- Admin Accent: 340 75% 50% (Admin-only features, privileged actions)
- Success: 145 65% 45% (Active connections, allowed sites)
- Danger: 0 75% 55% (Banned sites, disconnect actions)

**Dark Mode:**
- Primary: 220 85% 60% (Brighter blue for dark backgrounds)
- Surface: 220 15% 12% (Dark background)
- Surface Variant: 220 12% 18% (Panels, inactive tabs)
- Border: 220 10% 25% (Dividers)
- Text Primary: 220 10% 95% (Main content)
- Text Secondary: 220 8% 65% (Secondary info)
- Admin Accent: 340 70% 60% (Admin features in dark mode)

## Typography
- **Font Family:** Inter (primary), SF Mono (URL bar, technical info)
- **Scale:** 
  - Tab Labels: 14px/medium
  - URL Bar: 15px/regular
  - Admin Panel Headers: 18px/semibold
  - User Count/Status: 13px/medium
  - History Items: 14px/regular

## Layout System
**Spacing Units:** Tailwind units of 1, 2, 3, 4, 6, 8, 12 for consistent rhythm
- Component padding: p-3, p-4
- Section spacing: space-y-4, space-y-6
- Panel margins: m-4, m-6
- Tight groups: space-y-1, space-y-2

## Component Library

### Navigation & Browser Controls
- **Tab Bar:** Horizontal scrollable tabs with close buttons, new tab action, overflow menu
- **Tab Groups (Admin):** Color-coded tab containers with collapsible headers
- **URL Bar:** Prominent input with protocol indicator, SSL status, bookmark action
- **Browser Controls:** Back/forward arrows, refresh, home buttons in compact toolbar

### Admin Panel
- **Floating Panel:** Fixed position (right sidebar or bottom drawer), collapsible
- **Active Users List:** Real-time count badge, expandable list with usernames and activity indicators
- **Search History:** Chronological list with timestamps, user attribution, filter controls
- **Website Management:** Banned sites list with add/remove controls, domain validation
- **Tab Grouping Controls:** Drag-to-group interface, color picker for group labels

### Authentication
- **Password Gate:** Centered modal with single input field
- **Admin Password:** Secondary authentication flow, clearly differentiated UI
- **Username Input:** Inline editable or set on first login

### Browser View
- **Iframe Container:** Full-height with minimal chrome, dynamic URL loading
- **Loading States:** Progress bar at top of viewport, skeleton screens
- **Error States:** Centered error messages with retry actions

### Real-time Indicators
- **User Presence:** Small avatars/badges showing active users on current tab
- **Activity Feed:** Subtle notifications for new tabs, navigation events
- **Sync Status:** Connection indicator in header

## Interaction Patterns
- **Tab Switching:** Instant visual feedback, smooth transitions
- **Admin Panel Toggle:** Slide-in animation from edge, backdrop blur
- **Ban/Allow Actions:** Confirmation dialogs, toast notifications
- **Group Management:** Drag-and-drop with visual placeholders

## Responsive Behavior
- **Desktop (lg):** Full tab bar, side admin panel, spacious browser view
- **Tablet (md):** Scrollable tab bar, bottom admin drawer
- **Mobile:** Tab dropdown, modal admin panel, optimized URL bar

## Accessibility
- **Keyboard Navigation:** Full tab switching, URL entry, admin controls via keyboard
- **ARIA Labels:** All interactive elements properly labeled
- **Focus Indicators:** Clear focus rings on all controls
- **Color Contrast:** WCAG AA compliant text/background ratios

## Images
No hero images required - this is a utility application. Focus on functional UI elements and clear iconography for browser controls and admin features.