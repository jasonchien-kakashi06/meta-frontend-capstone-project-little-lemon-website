// converts "HH:MM" (24-hour) to a friendly 12-hour label eg. "22:00" -> "10pm"
/**
 * 
 * @param {String} time24 
 * @return {String } 12hourTime
 */
export function formatTime12Hour(time24) {
    
    const [hourStr, minuteStr = "00"] = time24.split(":");
    const hour24 = Number(hourStr);
    let period = "";
    
    if(hour24 === 24) { // edge case for midnight
        period = "am";
    } else if (hour24 >= 12) {
        period = "pm";
    } else {
        period = "am";
    }

    const new_hour12 = hour24%12 === 0 ? 12: hour24 % 12;

    const hour12_format = minuteStr === "00" ? `${new_hour12}${period}`: `${new_hour12}:${minuteStr}${period}`;

    return hour12_format;

}