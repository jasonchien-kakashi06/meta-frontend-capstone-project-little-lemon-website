// converts "HH:MM" (24-hour) to a friendly 12-hour label 
// e.g. "22:00" -> "10pm"
export const formatTime12Hour = (time24) => {
    // "22:00"
    // hourStr = "22"
    // minuteStr = "00"
    const [hourStr, minuteStr = "00"] = time24.split(":");

    // hour24 = 22
    const hour24 = Number(hourStr);
    // period = pm
    const period = hour24 >= 12 ? "pm": "am";
    // what does this line of code do?
    // if hour24 % 12 === 0 then hour24 = hour24
    // otherwise hour24 = hour24 %12 = 22 % 12 = 10
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;

    // if the minutes === "00" then return the hour and period only -> "HHam" or "HHpm"
    // if the minutes !=== "00" then return the hour, minute and the period -> "HH:MMam" or "HH:MMpm"
    return minuteStr === "00" ? `${hour12}${period}`: `${hour12}:${minuteStr}${period}`;
};