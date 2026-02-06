import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { GSTConverter, IGSTConverterProps } from "./GSTConverter";
import * as React from "react";

export class GSTConverterControl implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private currentTotal: number | null = null;

    /**
     * Empty constructor.
     */
    constructor() {
        // Empty
    }

    /**
     * Used to initialize the control instance.
     */
    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        // Initialize current total from the existing field value if present
        if (context.parameters.controlValue.raw !== null) {
            this.currentTotal = context.parameters.controlValue.raw;
        }
    }

    /**
     * Called when any value in the property bag has changed.
     */
    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        const props: IGSTConverterProps = {
            initialValue: context.parameters.controlValue.raw,
            onOutputChange: this.handleOutputChange.bind(this),
            isControlDisabled: context.mode.isControlDisabled,
            isControlVisible: context.mode.isVisible
        };

        return React.createElement(
            GSTConverter, props
        );
    }

    private handleOutputChange(newValue: number): void {
        if (this.currentTotal !== newValue) {
            this.currentTotal = newValue;
            this.notifyOutputChanged();
        }
    }

    /**
     * It is called by the framework prior to a control receiving new data.
     */
    public getOutputs(): IOutputs {
        return {
            controlValue: this.currentTotal ?? undefined
        };
    }

    /**
     * Called when the control is to be removed from the DOM tree.
     */
    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
