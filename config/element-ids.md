# Element IDs Configuration

## 📝 Required Element IDs for Wix Editor

When you add elements to your Wix home page, you MUST set these exact IDs:

### 🔘 Preset Amount Buttons

- **$10 Button**: ID = `amount10`
- **$25 Button**: ID = `amount25`
- **$50 Button**: ID = `amount50`
- **$100 Button**: ID = `amount100`

### 📝 Input Fields

- **Custom Amount Input**: ID = `customAmount`

### 🎯 Action Button

- **Donate Button**: ID = `donateButton`

### 📄 Text Elements

- **Selected Amount Display**: ID = `selectedAmount`

## 🎨 How to Set Element IDs in Wix Editor

### For Buttons:

1. Click on the button element
2. In the properties panel (right side), look for **"Element ID"**
3. Enter the exact ID from the list above
4. **Important**: No `#` symbol - just the ID name

### For Input Fields:

1. Click on the input element
2. Properties panel → **"Element ID"**
3. Enter `customAmount`
4. Also set **Input Type** to `Number`

### For Text Elements:

1. Click on the text element
2. Properties panel → **"Element ID"**
3. Enter `selectedAmount`

## ✅ Example Layout Structure

```
HOME PAGE DONATION SECTION:
┌─────────────────────────────────────────┐
│ 💝 Support Our Cause                   │
│                                         │
│ Choose Amount:                          │
│ [  $10  ] [  $25  ] [  $50  ] [ $100  ] │
│  amount10  amount25  amount50  amount100 │
│                                         │
│ Or enter custom amount:                 │
│ [________________] (customAmount)        │
│                                         │
│ Selected: $____ (selectedAmount)        │
│                                         │
│      [ DONATE NOW ] (donateButton)      │
└─────────────────────────────────────────┘
```

## 🚨 Common Mistakes to Avoid

❌ **DON'T include the # symbol** in the ID field
✅ Use: `amount10`
❌ Don't use: `#amount10`

❌ **DON'T use spaces** in IDs
✅ Use: `donateButton`
❌ Don't use: `donate button`

❌ **DON'T change the ID names** - they must match exactly
✅ Use: `customAmount`
❌ Don't use: `custom_amount` or `customamount`

## 🔧 Optional: Additional Elements

If you want to collect donor information, add these optional elements:

### Optional Email Collection:

- **Email Input**: ID = `donorEmail`
- **Name Input**: ID = `donorName`

### Optional Recurring Donation:

- **Recurring Checkbox**: ID = `recurringCheckbox`
- **Frequency Dropdown**: ID = `frequencyDropdown`

## 📱 Mobile Design Tips

- Make buttons large enough for mobile taps (minimum 44px height)
- Stack buttons vertically on mobile screens
- Ensure input fields are easily tappable
- Test on preview mode with mobile view
