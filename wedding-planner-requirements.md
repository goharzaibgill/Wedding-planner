# Pakistani Wedding Budget Planner 💒 — Complete Requirements
> Pakistan Ka Sab Se Detailed Shaadi Budget Calculator
> Developer: Gohar Zaib Gill | Version 1.0 | July 2026

---

## PROJECT OVERVIEW

Build a complete Pakistani wedding budget planning tool — helping Pakistani families plan their entire wedding budget from venue to valima, with city-specific price estimates, vendor suggestions, and budget tracking.

**Tagline:** *"Shaadi Ki Planning, Asaan Aur Smart — Pakistan Ka #1 Wedding Budget Planner"*

---

## TECH STACK

Pure HTML + CSS + Vanilla JavaScript. localStorage for data persistence.

---

## DESIGN THEME

```
Primary:      #8b1a4a  (Deep Rose/Maroon — shaadi vibes)
Secondary:    #c9a84c  (Gold — celebration)
Accent:       #f8e8ee  (Light pink)
Dark:         #3d0f24
Background:   #fdf8fa
Font:         Poppins + Playfair Display
Style:        Elegant Pakistani wedding aesthetic
```

---

## FILE STRUCTURE

```
wedding-planner/
├── index.html          → Homepage + Budget Overview
├── planner.html        → Main budget planner tool
├── checklist.html      → Complete wedding checklist
├── vendors.html        → Vendor finder (Faisalabad)
├── timeline.html       → Wedding countdown + timeline
├── gallery.html        → Wedding inspiration gallery
├── css/style.css
└── js/
    ├── data.js         → Price estimates, vendors, checklist
    └── main.js
```

---

## PAGES

### 1. HOMEPAGE (index.html)

**HERO:**
- Elegant maroon/gold design
- Heading: "Apni Shaadi Ka Budget Plan Karein"
- Stats: 50+ Budget Categories | City-wise Prices | Free Forever
- "Start Planning" CTA button

**QUICK STATS:**
- Average Faisalabad Wedding: Rs. 15-25 Lakh
- Average Lahore Wedding: Rs. 25-50 Lakh
- Average Karachi Wedding: Rs. 30-60 Lakh

**FEATURES:**
- Budget calculator, Vendor finder, Checklist, Timeline

---

### 2. MAIN BUDGET PLANNER (planner.html)

**STEP 1 — Basic Info:**
- Your name (Bride/Groom side)
- City (affects price estimates)
- Wedding date
- Total budget (PKR)
- Guest count (affects catering estimates)
- Wedding type: Simple | Medium | Grand | Royal

**STEP 2 — BUDGET ALLOCATION:**

Auto-suggest budget split based on total + type:

| Category | Simple | Medium | Grand |
|----------|--------|--------|-------|
| Venue | 20% | 25% | 30% |
| Catering | 30% | 28% | 25% |
| Photography | 8% | 10% | 12% |
| Decoration | 10% | 12% | 15% |
| Bride Dress | 8% | 8% | 8% |
| Groom Dress | 4% | 4% | 4% |
| Jewelry | 10% | 8% | 6% |
| Mehndi Function | 5% | 8% | 10% |
| Car/Transport | 3% | 5% | 5% |
| Miscellaneous | 2% | 2% | 3% |

**STEP 3 — DETAILED BUDGET:**

Each category expandable with sub-items:

**Venue:**
- Shaadi Hall rental
- Chairs/Tables rental
- Generator backup
- Security

**Catering (per head × guests):**
- Main food (per plate estimate)
- Drinks/juices
- Mithai/sweets
- Waiters/staff

**Photography:**
- Photography (day)
- Videography
- Drone footage
- Album/prints
- Reels editing

**Decoration:**
- Stage decoration
- Flower decoration
- Lighting
- Car decoration
- Mehndi decoration

**Events (separate budgets):**
- Mayun
- Mehndi
- Baraat
- Walima

**STEP 4 — BUDGET TRACKER:**
- Total budget vs spent so far
- Category wise progress bars
- "Add Expense" button per category
- Remaining budget calculator
- Over budget warning (red)

**BUDGET SUMMARY:**
- Beautiful visual breakdown (pie chart style using CSS)
- PDF/Print option
- WhatsApp share summary

---

### 3. WEDDING CHECKLIST (checklist.html)

**12 months countdown checklist:**

12 Months Before:
- [ ] Set wedding date
- [ ] Fix budget
- [ ] Book venue
- [ ] Book photographer
- [ ] Send save-the-dates

6 Months Before:
- [ ] Book caterer
- [ ] Order bride's dress
- [ ] Order groom's sherwani
- [ ] Book mehndi artist
- [ ] Plan honeymoon

3 Months Before:
- [ ] Send invitations
- [ ] Book hair & makeup artist
- [ ] Arrange jewelry
- [ ] Book car decoration

1 Month Before:
- [ ] Final guest count
- [ ] Confirm all vendors
- [ ] Wedding rehearsal
- [ ] Prepare shaadi bag

Wedding Day:
- [ ] Get ready 3 hours early
- [ ] Payment to vendors
- [ ] Emergency kit ready

Progress bar showing % complete
Save to localStorage

---

### 4. VENDOR FINDER (vendors.html)

**Faisalabad Wedding Vendors:**

Categories:
- 🏛️ Shaadi Halls (20+ venues with capacity + price/head)
- 📸 Photographers (15+ with packages)
- 🍽️ Caterers (10+ with per-plate rates)
- 💄 Makeup Artists (10+ with packages)
- 🌸 Decoration Services (10+ with packages)
- 🚗 Wedding Cars (bridal car rentals)
- 🎵 Mehndi Programs (dholki/music groups)
- 🎂 Wedding Cakes (bakeries)

Each vendor card:
- Name, area, rating
- Price range
- WhatsApp contact
- "Compare" option (up to 3 vendors)

---

### 5. WEDDING TIMELINE (timeline.html)

- Countdown to wedding date (days/hours/minutes)
- Month by month task timeline
- "Today's Tasks" section
- Mark tasks complete
- Email reminder option (localStorage based)

---

### 6. INSPIRATION GALLERY (gallery.html)

- Pakistani wedding decoration ideas
- Color themes: Red/Gold | Pink/White | Green/Gold | Blue/Silver
- Each theme shows: Stage, Mehndi, Floral decoration ideas
- CSS-generated color palette cards (no copyrighted images)
- "Save to Favorites" option

---

## PRICE ESTIMATES DATA (js/data.js)

City-wise realistic Pakistani price estimates:

```javascript
const cityPrices = {
  Faisalabad: {
    venuePerHead: { min: 800, max: 2500 },
    cateringPerHead: { min: 1200, max: 3500 },
    photography: { min: 50000, max: 300000 },
    bridesDress: { min: 30000, max: 500000 },
    decoration: { min: 80000, max: 800000 }
  },
  Lahore: {
    venuePerHead: { min: 1500, max: 5000 },
    // ... higher prices
  }
};
```

---

## SPECIAL FEATURES

- **Budget comparison** — your budget vs city average
- **Guest count optimizer** — reduce guests to fit budget
- **Installment planner** — monthly savings plan to reach budget
- **Print/PDF** — shareable budget summary
- **WhatsApp share** — send budget to family
- **Dark mode** toggle

---

*Pakistani Wedding Budget Planner — Shaadi Ki Planning, Asaan Aur Smart 💒*
