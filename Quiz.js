function month(monthNum) {
  let months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  if (monthNum == 1) {
    return months[0];
  } else if (monthNum == 2) {
    return months[1];
  } else if (monthNum == 3) {
    return months[2];
  } else if (monthNum == 4) {
    return months[3];
  } else if (monthNum == 5) {
    return months[4];
  } else if (monthNum == 6) {
    return months[5];
  } else if (monthNum == 7) {
    return months[6];
  } else if (monthNum == 8) {
    return months[7];
  } else if (monthNum == 9) {
    return months[8];
  } else if (monthNum == 10) {
    return months[9];
  } else if (monthNum == 11) {
    return months[10];
  } else if (monthNum == 12) {
    return months[11];
  } else {
    return 'Invalid Month';
  }
}

module.exports = month;