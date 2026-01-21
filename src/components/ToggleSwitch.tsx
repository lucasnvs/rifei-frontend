interface ToggleSwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    info?: string | React.ReactNode;
}

export default function ToggleSwitch({ checked, onChange, label, info }: ToggleSwitchProps) {
    return (
        <div className="flex items-start gap-3">
            <button
                type="button"
                onClick={() => onChange(!checked)}
                className={`
                    relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                    ${checked ? 'bg-green-500' : 'bg-gray-300'}
                `}
            >
                <span
                    className={`
                        inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-md
                        ${checked ? 'translate-x-6' : 'translate-x-1'}
                    `}
                />
            </button>
            {label && (
                <div className="flex-1">
                    <label 
                        onClick={() => onChange(!checked)}
                        className="text-sm font-medium text-gray-700 cursor-pointer block"
                    >
                        {label}
                    </label>
                    {info && (
                        <div className="text-xs text-gray-500 mt-0.5">{info}</div>
                    )}
                </div>
            )}
        </div>
    );
}
