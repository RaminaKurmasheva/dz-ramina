const addressLat = 20
const addressLong = 30
const positionLat = 5
const positionLong = 10
const R = 6371000

let dLat = (addressLat-positionLat)*0.0174533;
let dLon = (addressLong-positionLong)*0.0174533;
let phiMean = ((addressLat + positionLat)/2) * 0.0174533;

let dx = R * Math.cos(phiMean)*dLon;
let dy = R * dLat;

let d = Math.hypot(dx+dy);
console.log(d);