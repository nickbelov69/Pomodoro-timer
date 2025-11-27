export default function StartButton ({label, onClick}) {
    return (
        <button onClick={onClick}>
            {label}
        </button>
    );
}