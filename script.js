// ==========================================
// JavaScript Assignment #4 - Logical Operators
// ==========================================

// ------------------------------------------
// Step 2: Logical AND (&&) - Exam Entry
// ------------------------------------------
// Student can enter ONLY if age is 18 or above AND feePaid is true.
let age = 19;
let feePaid = true;

let canEnterExam = age >= 18 && feePaid;
console.log("--- Step 2: Logical AND (&&) ---");
console.log("Age:", age, "| Fee Paid:", feePaid);
console.log("Can enter exam (boolean):", canEnterExam); // true because 19 >= 18 is true AND feePaid is true
console.log("Result:", canEnterExam ? "Allowed" : "Not Allowed");

// ------------------------------------------
// Step 3: Logical OR (||) - User Login
// ------------------------------------------
// User can log in if emailCorrect is true OR phoneCorrect is true.
let emailCorrect = false;
let phoneCorrect = true;

let canLogin = emailCorrect || phoneCorrect;
console.log("\n--- Step 3: Logical OR (||) ---");
console.log("Email Correct:", emailCorrect, "| Phone Correct:", phoneCorrect);
console.log("Can login (boolean):", canLogin); // true because phoneCorrect is true (OR needs only one true)
console.log("Result:", canLogin ? "Login Allowed" : "Login Denied");

// ------------------------------------------
// Step 4: Logical NOT (!) - Website Access
// ------------------------------------------
// The ! operator reverses a boolean value (!false -> true, !true -> false).
let isBlocked = false;

let hasAccess = !isBlocked;
console.log("\n--- Step 4: Logical NOT (!) ---");
console.log("Is Blocked:", isBlocked);
console.log("Has access (boolean):", hasAccess); // true because !false reverses to true
console.log("Result:", hasAccess ? "Access allowed" : "Access denied");

// ------------------------------------------
// Step 5: Combine Logical Operators - Discount
// ------------------------------------------
// User gets a special discount if logged in AND (premium member OR has a coupon).
let isLoggedIn = true;
let isPremium = false;
let hasCoupon = true;

let getsDiscount = isLoggedIn && (isPremium || hasCoupon);
console.log("\n--- Step 5: Combined (&& and ||) ---");
console.log(
  "Logged In:",
  isLoggedIn,
  "| Premium:",
  isPremium,
  "| Has Coupon:",
  hasCoupon,
);
console.log("Gets special discount (boolean):", getsDiscount); // true because isLoggedIn is true AND (false || true) is true
console.log(
  "Result:",
  getsDiscount ? "Special Discount Applied" : "No Discount",
);

// ------------------------------------------
// Step 6: Practice Task (Changed Values)
// ------------------------------------------
console.log("\n--- Step 6: Practice Task (Testing Different Values) ---");

// Test 1: AND (&&) with unpaid fee
age = 19;
feePaid = false;
canEnterExam = age >= 18 && feePaid;
console.log(
  "Test 1 (AND - fee unpaid):",
  canEnterExam,
  "->",
  canEnterExam ? "Allowed" : "Not Allowed",
);
// Result is false because && requires BOTH conditions to be true; feePaid is false even though age >= 18 is true.

// Test 2: OR (||) with both email and phone wrong
emailCorrect = false;
phoneCorrect = false;
canLogin = emailCorrect || phoneCorrect;
console.log(
  "Test 2 (OR - both wrong):",
  canLogin,
  "->",
  canLogin ? "Login Allowed" : "Login Denied",
);
// Result is false because || returns false ONLY when every condition is false.

// Test 3: NOT (!) with a blocked user
isBlocked = true;
hasAccess = !isBlocked;
console.log(
  "Test 3 (NOT - user blocked):",
  hasAccess,
  "->",
  hasAccess ? "Access allowed" : "Access denied",
);
// Result is false because !true reverses the value to false, denying website access.

// Test 4: Combined (&& and ||) when user is NOT logged in (even with premium and coupon)
isLoggedIn = false;
isPremium = true;
hasCoupon = true;
getsDiscount = isLoggedIn && (isPremium || hasCoupon);
console.log(
  "Test 4 (Combined - not logged in):",
  getsDiscount,
  "->",
  getsDiscount ? "Special Discount Applied" : "No Discount",
);
// Result is false because (true || true) is true, but isLoggedIn is false, and false && true equals false.

// Test 5: Combined (&& and ||) when logged in, NOT premium, and NO coupon
isLoggedIn = true;
isPremium = false;
hasCoupon = false;
getsDiscount = isLoggedIn && (isPremium || hasCoupon);
console.log(
  "Test 5 (Combined - no premium/coupon):",
  getsDiscount,
  "->",
  getsDiscount ? "Special Discount Applied" : "No Discount",
);
// Result is false because (false || false) is false, and true && false equals false.
