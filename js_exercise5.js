/*B6 ★★★ Which network? Without regular expressions, write network(phone) . A valid
number has 10 characters and starts with "07". Use slice(0, 3) : "078" or "079" → "MTN",
"072" or "073" → "Airtel", anything else → "Invalid number". Test: "0788123456" ,
"0731234567" , "0751234567" , "078812345" .
*/
function network(phone) {
    if (phone.length !== 10 || !phone.startsWith("07")) {
        return "Invalid number";
    }
    const prefix = phone.slice(0, 3);
    if (prefix === "078" || prefix === "079") {
        return "MTN";
    }   else if (prefix === "072" || prefix === "073") {
        return "Airtel";
    } else {
        return "Invalid number";
    }
}