# Upload Hero Image Instructions

## How to Add a Hero Image to the Home Page

I've updated the hero section to support an actual image. Here's how to add your community empowerment image:

### Step 1: Prepare Your Image
1. Get a high-quality image showing community empowerment, peace building, or foundation work
2. Recommended size: 1200x400 pixels (landscape orientation works best)
3. File format: JPG, PNG, or WebP
4. File name: `hero-community.jpg` (or use one of the options below)

### Step 2: Choose Your Image File Name

**Option A (Recommended):** `hero-community.jpg`
- Upload to: `images/hero-community.jpg`
- The code is already set up for this name

**Option B:** Use any image name
- Upload your image to `images/` folder
- Update line 84 in `index.html`:
  ```html
  <img src="images/YOUR-IMAGE-NAME.jpg" alt="Community empowerment in action" class="hero-img">
  ```

### Step 3: Upload the Image

**Method 1: Drag & Drop**
1. Rename your image to `hero-community.jpg`
2. Drag and drop it into the `images` folder

**Method 2: File Explorer**
1. Open the `images` folder in your project
2. Copy and paste `hero-community.jpg` into the folder

### Step 4: Test the Image
1. **Refresh `index.html`** in your browser
2. The hero image should appear with a smooth fade-in animation
3. If the image fails to load, the placeholder will show instead

## Image Requirements

### Best Practices:
- **Theme:** Community empowerment, peace building, education, or foundation activities
- **Orientation:** Landscape (wider than tall)
- **Quality:** High resolution, clear, professional
- **Size:** 1200x400 pixels or similar aspect ratio
- **File size:** Under 500KB for fast loading

### Example Images That Work Well:
- Community gatherings or events
- People working together on projects
- Educational workshops or training
- Peace building activities
- Foundation program photos

## Current Setup

### What I Changed:
1. **Updated `index.html`** - Replaced placeholder with `<img>` tag
2. **Added CSS** - Styling for hero image with hover effects
3. **Added JavaScript** - Smooth loading with fallback to placeholder

### Features:
- ✅ Smooth fade-in animation when image loads
- ✅ Hover effect (slight zoom on mouseover)
- ✅ Fallback to placeholder if image fails
- ✅ Responsive on all devices
- ✅ Proper alt text for accessibility

## Troubleshooting

### If Image Doesn't Show:
1. **Check file name** - Must match `src` attribute in HTML
2. **Check file location** - Must be in `images/` folder
3. **Clear browser cache** - Press Ctrl+F5 to refresh
4. **Check console errors** - Press F12 → Console tab

### To Change the Image Later:
1. Simply replace `images/hero-community.jpg` with a new file
2. Refresh the page to see changes

## Other Hero Image Options

You can also add images to these sections if desired:

### 1. Rights Section Image (index.html)
- Current: Placeholder with balance scale icon
- File: Could use `images/rights-justice.jpg`
- Location: Around line 295 in index.html

### 2. Program Images (programs.html)
- 4 program sections have placeholders
- Could add specific program photos

### 3. Gallery Images (resources.html)
- 4 gallery placeholders
- Could add actual program photos

## Need Help?

If you need assistance with:
- Resizing or optimizing images
- Finding suitable photos
- Changing image file names
- Any technical issues

Let me know and I can help you further!

---

**Next Step:** Upload your `hero-community.jpg` to the `images/` folder and refresh the home page to see it in action!