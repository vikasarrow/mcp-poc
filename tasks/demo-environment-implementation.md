# Demo Environment Implementation Plan

## Overview
Create a demo environment that mirrors the dev environment but with specific UI modifications for demonstration purposes. Use feature flags to toggle between normal and demo modes.

## Phase 1: Demo Environment Setup

### Task 1.1: Environment Configuration
- [x] Add `DEMO_MODE` environment variable to `.env.example`
- [x] Create `.env.demo` file with `DEMO_MODE=true`
- [ ] Update environment type definitions in `app-types/`
- [x] Create demo utility functions in `lib/demo.ts`

### Task 1.2: Feature Flag System
- [x] Create `useDemoMode()` hook in `hooks/use-demo-mode.ts`
- [x] Add demo mode detection to app store
- [x] Create `<DemoWrapper>` component for conditional rendering
- [ ] Add demo mode indicator in development

## Phase 2: UI Component Modifications

### Task 2.1: Remove Client Context (Demo Mode)
- [x] Modify client selector component to hide in demo mode
- [x] Update header/navigation to remove client context display
- [x] Hide client-related dropdowns and selectors
- [x] Ensure client functionality still works behind the scenes

### Task 2.2: Remove N Logo (Bottom Left)
- [x] Locate N logo component in layout
- [x] Add conditional rendering based on demo mode
- [x] Ensure layout doesn't break when logo is hidden

### Task 2.3: Remove Tools Section
- [x] Identify tools UI components
- [x] Add demo mode conditional rendering
- [x] Hide tools dropdown/selector in demo mode
- [x] Maintain tools functionality for backend operations

### Task 2.4: Remove Settings
- [x] Hide settings button/menu in demo mode
- [x] Conditionally render settings modal/drawer
- [x] Ensure critical settings still accessible via other means

### Task 2.5: Remove "Try Asking" Section
- [x] Locate "Try Asking" component
- [x] Add demo mode conditional hiding
- [x] Adjust layout spacing when component is hidden

## Phase 3: Theme and Styling Changes

### Task 3.1: Default White Background
- [x] Create demo-specific theme configuration
- [x] Override default background colors for demo mode
- [x] Ensure text contrast remains accessible
- [x] Test dark/light mode compatibility

### Task 3.2: Enable NEW CHAT Toggle
- [x] Identify current NEW CHAT functionality
- [x] Make NEW CHAT button/feature always visible in demo mode
- [x] Ensure proper state management for new chat creation
- [x] Test chat history and navigation

## Phase 4: Branding Updates

### Task 4.1: Logo Replacement
- [ ] Prepare new logo assets (SVG, PNG formats)
- [ ] Update logo component to use new branding
- [ ] Ensure responsive logo sizing
- [ ] Update favicon and app icons
- [ ] Test logo in different themes and screen sizes

### Task 4.2: Font System Update
- [ ] Research T360 brand fonts (coordinate with @sameer pallav)
- [ ] Add T360 font files to project
- [ ] Update CSS/Tailwind font configuration
- [ ] Apply T360 fonts in demo mode
- [ ] Ensure font loading performance
- [ ] Test font rendering across browsers

## Phase 5: Implementation Strategy

### Task 5.1: Component Architecture
- [x] Implemented DemoWrapper component architecture
- [x] Created useDemoMode hook
- [x] Added conditional rendering system

### Task 5.2: Environment Detection
- [x] Implemented isDemoMode utility function
- [x] Created useDemoMode and useDemoConfig hooks
- [x] Added environment variable detection

## Phase 6: Testing and Validation

### Task 6.1: Demo Mode Testing
- [x] Test all UI modifications in demo mode
- [x] Verify functionality remains intact
- [x] Test responsive design in demo mode
- [x] Validate accessibility in demo mode

### Task 6.2: Cross-Environment Testing
- [x] Test switching between demo and normal modes
- [x] Verify environment variable handling
- [ ] Test build process for demo environment
- [ ] Validate deployment configurations

## Phase 7: Documentation and Deployment

### Task 7.1: Documentation
- [x] Update README with demo mode instructions
- [x] Document environment variables
- [ ] Create demo mode user guide
- [x] Update deployment documentation

### Task 7.2: Deployment Setup
- [ ] Configure demo environment deployment
- [ ] Set up demo-specific environment variables
- [ ] Test demo deployment pipeline
- [ ] Create demo environment monitoring

## Implementation Priority

### High Priority (Week 1)
1. Environment setup and feature flags
2. Remove client context, tools, settings
3. White background theme

### Medium Priority (Week 2)
4. Remove N logo and "Try Asking"
5. Enable NEW CHAT toggle
6. Logo replacement

### Low Priority (Week 3)
7. Font system implementation
8. Testing and documentation
9. Deployment setup

## Technical Considerations

### Performance
- Ensure demo mode detection doesn't impact performance
- Lazy load demo-specific assets
- Optimize font loading for T360 fonts

### Maintainability
- Keep demo modifications separate from core functionality
- Use consistent naming conventions for demo features
- Document all demo-specific code clearly

### Scalability
- Design system to easily add/remove demo features
- Consider future demo requirements
- Ensure easy rollback to normal mode

## Success Criteria

- [ ] Demo mode can be toggled via environment variable
- [ ] All specified UI elements are hidden/modified in demo mode
- [ ] Core functionality remains intact in demo mode
- [ ] New branding and fonts are properly applied
- [ ] Demo environment is deployable and maintainable
- [ ] Performance impact is minimal
- [ ] Code is well-documented and maintainable 