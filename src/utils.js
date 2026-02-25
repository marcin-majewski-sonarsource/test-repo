// Security issue: eval usage
function evaluateCode(code) {
  return eval(code);
}

// Bug: potential null pointer
function processUser(user) {
  return user.name.toUpperCase();
}

// Code smell: duplicated code
function calculateDiscount1(price) {
  if (price > 100) {
    return price * 0.9;
  } else if (price > 50) {
    return price * 0.95;
  } else {
    return price;
  }
}

function calculateDiscount2(amount) {
  if (amount > 100) {
    return amount * 0.9;
  } else if (amount > 50) {
    return amount * 0.95;
  } else {
    return amount;
  }
}

// Security issue: insecure random
function generateToken() {
  return Math.random().toString(36).substring(7);
}

// Bug: comparison with NaN
function checkValue(val) {
  if (val === NaN) {
    return "Not a number";
  }
  return val;
}

module.exports = {
  evaluateCode,
  processUser,
  calculateDiscount1,
  calculateDiscount2,
  generateToken,
  checkValue
};
