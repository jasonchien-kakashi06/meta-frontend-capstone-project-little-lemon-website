// API URL from Meta https://raw.githubusercontent.com/courseraap/capstone/main/api.js
const seededRandom = function (seed) {
    var m = 2**35 - 31;
    var a = 185852;
    var s = seed % m;
    return function () {
        return (s = s * a % m) / m;
    };
}

// a list of available reservation times for the provided date
/**
 * 
 * @param {*} date 
 * @returns {Array} returns an array of time in string
 */
// ["17:00", "17:30", "18:00", "18:30", "20:00", "20:30"]
export const fetchAPI = function(date) {
    let result = [];
    // console.log("fetchAPI function");
    // console.log(`date ${date}`);
    // original API code
    // let random = seededRandom(date.getDate());
    
    const userDate = new Date(date);
    let random = seededRandom(userDate.getDate());

    for(let i = 17; i <= 22; i++) {
        if(random() < 0.5) {
            result.push(i + ':00');
        }
        if(random() < 0.5) {
            result.push(i + ':30');
        }
    }
    return result;
};

// accepts the bookingForm data as a parameter and will return true if the data was successfully submitted.
export const submitAPI = function(formData) {
    return true;
    // return false; // temporarily added for testing purpose
};