const today = new Date();

function formatDate(date) {
    return new Intl.DateTimeFormat(
        "en-us",
        { weekday: "long" },

    ).format(date);
}



export default function Func() {
    return (
        <>
            <h1>Function is woring here {formatDate(today)}</h1>

        </>
    )
}