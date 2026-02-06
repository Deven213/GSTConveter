# GST Converter PCF Control

A custom **PowerApps Component Framework (PCF)** control for **Dynamics 365** and **Power Apps** that provides a seamless GST (Goods and Services Tax) calculation experience.

## key Features

*   **Integrated Calculator**: Adds a sleek calculator icon to any numeric field. Clicking it opens a focused calculations popup.
*   **Dynamic GST Rates**: 
    *   Select from standard GST slabs (0%, 5%, 12%, 18%, 28%).
    *   **Custom Rates**: Fully supports typing in *any* custom percentage (e.g., 35%, 1.5%) directly in the dropdown.
*   **Real-time Calculation**: Automatically computes the `GST Amount` and `Total Amount` based on the `Base Amount` and `GST Percentage`.
*   **Native Design**: Built with **Fluent UI** to perfectly match the look and feel of standard Dynamics 365 fields. The main input field behaves just like a native control.
*   **Responsive**: Automatically adjusts to the full width of the form column.

## How It Works

1.  **Bind**: Add this control to any **Currency** or **Decimal** field on your form (usually the "Total Amount" field).
2.  **Usage**: 
    *   The field displays the final calculations (Total Amount).
    *   Click the **Calculator Icon** inside the field.
    *   A popup appears. Enter the **Base Amount**.
    *   Select or Type the **GST %**.
    *   The **GST Amount** and **Total Amount** update instantly.
    *   The value on the main form is automatically updated.

## Installation & Deployment

### Prerequisites
*   Microsoft Power Platform CLI (`pac`)
*   Node.js & npm

### Build Locally
1.  Clone this repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Build the project:
    ```bash
    npm run build
    ```

### Deploy to Environment
1.  Authenticate with your Dataverse environment:
    ```bash
    pac auth create --url https://your-org.crm.dynamics.com
    ```
2.  Push the control:
    ```bash
    pac pcf push --publisher-prefix dev
    ```

## Field Binding

| Property | Type | Description |
| :--- | :--- | :--- |
| `controlValue` | `Decimal` / `Currency` | The main field that stores the **Total Amount**. |

## Technologies Used
*   Typescript
*   React
*   Fluent UI (React Components v9)
*   PowerApps Component Framework (PCF)
