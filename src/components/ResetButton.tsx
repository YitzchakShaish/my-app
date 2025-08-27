

export default function ResetButton({ onClick }: { onClick: any }) {
    return (
        <button className="mood-btn reset" onClick={onClick}>
            Reset
        </button>
    );
}
