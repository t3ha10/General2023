function getToday() {
    const d = new Date();
    const currentDate = d.getDate();
    const currentMonth = d.getMonth() + 1;
    const currentYear = d.getFullYear();
    return {
        "date": currentDate,
        "month": currentMonth,
        "year": currentYear,
    }
}
function displayNumberAsText(number) {
    if (number < 10) {
        return "0" + number;
    }
    return "" + number;
}