export function extractTime(dateString){
    const date= new Date(dateString);
    const hours= padZero(date.getHours());
    const minutes = padZero(date.getMinutes());
    return `${hours}:${minutes}`;
}

//helper func to pad single digit numbers w leading zero

function padZero(number){
    return number.toString().padStart(2,"0");
}