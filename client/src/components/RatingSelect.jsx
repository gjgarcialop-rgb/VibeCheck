// Reusable 1-to-5 dropdown used for each student rating category.
function RatingSelect({ label, value, onChange, id }) {
    return (
        <>
            <label htmlFor={id}>{label}</label>

            <select
                id={id}
                value={value}
                onChange={(e) => onChange(e.target.value)}
            >
                {[1, 2, 3, 4, 5].map((number) => (
                    <option key={number} value={number}>
                        {number} / 5
                    </option>
                ))}
            </select>
        </>
    );
}

export default RatingSelect;
