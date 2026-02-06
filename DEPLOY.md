# GST Converter PCF Control

This is a PowerApps Component Framework (PCF) control for Dynamics 365 / Dataverse that provides a UI for calculating GST.

## Features
- **Input Base Amount**: User enters the amount before tax.
- **Select GST %**: Dropdown options (0%, 5%, 12%, 18%, 28%).
- **Real-time Calculation**: Automatically updates GST Amount and Total Amount.
- **Data Binding**: The **Total Amount** is bound to the CRM field (Currency or Number).
- **Fluent UI**: Uses standard controls for a native look and feel.

## Project Structure
- `ControlManifest.Input.xml`: Defines the control properties and binding.
- `index.ts`: The main entry point that bridges the React component with the PCF framework.
- `GSTConverter.tsx`: The React component containing the UI loop and business logic.
- `css/GSTConverterControl.css`: Styles for the breakdown display.

## Calculation Logic
The control uses the following formula:
```typescript
GST Amount = (Base Amount * GST %) / 100
Total Amount = Base Amount + GST Amount
```
*Note: The control outputs the Total Amount to the bound field.*

## Deployment Notes

### 1. Build the Control
Run the following command to build the project and verify no errors:
```bash
npm run build
```

### 2. Create and Import Solution (Recommended)
To deploy to your environment, creating a solution package is recommended.

Inside a new folder (e.g. `solutions`):
```bash
pac solution init --publisher-name GSTProducer --publisher-prefix gst
pac solution add-reference --path ..\GSTConverterControl
dotnet build
```
The generated `.zip` file in `bin/Debug` can be imported into Dataverse via the Maker Portal (make.powerapps.com).

### 3. CRM Binding
1. Open your Solution in the Maker Portal.
2. Open the **Form** where you want to add the control (e.g., Invoice Line Form).
3. Select a **Currency** or **Number** field (e.g., `Extended Amount` or a custom field).
4. In the Properties panel on the right, expand **Components**.
5. Click **+ Component** -> **Get More Components**.
6. Select **GSTConverterControl** (if deployed directly via `pac pcf push`) or find it in the list.
7. Set the control to be visible on Web, Tablet, and Mobile.
8. **Save** and **Publish** the form.

### 4. Direct Push (Dev Only)
For quick testing in a development environment:
```bash
pac pcf push --publisher-prefix gst --url <Your-Org-URL>
```
*(Requires authentication via `pac auth create` first)*
