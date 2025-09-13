# Complete Wix Setup Guide

## 🎯 Overview

This guide will walk you through setting up a donation form on your Wix website using Velo code.

## ⚡ Prerequisites Checklist

- [ ] **Wix Premium Plan** (required for payments)
- [ ] **Payment provider connected** (Wix Payments, PayPal, or Stripe)
- [ ] **Wix Editor access** to your website
- [ ] **Basic understanding** of copy/paste

---

## 📋 Step-by-Step Setup

### Step 1: Enable Velo Development Mode

1. **Open your Wix Editor**
2. **Top menu** → Click **"Dev Mode"**
3. **Toggle ON** → **"Enable Velo"**
4. You'll see the **Velo sidebar** appear on the right

✅ **Checkpoint**: Velo sidebar is visible with tabs: Page Code, Backend, Database, etc.

---

### Step 2: Set Up Payment Processing

1. **Wix Dashboard** → **Settings** → **Accept Payments**
2. **Connect a payment provider**:
   - **Wix Payments** (recommended for US/EU)
   - **PayPal Business**
   - **Stripe**
3. **Configure**:
   - Currency: USD (or your preferred currency)
   - Tax settings (if applicable)
   - Receipt emails: ON

✅ **Checkpoint**: Payment provider shows "Connected" status

---

### Step 3: Design Your Donation Section

#### 3.1 Navigate to Home Page

1. **Page dropdown** → Select **"Home"**
2. **Scroll** to where you want the donation section

#### 3.2 Add Required Elements

**Add these elements from "Add Elements" panel:**

1. **Four Buttons** for preset amounts:

   - Button 1: Text = "$10", ID = `amount10`
   - Button 2: Text = "$25", ID = `amount25`
   - Button 3: Text = "$50", ID = `amount50`
   - Button 4: Text = "$100", ID = `amount100`

2. **One Input Field** for custom amount:

   - Type = "Number"
   - Placeholder = "Enter amount"
   - ID = `customAmount`

3. **One Button** for donation action:

   - Text = "Donate Now"
   - ID = `donateButton`

4. **One Text Element** for status display:
   - Text = "Select amount"
   - ID = `selectedAmount`

#### 3.3 Set Element IDs (CRITICAL!)

**For each element:**

1. **Click** the element
2. **Properties panel** → Find **"Element ID"**
3. **Enter** the exact ID (see `config/element-ids.md`)
4. **No # symbol** - just the ID name

✅ **Checkpoint**: All elements have correct IDs set

---

### Step 4: Add Backend Code

1. **Velo sidebar** → **Backend** tab
2. **Click** → **"Add a new web module"**
3. **Name it exactly**: `payments.jsw`
4. **Delete** all existing code in the file
5. **Copy** the entire content from `backend/payments.jsw`
6. **Paste** into the Wix backend file
7. **Save** (Ctrl+S or Cmd+S)

✅ **Checkpoint**: Backend file saved without errors

---

### Step 5: Add Frontend Code

1. **Make sure** you're on the **Home page**
2. **Velo sidebar** → **Page Code** tab
3. **Delete** all existing code
4. **Copy** the entire content from `frontend/home-page.js`
5. **Paste** into the Wix page code editor
6. **Save** (Ctrl+S or Cmd+S)

✅ **Checkpoint**: Page code saved without errors

---

### Step 6: Style Your Donation Form (Optional)

#### Quick Styling Tips:

1. **Arrange buttons** in a row or grid
2. **Make buttons** same size and style
3. **Add spacing** between elements
4. **Choose colors** that match your site
5. **Test mobile** responsive design

#### Suggested Button Styling:

- **Size**: 100px wide × 50px high
- **Border**: 2px solid
- **Border radius**: 8px
- **Font**: Bold, 16px

---

### Step 7: Test Your Donation Form

#### 7.1 Preview Mode Test

1. **Click** → **"Preview"** button
2. **Test** each preset amount button
3. **Test** custom amount input
4. **Check** that "Selected: $XX" updates
5. **Verify** Donate button enables/disables

#### 7.2 Payment Test (Use Test Mode)

1. **Click** a donation amount
2. **Click** "Donate Now"
3. **Use test payment details**:
   - Test Card: 4242 4242 4242 4242
   - Expiry: Any future date
   - CVC: Any 3 digits
4. **Verify** payment flow works

✅ **Checkpoint**: All buttons work and payment flow completes

---

### Step 8: Publish Your Site

1. **Click** → **"Publish"** button
2. **Test** on the live site
3. **Share** with friends to test

---

## 🔧 Troubleshooting

### Common Issues:

#### "Element not found" errors:

- **Check** element IDs are set correctly
- **No typos** in ID names
- **No # symbol** in the ID field

#### Payment not working:

- **Verify** payment provider is connected
- **Check** you're on a premium plan
- **Test** with different payment methods

#### Code not running:

- **Refresh** the page
- **Check** browser console for errors
- **Verify** backend file is named exactly `payments.jsw`

#### Buttons not responding:

- **Check** element IDs match the code
- **Verify** page code is saved
- **Test** in preview mode first

---

## 🎨 Customization Options

### Change Preset Amounts:

1. **Edit button text** in Wix Editor
2. **Update code** in `frontend/home-page.js`:
   ```javascript
   // Change these lines:
   $w("#amount10").onClick(() => selectAmount(10));
   // To your preferred amounts:
   $w("#amount10").onClick(() => selectAmount(5));
   ```

### Change Currency:

1. **Backend code** → Change `currency: "USD"` to your currency
2. **Frontend code** → Update display text with your currency symbol

### Add Email Collection:

1. **Add input element** with ID `donorEmail`
2. **Uncomment** email sections in the code files

---

## 📞 Support

If you run into issues:

1. **Check** the troubleshooting section above
2. **Review** each step carefully
3. **Test** one element at a time
4. **Use browser console** to check for JavaScript errors

Remember: The code files in this project contain detailed comments explaining every function!
