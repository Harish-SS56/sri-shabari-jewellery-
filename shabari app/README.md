# Sri Shabari Jewellery - Rate Poster Generator

A professional, mobile-first web application for generating premium gold & silver rate posters for WhatsApp sharing.

## 🚀 Quick Start

### Setup Instructions

1. **Add Your Logo**
   - Save your logo image as `logo.png` in this folder
   - Recommended: PNG format with transparent background
   - The app will automatically use it

2. **Open the App**
   - Double-click `index.html` to open in your browser
   - OR right-click → Open with → Chrome/Edge

3. **For Mobile Testing**
   - Option A: Transfer all files to your phone and open `index.html`
   - Option B: Use a local server (see Advanced Setup below)

## 📱 How to Use

### Step 1: Enter Rates
1. Enter Gold rate (Without GST)
2. Enter Silver rate (Without GST)
3. Enter Gold rate (With GST)
4. Enter Silver rate (With GST)

**Important:** All GST values are manually entered - they are NOT calculated automatically.

### Step 2: Set Date & Time
- Date: Click to open calendar picker
- Time: Click to select time
- Defaults to current date/time (you can change if needed)

### Step 3: Add Custom Message (Optional)
- Type any message in Tamil, English, or with emojis
- Supports multiple lines
- Leave empty if you don't want any message
- Examples:
  - விலை மாற்றத்திற்கு உட்பட்டது
  - விலை ⬆ ஏறுமுகமாக உள்ளது
  - Subject to market changes

### Step 4: Generate & Share
1. Click "Generate Poster" button
2. Review the preview
3. Click "Send to WhatsApp" to share (on mobile)
   - OR click "Download Image" to save
4. If you need to make changes, click "Edit Details"

## ✅ Features

✓ Mobile-first design - perfect for phone use
✓ Professional 9:16 poster format (1080x1920px)
✓ Manual GST entry (no auto-calculation)
✓ Date picker (no typing errors)
✓ Time picker (no typing errors)
✓ Tamil text support
✓ Emoji support
✓ One-click WhatsApp sharing
✓ High-quality image download
✓ Clean, premium design

## 📐 Poster Layout

```
┌──────────────────────────┐
│        [ LOGO ]          │   
│                          │
│  SRI SHABARI JEWELLERY   │
│    Gold & Silver Rate    │
│                          │
│   (Without GST)          │
│   Gold   : ₹ XXXX        │
│   Silver : ₹ XXXX        │
│                          │
│   (With GST)             │
│   Gold   : ₹ XXXX        │
│   Silver : ₹ XXXX        │
│                          │
│   Updated: DD-MM-YYYY    │
│            HH:MM AM      │
│                          │
│  [ Custom Message ]      │ ← Only if typed
│                          │
└──────────────────────────┘
```

## 📱 WhatsApp Sharing

**How it works:**
- Click "Share to Group" button
- Image automatically downloads to your device
- WhatsApp opens with your group link
- Attach the downloaded image and send to the group

**Desktop Alternative:**
- Use "Download Image" button
- Transfer to phone
- Share manually from gallery

## 🔧 Advanced Setup (Optional)

### Using a Local Server (for mobile testing)

**Option 1: Python**
```bash
python -m http.server 8000
```
Then visit: `http://localhost:8000` on your phone (same WiFi)

**Option 2: Node.js**
```bash
npx http-server
```

**Option 3: VS Code**
- Install "Live Server" extension
- Right-click index.html → Open with Live Server

## 📂 File Structure

```
shabari app/
├── index.html           # Main app page
├── styles.css          # All styling
├── script.js           # All functionality
├── logo.png            # Your logo (add this)
├── README.md           # This file
└── LOGO_INSTRUCTIONS.txt
```

## ⚠️ Important Notes

1. **GST is NOT Auto-Calculated**
   - You manually enter both "Without GST" and "With GST" values
   - The app does NOT calculate or apply any percentage
   - This is intentional and controlled by you

2. **WhatsApp Group Link**
   - The link you provided is only for inviting members
   - It CANNOT be used for auto-posting images
   - All sharing is done manually by you

3. **No External APIs**
   - This app does NOT fetch rates from any API
   - All rates are manually entered by you
   - Perfect for maintaining your own pricing

## 🎨 Customization

### Change Colors
Edit `styles.css`:
- Line 63-64: Header gradient
- Line 97: Section title color
- Line 138: Primary button gradient

### Change Logo Size
Edit `script.js`:
- Lines 183-184: maxLogoWidth and maxLogoHeight

### Change Canvas Size
Edit `script.js`:
- Lines 119-120: canvas.width and canvas.height
- Keep 9:16 ratio (e.g., 1080x1920, 540x960)

## 🐛 Troubleshooting

**Logo not showing?**
- Make sure `logo.png` is in the same folder
- Check the filename (case-sensitive on some systems)
- Try a different image format and rename to .png

**WhatsApp share not working?**
- Make sure you're on a mobile device
- Try the Download button instead
- Check browser permissions

**Tamil text not showing correctly?**
- Use Chrome browser (best support)
- Make sure text is copied correctly
- Try different Tamil font if needed

**Date/Time picker not appearing?**
- Update your browser to latest version
- Try Chrome or Edge browser

## 📧 Support

For any issues or questions about using this app, refer to this README file.

## 📄 License

This application is created specifically for Sri Shabari Jewellery.
