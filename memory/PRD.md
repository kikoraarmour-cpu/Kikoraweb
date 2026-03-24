# Kikora Armour - Industrial Safety Landing Page
## Product Requirements Document

### Original Problem Statement
Design a modern, high-conversion landing page for Kikora Armour, an industrial safety company specializing in PPE and engineering safety solutions. The page must be professional, trust-driven, and conversion-focused, positioning the company as a premium safety solutions provider.

**Target Audience**: Manufacturing industries, engineering plants, EHS managers, procurement teams

**Brand Colors**: 
- Primary: Deep Orange (#ff6a00)
- Secondary: Dark Charcoal/Graphite
- Background: White/Light Grey

### Core Requirements (Static)

#### Design Standards
- Modern, industrial + premium + minimal aesthetic
- NO purple/blue or purple/pink gradients
- Use shadcn UI components exclusively
- Lucide-react icons (NO emoji icons)
- Smooth scrolling and animations
- Fully responsive (mobile-first)
- Sticky header navigation
- Professional industrial imagery

#### Page Sections Required
1. ✅ Header (Sticky Navigation)
2. ✅ Hero Section (Above the fold with CTA)
3. ✅ About Kikora Armour
4. ✅ Products/Solutions (Card Grid)
5. ✅ Why Choose Us (Icon-based)
6. ✅ Industries Served (Grid)
7. ✅ Key Features/Capabilities
8. ✅ Testimonials with ratings
9. ✅ CTA Section
10. ✅ Contact Form Section
11. ✅ Footer with social links
12. ✅ Live Chat Widget (Tawk.to)

#### Functional Requirements
- Smooth scroll navigation
- Contact form with validation
- Mobile hamburger menu
- Hover animations on cards
- Live chat integration

### Architecture

**Frontend Stack:**
- React 19
- Tailwind CSS
- Shadcn UI components
- Lucide React icons
- React Router DOM

**Backend Stack (Planned):**
- FastAPI
- MongoDB
- Email service integration (for form submissions)

**Third-Party Integrations:**
- Tawk.to (Live chat)
- Professional stock images from Unsplash/Pexels

### What's Been Implemented (March 24, 2026)

#### Phase 1: Frontend Development ✅
**Components Created:**
- `/app/frontend/src/pages/LandingPage.jsx` - Main landing page container
- `/app/frontend/src/components/Header.jsx` - Sticky navigation with mobile menu
- `/app/frontend/src/components/Hero.jsx` - Hero section with CTA buttons
- `/app/frontend/src/components/About.jsx` - About section with floating stats card
- `/app/frontend/src/components/Products.jsx` - Products grid with 5 categories
- `/app/frontend/src/components/WhyChooseUs.jsx` - 6 feature cards with icons
- `/app/frontend/src/components/Industries.jsx` - 6 industry cards with images
- `/app/frontend/src/components/KeyFeatures.jsx` - 6 capability cards
- `/app/frontend/src/components/Testimonials.jsx` - 3 testimonial cards with ratings
- `/app/frontend/src/components/CTASection.jsx` - Call-to-action banner
- `/app/frontend/src/components/ContactSection.jsx` - Contact form + info
- `/app/frontend/src/components/Footer.jsx` - Footer with links and social icons
- `/app/frontend/src/components/ChatWidget.jsx` - Tawk.to integration
- `/app/frontend/src/utils/mockData.js` - Mock data handler for form

**Assets Integrated:**
- Logo: Kikora Armour orange and black branding
- 8 professional industrial safety images from Unsplash/Pexels
- Custom scrollbar styling
- Smooth scroll animations

**Current Status:**
- ✅ Fully responsive design (desktop + mobile)
- ✅ All 10 sections implemented
- ✅ Professional industrial aesthetic
- ✅ Conversion-optimized layout
- ✅ Contact form with mock submission (frontend-only)
- ✅ Live chat widget placeholder integrated
- ✅ Smooth animations and transitions

**Mock Data:**
- Contact form submissions (stored in browser console)
- Testimonials (placeholder data)
- Contact information (placeholder - needs real data)

### Prioritized Backlog

#### P0 Features (Next Phase)
1. **Backend Development**
   - Contact form API endpoint
   - Email notification service for form submissions
   - Form data storage in MongoDB
   
2. **Live Chat Configuration**
   - User needs to create Tawk.to account
   - Replace placeholder property ID with actual ID
   - Customize chat widget appearance

3. **Contact Information Update**
   - Replace placeholder phone number
   - Replace placeholder email
   - Add actual business address

#### P1 Features (Future Enhancements)
1. Product catalog pages (individual product details)
2. Blog section for safety tips and industry insights
3. Case studies/success stories section
4. Download center for safety guides and certifications
5. Newsletter subscription
6. Google Analytics integration
7. SEO optimization (meta tags, structured data)

#### P2 Features (Nice to Have)
1. Multi-language support
2. Customer portal for bulk orders
3. Product search and filtering
4. Live inventory tracking
5. Chat bot for common queries
6. Video testimonials
7. 3D product viewer

### Next Tasks

1. **Immediate (User Action Required):**
   - Create Tawk.to account at https://www.tawk.to
   - Obtain Tawk.to Property ID and Widget ID
   - Provide actual contact details (phone, email, address)

2. **Backend Development:**
   - Create `/api/contact` endpoint
   - Implement email sending functionality
   - Store form submissions in MongoDB
   - Add form validation on backend

3. **Testing:**
   - E2E testing of contact form
   - Mobile responsiveness testing
   - Cross-browser compatibility
   - Load time optimization

4. **Deployment Preparation:**
   - Environment configuration
   - Domain setup (www.kikoraarmour.com)
   - SSL certificate
   - CDN for image optimization

### Technical Notes

**Frontend URL:** https://kikora-launch.preview.emergentagent.com  
**Backend URL:** (To be connected in next phase)

**Dependencies Installed:**
- All shadcn UI components
- Lucide React icons
- React Router DOM
- Axios (for API calls)

**Contact Form Fields:**
- Full Name (required)
- Company Name (required)
- Email Address (required)
- Phone Number (required)
- Requirement (textarea, required)

**Live Chat Status:**
- Widget code integrated
- Placeholder property ID (needs replacement)
- Positioned bottom-right corner

### Design Decisions

1. **Color Scheme**: Used brand orange (#ff6a00) strategically for CTAs, icons, and accents to drive action
2. **Typography**: Clean sans-serif with bold headings for professional industrial feel
3. **Imagery**: Professional industrial/safety stock photos conveying trust and expertise
4. **Layout**: Grid-based with ample whitespace for premium feel
5. **Icons**: Lucide React icons for consistency and professionalism (no emojis)
6. **Cards**: Hover effects with elevation and color transitions for engagement
7. **Mobile**: Hamburger menu, stacked content, touch-friendly buttons

### Success Metrics (To Be Tracked)

- Contact form submissions
- Click-through rate on CTA buttons
- Time on page
- Scroll depth
- Mobile vs desktop usage
- Live chat engagement rate
- Quote request conversion rate

---

**Last Updated**: March 24, 2026  
**Status**: Phase 1 Complete - Ready for Backend Integration
