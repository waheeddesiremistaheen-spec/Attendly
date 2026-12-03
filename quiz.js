function getMonthName(month) {
    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];

    if (month >= 1 && month <= 12) {
        return months[month - 1];
    } else {
        return "Invalid Month";
    }
}

module.exports = getMonthName;
getMonthName(1)
getMonthName(2)
getMonthName(3)
getMonthName(4)
getMonthName(5)
getMonthName(6)
getMonthName(7)
getMonthName(8)
getMonthName(9)
getMonthName(10)
getMonthName(11)
getMonthName(12)