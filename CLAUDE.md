# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Single-page HTML application (`vg2.html`) for insurance document comparison. Users upload PDF files for up to 4 insurance providers (A, B, C, D), select a comparison prompt, and receive a generated comparison PDF.

## Architecture

### Single File Structure
The entire application is contained in `vg2.html`:
- **SDK Integration**: Uses `element_sdk.js` and `data_sdk.js` for embedding/theming
- **Styling**: Tailwind CSS via CDN + custom CSS for animations and upload zones
- **State Management**: Global variables (`leftFiles`, `rightFiles`, `cFiles`, `dFiles`, `menuOptions`, `selectedPrompt`, `fullHistoryData`)

### Key Components

**Configuration System** (vg2.html:63-75)
- `defaultConfig` object defines all customizable UI properties
- `onConfigChange()` applies theme changes by directly manipulating DOM element styles
- Element SDK integration maps config to capabilities (recolorables, fontEditable, etc.)

**File Upload System**
- Four independent upload zones (A/left, B/right, C, D)
- Drag-and-drop + click-to-browse support
- Files stored in separate arrays per section
- Each zone managed by `setupUploadZone()` with identical logic

**API Integration**
- **Submit endpoint**: `POST https://n8n-nocodb.auralesen.at/webhook-test/vg2`
  - Sends FormData with files using indexed naming (`links_0`, `rechts_1`, `c_2`, `d_3`)
  - Includes metadata counts and selected prompt details
  - Returns base64-encoded PDF in `result[0].data`
- **Menu endpoint**: `GET https://n8n-nocodb.auralesen.at/webhook/menu`
  - Loads prompt options (Title, kurzbezeichnung, prompt text)
- **History endpoint**: `GET https://n8n-nocodb.auralesen.at/webhook/hist`
  - Returns previous comparisons with download links
- **Authentication**: All requests use `Authorization: Bearer wert1234` header

### Important Functions

- `renderApp()` - Initial DOM generation with inline styles based on config
- `onConfigChange()` - Updates all element styles when config changes (called by Element SDK)
- `handleSubmit()` - Assembles FormData with indexed file fields, sends to n8n webhook, displays result PDF
- `displayPDF()` - Creates iframe viewer and download button for returned base64 PDF
- `loadHistoryData()` - Fetches and displays history with date/title filtering

### State Flow

1. Page loads → `renderApp()` creates DOM → `loadMenuOptions()` populates prompt dropdown
2. User uploads files → stored in `leftFiles`/`rightFiles`/`cFiles`/`dFiles` arrays
3. User selects prompt → stored in `selectedPrompt` object
4. Submit → `handleSubmit()` creates FormData with indexed fields → POST to webhook
5. Response → `displayPDF()` renders base64 PDF in iframe

## Technical Notes

- No build process - pure HTML/JS served directly
- All styling applied via inline styles for SDK compatibility
- File naming pattern in FormData: `{section}_{index}` (e.g., `links_0`, `rechts_1`, `c_0`, `d_2`)
- Config changes require traversing DOM to update all matching elements (no reactive framework)
- History modal uses client-side filtering on full dataset loaded at modal open
