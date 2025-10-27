// =====================================
// জাভাস্ক্রিপ্ট অপারেটর ডেমো
// =====================================

console.log("console log from operator.js");

// =====================================
// ১. গণিতের অপারেটর (Arithmetic Operators)
// =====================================
// এই অপারেটর গুলি মাথার গণনা করতে ব্যবহৃত হয়

let a = 10; // ১০ সংখ্যা রাখলাম
let b = 3; // ৩ সংখ্যা রাখলাম

console.log("যোগ:", a + b); // ১০ + ৩ = ১৩
console.log("বিয়োগ:", a - b); // ১০ - ৩ = ৭
console.log("গুণ:", a * b); // ১০ × ৩ = ৩০
console.log("ভাগ:", a / b); // ১০ ÷ ৩ = ৩.৩৩...
console.log("ভাগের বাকি:", a % b); // ১০ এর ভাগে বাকি ১

// Assignment Operators
let c = 5;
c += 2;
console.log("Assignment (c += 2):", c);

// Comparison Operators
console.log("Equal (a == b):", a == b);
console.log("Not Equal (a != b):", a != b);
console.log("Greater Than (a > b):", a > b);
console.log("Less Than (a < b):", a < b);

// Logical Operators
let x = true;
let y = false;
console.log("Logical AND (x && y):", x && y);
console.log("Logical OR (x || y):", x || y);
console.log("Logical NOT (!x):", !x);

// Increment and Decrement Operators
let d = 7;
console.log("Increment (d++):", d++);
console.log("Decrement (d--):", d--);
console.log("Final value of d:", d);

// Ternary Operator
let age = 20;
let canVote = age >= 18 ? "Yes" : "No";
console.log("Can vote:", canVote);

// Typeof Operator
console.log("Type of a:", typeof a);
console.log("Type of x:", typeof x);

// Strict Equality Operator
let person1 = {
  name: "John",
  age: 30,
};
let person2 = {
  name: "John",
  age: 30,
};

if (person1 === person2) {
  console.log("person1 and person2 are the same object.");
}

// problem solving by using operators

// ### বাস্তব পরিস্থিতি:
// আপনি একজন ব্যাংকার। একজন গ্রাহক লোনের জন্য আবেদন করেছে। আপনাকে সিদ্ধান্ত নিতে হবে লোন দেবেন কিনা।

// **অনুমোদনের শর্ত:**
// - বয়স কমপক্ষে ২১ বছর হতে হবে
// - এবং বার্ষিক আয় ৩ লক্ষ টাকার বেশি হতে হবে
// - এবং কোনো পূর্ববর্তী ঋণ না থাকা উচিত

// ### সমাধান কোড:

const customer = {
  name: "Rahim",
  age: 25,
  annualIncome: 350000,
  hasPreviousLoan: false,
};

// =====================================
// লোন অনুমোদন লজিক - বিস্তারিত ব্যাখ্যা
// =====================================

// শর্ত ১: customer.age >= 21
// ব্যাখ্যা: গ্রাহকের বয়স কমপক্ষে ২১ বছর হতে হবে

// শর্ত ২: customer.annualIncome > 300000
// ব্যাখ্যা: গ্রাহকের বার্ষিক আয় ৩ লক্ষ টাকার বেশি হতে হবে

// শর্ত ৩: !customer.hasPreviousLoan
// ⚠️ এটি কি? কেন এভাবে লেখা হয়েছে?
//
// ব্যাখ্যা:
// 1. customer.hasPreviousLoan = কোনো পূর্ববর্তী ঋণ আছে কিনা
//    - যদি সত্য (true) = পূর্ববর্তী ঋণ আছে
//    - যদি মিথ্যা (false) = পূর্ববর্তী ঋণ নেই
//
// 2. ! (NOT) অপারেটর = উল্টা করে দেয়
//    - !true = false
//    - !false = true
//
// 3. !customer.hasPreviousLoan = "পূর্ববর্তী ঋণ নেই"
//    - যদি customer.hasPreviousLoan = false (ঋণ নেই)
//    - তাহলে !customer.hasPreviousLoan = true (লোন দিতে পারি)
//
// উদাহরণ:
// customer.hasPreviousLoan = false
// !customer.hasPreviousLoan = !false = true ✓

// বাস্তব উদাহরণ:
console.log("\n=== !customer.hasPreviousLoan ব্যাখ্যা ===");
console.log("customer.hasPreviousLoan:", customer.hasPreviousLoan); // false
console.log("!customer.hasPreviousLoan:", !customer.hasPreviousLoan); // true
console.log("অর্থ: গ্রাহকের পূর্ববর্তী ঋণ নেই, তাই লোন দেওয়া যাবে");

// বিকল্প উপায় (একই কিন্তু স্পষ্টতর):
// if(customer.age >= 21 && customer.annualIncome > 300000 && customer.hasPreviousLoan === false) {
//     // এটি একই ফলাফল দেয় কিন্তু একটু দীর্ঘ

// আসল লোন অনুমোদন লজিক
if (
  customer.age >= 21 &&
  customer.annualIncome > 300000 &&
  !customer.hasPreviousLoan
) {
  console.log(`\n✅ লোন অনুমোদিত হয়েছে, ${customer.name}।`);
} else {
  console.log(
    `\n❌ দুঃখিত, ${customer.name}। আপনার লোন আবেদন প্রত্যাখ্যাত হয়েছে।`
  );
}

// ---

// ## সমস্যা ২: অনলাইন শপিং - বিশেষ ছাড়

// ### বাস্তব পরিস্থিতি:
// একটি অনলাইন শপ বিশেষ ছাড় দিচ্ছে। কিছু শর্ত পূরণ করলে গ্রাহকরা ছাড় পাবে।

// **ছাড়ের শর্ত:**
// - মোট কেনাকাটা ৫০০০ টাকার বেশি অথবা
// - গ্রাহক একজন VIP সদস্য হলে

// ### সমাধান কোড:

const order = {
  customerName: "Karim",
  totalAmount: 4500,
  isVIPMember: true,
};

if (order.totalAmount > 5000 || order.isVIPMember) {
  console.log(`\n✅ বিশেষ ছাড় প্রযোজ্য হয়েছে, ${order.customerName}।`);
} else {
  console.log(
    `\n❌ দুঃখিত, ${order.customerName}। আপনি বিশেষ ছাড়ের জন্য যোগ্য নন।`
  );
}

// ## সমস্যা ৩: সিনেমা টিকিট বুকিং - বয়স সীমাবদ্ধতা

// ### বাস্তব পরিস্থিতি:
// একটি সিনেমা হল তিন ধরনের সিনেমা দেখাচ্ছে বিভিন্ন বয়সের জন্য।

// **সিনেমার ধরন:**
// - **শিশু সিনেমা**: যেকোনো বয়সের জন্য
// - **পরিবার সিনেমা**: ১৩ বছরের বেশি বয়সের জন্য
// - **প্রাপ্তবয়স্ক সিনেমা**: ১৮ বছরের বেশি বয়সের জন্য

// ### সমাধান কোড:

const viewer = {
  name: "Sadia",
  age: 10,
};

if (viewer.age < 13) {
  console.log(`\n🎬 ${viewer.name}, আপনি শিশু সিনেমা দেখতে পারেন।`);
} else if (viewer.age >= 13 && viewer.age < 18) {
  console.log(`\n🎬 ${viewer.name}, আপনি পরিবার সিনেমা দেখতে পারেন।`);
} else {
  console.log(`\n🎬 ${viewer.name}, আপনি প্রাপ্তবয়স্ক সিনেমা দেখতে পারেন।`);
}

// ## সমস্যা ৪: ড্রাইভিং লাইসেন্স আবেদন

// ### বাস্তব পরিস্থিতি:
// ড্রাইভিং লাইসেন্সের জন্য আবেদন করা হচ্ছে। নির্দিষ্ট শর্ত পূরণ করতে হবে।

// **আবেদনের শর্ত:**
// - বয়স কমপক্ষে ১৮ বছর হতে হবে
// - এবং চোখের দৃষ্টি ভালো হতে হবে (20/20 বা তার ভালো)
// - এবং কোনো গুরুতর অপরাধের রেকর্ড না থাকা উচিত

// ### সমাধান কোড:

const applicant = {
  name: "Rasel",
  age: 20,
  vision: "20/20",
  hasCriminalRecord: false,
};

if (
  applicant.age >= 18 &&
  applicant.vision == "20/20" &&
  !applicant.hasCriminalRecord
) {
  console.log(
    `\n✅ ড্রাইভিং লাইসেন্সের জন্য আবেদন অনুমোদিত হয়েছে, ${applicant.name}।`
  );
} else {
  console.log(
    `\n❌ দুঃখিত, ${applicant.name}। আপনার ড্রাইভিং লাইসেন্সের আবেদন প্রত্যাখ্যাত হয়েছে।`
  );
}

// =================================================================
//## সমস্যা ৬: ই-কমার্স পেমেন্ট প্রক্রিয়া

// ### বাস্তব পরিস্থিতি:
// একটি অনলাইন স্টোর পেমেন্ট প্রক্রিয়া করার সময় নিরাপত্তা যাচাই করছে।

// **পেমেন্ট গ্রহণের শর্ত:**
// - কার্ডের মেয়াদ শেষ না হওয়া উচিত
// - এবং কার্ডের হোল্ডার নাম অর্ডারের সাথে মিলতে হবে
// - এবং অ্যাকাউন্টে পর্যাপ্ত ব্যালেন্স থাকতে হবে

// ### সমাধান কোড:

const payment1 = {
  cardHolderName: "Nabila",
  cardExpiryDate: "2025-12-31",
  accountBalance: 10000,
};

const payment2 = {
  cardHolderName: "Rahim",
  cardExpiryDate: "2023-05-31",
  accountBalance: 3000,
};

function isPayment(payment, name) {
  if (
    payment.cardExpiryDate > "2024-06-01" &&
    payment.cardHolderName === name &&
    payment.accountBalance >= 5000
  ) {
    console.log(`\n✅ পেমেন্ট সফল হয়েছে, ${payment.cardHolderName}।`);
  } else {
    console.log(
      `\n❌ দুঃখিত, ${payment.cardHolderName}। আপনার পেমেন্ট প্রক্রিয়া ব্যর্থ হয়েছে।`
    );
  }
}

isPayment(payment1, "Nabila"); // সঠিক নাম
isPayment(payment2, "Rahim"); // ভুল নাম


//================================
// 4. Write a program for the Traffic Light Simulation.
// Red Light... Green Light... Let's Play!

//  Create a color variable.
//  Based on the color variable's value print in the console if a traveller needs to STOP or GO. The Red color is for STOP and the Green color is for GO

// sulution code:

const trafficLight = "Green"; // Change this value to "Green" or "Yellow" to test different scenarios

if(trafficLight ==="Red"){
    console.log("STOP");
}else if(trafficLight==="Green"){
    console.log("GO");
}else if(trafficLight==="Yellow"){
    console.log("SLOW DOWN");
}else{
    console.log("Invalid color");
}


// =====================================
// 1. Odd or Even?
//  Take a number and find if the number is an odd or even number.
//  Print the number and result in the console.


const number = 2; // Change this value to test different numbers

if(number % 2 ===0){
    console.log(number, "is an Even number");
}else{
    console.log(number, "is an Odd number");  
}


// =====================================

// 3. Calculate CTC with a Bonus
// Let's calculate how much you earn from your office.

//  You get 12,300 rupees as your monthly salary.
//  You get a 20% bonus on your annual salary.
//  How much money do you make per annum as a CTC?

const monthlySalary = 12300;
const annualSalary = monthlySalary * 12;
const bonus = annualSalary * 0.20;
const ctc = annualSalary + bonus;

console.log("Your CTC is:", ctc, "rupees per annum.");


// 5. Create an Electricity Bill Calculator
// Let's calculate how much you pay for electricity bills per month and annually.

//  Create a units variable. Based on this value you will calculate the total electricity bill for a months.
//  If each day you consume the units and each unit cost 150 rupees, how much will you be charged per month?
//  If there is a 20% discount on the annual payment, how much will you be charged for an annual payment?


const unitsPerDay = 10; // Change this value to test different consumption
const costPerUnit = 150;
const daysInMonth = 30;

const monthlyBill = unitsPerDay * costPerUnit * daysInMonth;
const annualBill = monthlyBill * 12;
const discountedAnnualBill = annualBill * 0.80;

console.log("Your monthly electricity bill is:", monthlyBill, "rupees.");
console.log("Your annual electricity bill is:", annualBill, "rupees.");
console.log("Your discounted annual electricity bill is:", discountedAnnualBill, "rupees.");


// 7. Max of Three Numbers
// Find the max number from the lot.

//  Take three numbers and assign them to variables p, q, and r.
//  Now find the maximum of these three numbers using the comparison operators.

const p = 45; // Change this value to test different numbers
const q = 78;
const r = 12;

let max = p;

if (q > max) {
  max = q;
}

if (r > max) {
  max = r;
}

console.log("The maximum number is:", max);


// 8. Bitwise Doubling
// A tricky one for you

//  Create a variable count and assign a value, say, 5.
//  Now use the Bitwise shift operator to make the number double.
//  Print it on the console.

let count = 5; // Change this value to test different numbers
let doubledCount = count << 1;
console.log("Doubled count is:", doubledCount);