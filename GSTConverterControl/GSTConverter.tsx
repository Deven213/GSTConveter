import * as React from 'react';
import { FluentProvider, webLightTheme, Label, Input, Combobox, Option, SelectionEvents, OptionOnSelectData, Text, useId, Button, Popover, PopoverSurface, PopoverTrigger } from '@fluentui/react-components';
import { Calculator20Regular } from '@fluentui/react-icons';

export interface IGSTConverterProps {
    initialValue?: number | null;
    onOutputChange: (newValue: number) => void;
    isControlDisabled: boolean;
    isControlVisible: boolean;
}

const GST_OPTIONS = [
    { key: '0%', text: '0%' },
    { key: '5%', text: '5%' },
    { key: '12%', text: '12%' },
    { key: '18%', text: '18%' },
    { key: '28%', text: '28%' }
];

export const GSTConverter: React.FC<IGSTConverterProps> = (props) => {
    const { initialValue, onOutputChange, isControlDisabled } = props;

    // Initialize state
    const [baseAmount, setBaseAmount] = React.useState<number | string>(initialValue ?? '');
    const [gstPercent, setGstPercent] = React.useState<number | string>(0);
    const [gstAmount, setGstAmount] = React.useState<number>(0);
    const [totalAmount, setTotalAmount] = React.useState<number>(initialValue ?? 0);

    const baseId = useId('base-input');
    const gstId = useId('gst-combobox');
    const gstAmountId = useId('gst-amount-input');

    // Effect: Calculate totals when Base or GST changes
    React.useEffect(() => {
        const base = baseAmount === '' ? 0 : parseFloat(baseAmount.toString());
        const pct = gstPercent === '' ? 0 : parseFloat(gstPercent.toString());

        // Handle NaN if user types bad input
        const validBase = isNaN(base) ? 0 : base;
        const validPct = isNaN(pct) ? 0 : pct;

        const calculatedGst = (validBase * validPct) / 100;
        const calculatedTotal = validBase + calculatedGst;

        setGstAmount(calculatedGst);
        setTotalAmount(calculatedTotal);

        if (calculatedTotal !== initialValue) {
            onOutputChange(calculatedTotal);
        }
    }, [baseAmount, gstPercent]);

    // Effect: Handle external updates
    React.useEffect(() => {
        if (initialValue !== undefined && initialValue !== null) {
            if (Math.abs(initialValue - totalAmount) > 0.01) {
                setBaseAmount(initialValue);
                setGstPercent(0);
                setTotalAmount(initialValue);
            }
        }
    }, [initialValue]);

    const onBaseChange = (ev: React.ChangeEvent<HTMLInputElement>, data: { value: string }) => {
        // Allow typing, but maybe validate on blur or just let parseFloat handle it
        setBaseAmount(data.value);
    };

    const onGstOptionSelect = (ev: SelectionEvents, data: OptionOnSelectData) => {
        if (data.optionValue) {
            setGstPercent(data.optionValue);
        }
    };

    const onGstInputChange = (ev: React.ChangeEvent<HTMLInputElement>, data?: { value: string }) => {
        setGstPercent(data?.value ?? ev.target.value);
    };

    const onMainInputChange = (ev: React.ChangeEvent<HTMLInputElement>, data: { value: string }) => {
        const val = parseFloat(data.value);
        if (isNaN(val)) return;
        setBaseAmount(val);
        setGstPercent(0);
    };

    return (
        <FluentProvider theme={webLightTheme} style={{ width: '100%', display: 'block' }}>
            <Input
                type="number"
                value={totalAmount.toFixed(2)}
                onChange={onMainInputChange}
                disabled={isControlDisabled}
                placeholder="Total Amount"
                style={{ width: '100%' }}
                contentAfter={
                    <Popover withArrow trapFocus positioning="below-end">
                        <PopoverTrigger disableButtonEnhancement>
                            <Button
                                appearance="transparent"
                                icon={<Calculator20Regular />}
                                aria-label="Open GST Calculator"
                                disabled={isControlDisabled}
                                size="small"
                            />
                        </PopoverTrigger>

                        <PopoverSurface tabIndex={-1}>
                            <div className="gst-converter-container" style={{ minWidth: '300px', border: 'none' }}>
                                <Text size={400} weight="semibold" style={{ marginBottom: '12px', display: 'block' }}>
                                    GST Calculator
                                </Text>
                                <div className="gst-converter-row">
                                    <div className="gst-converter-field">
                                        <Label htmlFor={baseId}>Base Amount</Label>
                                        <Input
                                            id={baseId}
                                            type="number"
                                            value={baseAmount.toString()}
                                            onChange={onBaseChange}
                                            disabled={isControlDisabled}
                                            placeholder="Enter Amount"
                                        />
                                    </div>
                                    <div className="gst-converter-field">
                                        <Label htmlFor={gstId}>GST %</Label>
                                        <Combobox
                                            id={gstId}
                                            aria-label="Select or Enter GST Percentage"
                                            freeform
                                            value={gstPercent.toString()}
                                            onOptionSelect={onGstOptionSelect}
                                            onChange={onGstInputChange}
                                            disabled={isControlDisabled}
                                            placeholder="Select or Enter"
                                        >
                                            {GST_OPTIONS.map((option) => (
                                                <Option key={option.key} text={option.text} value={option.key}>
                                                    {option.text}
                                                </Option>
                                            ))}
                                        </Combobox>
                                    </div>
                                </div>

                                <div className="gst-converter-row gst-breakdown">
                                    <div className="gst-converter-field">
                                        <Label htmlFor={gstAmountId}>GST Amount</Label>
                                        <Input
                                            id={gstAmountId}
                                            type="number"
                                            value={gstAmount.toFixed(2)}
                                            readOnly
                                            style={{ backgroundColor: '#f3f2f1' }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </PopoverSurface>
                    </Popover>
                }
            />
        </FluentProvider>
    );
};
