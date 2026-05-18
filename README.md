# Color Clock Widget

A simple, dynamic digital clock web application built with React and Vite using the `date-fns` library.

---

## Features

1. Live Time Tracking: Automatically renders and tracks the current date and time.
2. Component Architecture:Formatted neatly within an isolated, self-contained layout.

---

##  Core Concepts Demonstrated

### 1. Dependency Management via npm
 By running `npm install date-fns@2.30.0`, the package was added to (`package.json`) and downloaded locally into the `node_modules/` workspace directory.

### 2. Token-Based Date Formatting
Instead of manually manipulating raw JavaScript , the application passes a native `Date` object into the `date-fns` `format()` function:
- `eeee`: Full day name (e.g., Sunday)
- `MMMM`: Full month name (e.g., May)
- `dd`: Zero-padded calendar day
- `yyyy`: Four-digit calendar year
- `hh:mm:ss a`: 12-hour clock sequence with real-time seconds and an AM/PM marker


--- 
### SCREENSHOT OF THE DYNAMIC CLOCK.

![App Screenshot](images/screenshot.png "Main Screen") 
---

##  Installation & Setup

Follow these steps to clone and run this application locally:

1. Clone the repository 
2. **Navigate into the project directory:**
   ```bash
   cd color-clock

3. Install the required dependencies using npm install
4. Launch the local development server using npm run dev 