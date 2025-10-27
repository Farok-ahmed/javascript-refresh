# বাস্তব বিশ্বের সমস্যা এবং সমাধান - লজিক অপারেটর

---

## সমস্যা ১: ব্যাংক লোন অনুমোদন

### বাস্তব পরিস্থিতি:
আপনি একজন ব্যাংকার। একজন গ্রাহক লোনের জন্য আবেদন করেছে। আপনাকে সিদ্ধান্ত নিতে হবে লোন দেবেন কিনা।

**অনুমোদনের শর্ত:**
- বয়স কমপক্ষে ২১ বছর হতে হবে
- এবং বার্ষিক আয় ৩ লক্ষ টাকার বেশি হতে হবে
- এবং কোনো পূর্ববর্তী ঋণ না থাকা উচিত

### সমাধান কোড:

```javascript
// গ্রাহকের তথ্য
let customer = {
    name: "করিম আহমেদ",
    age: 28,
    annualIncome: 500000,
    hasExistingLoan: false
};

// লোন অনুমোদনের সিদ্ধান্ত
if (customer.age >= 21 && customer.annualIncome > 300000 && !customer.hasExistingLoan) {
    console.log("✅ লোন অনুমোদিত হয়েছে!");
    console.log("গ্রাহক: " + customer.name);
} else {
    console.log("❌ লোন অনুমোদিত হয়নি।");
    console.log("গ্রাহক: " + customer.name);
}
```

### বিশ্লেষণ:
```
✓ বয়স: 28 ≥ 21 → সত্য
✓ আয়: 500000 > 300000 → সত্য
✓ পূর্ববর্তী ঋণ: false (নেই) → সত্য
━━━━━━━━━━━━━━━━━━━━━━━
সব সত্য → লোন অনুমোদিত ✅
```

---

## সমস্যা ২: অনলাইন শপিং - বিশেষ ছাড়

### বাস্তব পরিস্থিতি:
একটি অনলাইন শপ বিশেষ ছাড় দিচ্ছে। কিছু শর্ত পূরণ করলে গ্রাহকরা ছাড় পাবে।

**ছাড়ের শর্ত:**
- মোট কেনাকাটা ৫০০০ টাকার বেশি অথবা
- গ্রাহক একজন VIP সদস্য হলে

### সমাধান কোড:

```javascript
// গ্রাহকের ক্রয় তথ্য
let customer1 = {
    name: "ফাতেমা",
    totalPurchase: 8000,
    isVIPMember: false
};

let customer2 = {
    name: "আবদুল",
    totalPurchase: 3000,
    isVIPMember: true
};

// গ্রাহক ১ এর জন্য ছাড় পরীক্ষা
if (customer1.totalPurchase > 5000 || customer1.isVIPMember) {
    console.log("✅ " + customer1.name + " ছাড় পাবেন!");
    console.log("কারণ: কেনাকাটার পরিমাণ ৫০০০ টাকার বেশি");
} else {
    console.log("❌ " + customer1.name + " এই বার ছাড় পাবেন না");
}

console.log("---");

// গ্রাহক ২ এর জন্য ছাড় পরীক্ষা
if (customer2.totalPurchase > 5000 || customer2.isVIPMember) {
    console.log("✅ " + customer2.name + " ছাড় পাবেন!");
    console.log("কারণ: VIP সদস্য");
} else {
    console.log("❌ " + customer2.name + " এই বার ছাড় পাবেন না");
}
```

### বিশ্লেষণ:
```
গ্রাহক ১ (ফাতেমা):
✓ কেনাকাটা: 8000 > 5000 → সত্য
  VIP নয় → মিথ্যা
━━━━━━━━━━━━━━━━━━━━━━━
একটি সত্য → ছাড় পাবে ✅

গ্রাহক ২ (আবদুল):
✗ কেনাকাটা: 3000 < 5000 → মিথ্যা
✓ VIP সদস্য → সত্য
━━━━━━━━━━━━━━━━━━━━━━━
একটি সত্য → ছাড় পাবে ✅
```

---

## সমস্যা ৩: সিনেমা টিকিট বুকিং - বয়স সীমাবদ্ধতা

### বাস্তব পরিস্থিতি:
একটি সিনেমা হল তিন ধরনের সিনেমা দেখাচ্ছে বিভিন্ন বয়সের জন্য।

**সিনেমার ধরন:**
- **শিশু সিনেমা**: যেকোনো বয়সের জন্য
- **পরিবার সিনেমা**: ১৩ বছরের বেশি বয়সের জন্য
- **প্রাপ্তবয়স্ক সিনেমা**: ১৮ বছরের বেশি বয়সের জন্য

### সমাধান কোড:

```javascript
// দর্শক এবং সিনেমা তথ্য
let viewer1 = { name: "রহিম", age: 10 };
let viewer2 = { name: "জামিলা", age: 15 };
let viewer3 = { name: "করিম", age: 20 };

// সিনেমার ধরন
let movieType = "প্রাপ্তবয়স্ক সিনেমা";

// ফাংশন: টিকিট বুকিং যাচাই
function checkMovieAccess(viewer, movie) {
    if (movie === "শিশু সিনেমা") {
        console.log("✅ " + viewer.name + " এই সিনেমা দেখতে পারবেন");
    } 
    else if (movie === "পরিবার সিনেমা" && viewer.age >= 13) {
        console.log("✅ " + viewer.name + " এই সিনেমা দেখতে পারবেন");
    }
    else if (movie === "প্রাপ্তবয়স্ক সিনেমা" && viewer.age >= 18) {
        console.log("✅ " + viewer.name + " এই সিনেমা দেখতে পারবেন");
    }
    else {
        console.log("❌ " + viewer.name + " এই সিনেমা দেখতে পারবেন না (বয়স কম)");
    }
}

// পরীক্ষা
console.log("সিনেমা: " + movieType);
console.log("---");
checkMovieAccess(viewer1, movieType);  // ✗ রহিম (১০ বছর)
checkMovieAccess(viewer2, movieType);  // ✗ জামিলা (১৫ বছর)
checkMovieAccess(viewer3, movieType);  // ✅ করিম (২০ বছর)
```

### বিশ্লেষণ:
```
রহিম (১০ বছর):
  প্রাপ্তবয়স্ক সিনেমা: 10 >= 18 → মিথ্যা
  ❌ দেখতে পারবে না

জামিলা (১৫ বছর):
  প্রাপ্তবয়স্ক সিনেমা: 15 >= 18 → মিথ্যা
  ❌ দেখতে পারবে না

করিম (২০ বছর):
  প্রাপ্তবয়স্ক সিনেমা: 20 >= 18 → সত্য
  ✅ দেখতে পারবে
```

---

## সমস্যা ৪: ড্রাইভিং লাইসেন্স আবেদন

### বাস্তব পরিস্থিতি:
ড্রাইভিং লাইসেন্সের জন্য আবেদন করা হচ্ছে। নির্দিষ্ট শর্ত পূরণ করতে হবে।

**আবেদনের শর্ত:**
- বয়স কমপক্ষে ১৮ বছর হতে হবে
- এবং চোখের দৃষ্টি ভালো হতে হবে (20/20 বা তার ভালো)
- এবং কোনো গুরুতর অপরাধের রেকর্ড না থাকা উচিত

### সমাধান কোড:

```javascript
// আবেদনকারীর তথ্য
let applicant1 = {
    name: "সারা",
    age: 22,
    visionScore: "20/20",
    hasCriminalRecord: false
};

let applicant2 = {
    name: "করিম",
    age: 17,
    visionScore: "20/30",
    hasCriminalRecord: false
};

let applicant3 = {
    name: "আয়েশা",
    age: 25,
    visionScore: "20/20",
    hasCriminalRecord: true
};

// লাইসেন্স অনুমোদন যাচাই
function checkLicenseEligibility(applicant) {
    let ageOk = applicant.age >= 18;
    let visionOk = applicant.visionScore === "20/20" || applicant.visionScore === "20/15";
    let noRecord = !applicant.hasCriminalRecord;
    
    if (ageOk && visionOk && noRecord) {
        console.log("✅ " + applicant.name + " লাইসেন্স পাবেন!");
    } else {
        console.log("❌ " + applicant.name + " এই মুহূর্তে লাইসেন্স পাবেন না");
        
        if (!ageOk) console.log("   কারণ: বয়স ১৮ এর কম");
        if (!visionOk) console.log("   কারণ: দৃষ্টি ভালো নয়");
        if (!noRecord) console.log("   কারণ: অপরাধের রেকর্ড আছে");
    }
}

console.log("=== লাইসেন্স আবেদন পরীক্ষা ===\n");
checkLicenseEligibility(applicant1);
console.log("---");
checkLicenseEligibility(applicant2);
console.log("---");
checkLicenseEligibility(applicant3);
```

### বিশ্লেষণ:
```
সারা:
✓ বয়স: 22 >= 18 → সত্য
✓ দৃষ্টি: 20/20 → সত্য
✓ অপরাধ: false (নেই) → সত্য
━━━━━━━━━━━━━━━━━━━━━━━
সব সত্য → লাইসেন্স পাবে ✅

করিম:
✗ বয়স: 17 >= 18 → মিথ্যা
✗ দৃষ্টি: 20/30 → মিথ্যা
✓ অপরাধ: false (নেই) → সত্য
━━━━━━━━━━━━━━━━━━━━━━━
দুটি মিথ্যা → লাইসেন্স পাবে না ❌

আয়েশা:
✓ বয়স: 25 >= 18 → সত্য
✓ দৃষ্টি: 20/20 → সত্য
✗ অপরাধ: true (আছে) → মিথ্যা
━━━━━━━━━━━━━━━━━━━━━━━
একটি মিথ্যা → লাইসেন্স পাবে না ❌
```

---

## সমস্যা ৫: স্কুল অ্যাডমিশন

### বাস্তব পরিস্থিতি:
একটি স্কুল ভর্তির জন্য শিক্ষার্থী নির্বাচন করছে। বিভিন্ন শর্ত আছে।

**ভর্তির শর্ত:**
- গণিত এবং ইংরেজি উভয় বিষয়ে ৭০ নম্বর পেতে হবে
- অথবা মোট নম্বর ৮৫% এর বেশি হলে ইতিহাস ছাড়াই ভর্তি হবে

### সমাধান কোড:

```javascript
// শিক্ষার্থীর নম্বর
let student1 = {
    name: "নাফিসা",
    bengali: 85,
    english: 78,
    math: 82,
    science: 80,
    history: 88
};

let student2 = {
    name: "আলি",
    bengali: 65,
    english: 68,
    math: 72,
    science: 75,
    history: 70
};

let student3 = {
    name: "ফারহানা",
    bengali: 90,
    english: 88,
    math: 92,
    science: 89,
    history: 85
};

// ভর্তির সিদ্ধান্ত নেওয়ার ফাংশন
function checkAdmission(student) {
    // শর্ত ১: গণিত এবং ইংরেজি উভয় ৭০ বা তার বেশি
    let mathEnglishOk = (student.math >= 70 && student.english >= 70);
    
    // শর্ত ২: মোট ৮৫% এর বেশি
    let totalMarks = student.bengali + student.english + student.math + 
                     student.science + student.history;
    let totalPercentage = (totalMarks / 500) * 100;
    let totalOk = totalPercentage > 85;
    
    if (mathEnglishOk || totalOk) {
        console.log("✅ " + student.name + " ভর্তি হয়েছেন!");
        console.log("   মোট নম্বর: " + totalMarks + "/500 (" + totalPercentage.toFixed(1) + "%)");
    } else {
        console.log("❌ " + student.name + " ভর্তি হননি");
        console.log("   মোট নম্বর: " + totalMarks + "/500 (" + totalPercentage.toFixed(1) + "%)");
    }
}

console.log("=== স্কুল ভর্তি পরীক্ষা ===\n");
checkAdmission(student1);
console.log("---");
checkAdmission(student2);
console.log("---");
checkAdmission(student3);
```

### বিশ্লেষণ:
```
নাফিসা:
✓ গণিত: 82 >= 70, ইংরেজি: 78 >= 70 → সত্য
  মোট: 413/500 (82.6%)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
গণিত-ইংরেজি শর্ত পূরণ → ভর্তি ✅

আলি:
✗ গণিত: 72 >= 70 ✓, ইংরেজি: 68 >= 70 ✗ → মিথ্যা
✗ মোট: 350/500 (70%)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
কোনো শর্ত পূরণ না → ভর্তি না ❌

ফারহানা:
✓ গণিত: 92 >= 70, ইংরেজি: 88 >= 70 → সত্য
  মোট: 444/500 (88.8%)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
গণিত-ইংরেজি শর্ত পূরণ → ভর্তি ✅
```

---

## সমস্যা ৬: ই-কমার্স পেমেন্ট প্রক্রিয়া

### বাস্তব পরিস্থিতি:
একটি অনলাইন স্টোর পেমেন্ট প্রক্রিয়া করার সময় নিরাপত্তা যাচাই করছে।

**পেমেন্ট গ্রহণের শর্ত:**
- কার্ডের মেয়াদ শেষ না হওয়া উচিত
- এবং কার্ডের হোল্ডার নাম অর্ডারের সাথে মিলতে হবে
- এবং অ্যাকাউন্টে পর্যাপ্ত ব্যালেন্স থাকতে হবে

### সমাধান কোড:

```javascript
// পেমেন্ট তথ্য
let payment1 = {
    cardHolder: "করিম আহমেদ",
    orderName: "করিম আহমেদ",
    cardExpired: false,
    balance: 50000,
    amount: 12000
};

let payment2 = {
    cardHolder: "ফাতেমা বেগম",
    orderName: "আয়েশা খান",
    cardExpired: false,
    balance: 5000,
    amount: 8000
};

let payment3 = {
    cardHolder: "রহিম",
    orderName: "রহিম",
    cardExpired: true,
    balance: 100000,
    amount: 25000
};

// পেমেন্ট যাচাই করার ফাংশন
function processPayment(payment) {
    console.log("অর্ডার গ্রহণকারী: " + payment.orderName);
    console.log("কার্ড হোল্ডার: " + payment.cardHolder);
    console.log("পেমেন্ট পরিমাণ: " + payment.amount + " টাকা");
    
    let isCardValid = !payment.cardExpired;
    let isNameMatch = payment.cardHolder === payment.orderName;
    let hasSufficientBalance = payment.balance >= payment.amount;
    
    if (isCardValid && isNameMatch && hasSufficientBalance) {
        console.log("✅ পেমেন্ট সফল!");
        console.log("   বাকি ব্যালেন্স: " + (payment.balance - payment.amount) + " টাকা");
    } else {
        console.log("❌ পেমেন্ট ব্যর্থ");
        
        if (!isCardValid) console.log("   কারণ: কার্ডের মেয়াদ শেষ");
        if (!isNameMatch) console.log("   কারণ: নাম মেলেনি");
        if (!hasSufficientBalance) console.log("   কারণ: পর্যাপ্ত ব্যালেন্স নেই");
    }
}

console.log("=== পেমেন্ট প্রক্রিয়া ===\n");
processPayment(payment1);
console.log("\n---\n");
processPayment(payment2);
console.log("\n---\n");
processPayment(payment3);
```

### বিশ্লেষণ:
```
Payment 1 (করিম):
✓ কার্ড মেয়াদ: বৈধ → সত্য
✓ নাম মিল: করিম = করিম → সত্য
✓ ব্যালেন্স: 50000 >= 12000 → সত্য
━━━━━━━━━━━━━━━━━━━━━━━━━
সব সত্য → পেমেন্ট সফল ✅

Payment 2 (ফাতেমা vs আয়েশা):
✓ কার্ড মেয়াদ: বৈধ → সত্য
✗ নাম মিল: ফাতেমা ≠ আয়েশা → মিথ্যা
✗ ব্যালেন্স: 5000 < 8000 → মিথ্যা
━━━━━━━━━━━━━━━━━━━━━━━━━
দুটি মিথ্যা → পেমেন্ট ব্যর্থ ❌

Payment 3 (রহিম):
✗ কার্ড মেয়াদ: শেষ → মিথ্যা
✓ নাম মিল: রহিম = রহিম → সত্য
✓ ব্যালেন্স: 100000 >= 25000 → সত্য
━━━━━━━━━━━━━━━━━━━━━━━━━
একটি মিথ্যা → পেমেন্ট ব্যর্থ ❌
```

---

## সমস্যা ৭: স্বাস্থ্য বীমা দাবি

### বাস্তব পরিস্থিতি:
একজন রোগী স্বাস্থ্য বীমা থেকে টাকা দাবি করছে। নির্দিষ্ট শর্ত পূরণ করলে দাবি মেনে নেওয়া হবে।

**দাবি গ্রহণের শর্ত:**
- বীমার মেয়াদ শেষ না হওয়া উচিত
- এবং চিকিৎসা হাসপাতাল থেকে সার্টিফাইড হতে হবে
- এবং দাবির পরিমাণ বীমার সীমার মধ্যে থাকতে হবে

### সমাধান কোড:

```javascript
// বীমা তথ্য এবং দাবি
let claim1 = {
    patientName: "নুর আলম",
    policyActive: true,
    hospitalCertified: true,
    claimAmount: 50000,
    policyLimit: 100000
};

let claim2 = {
    patientName: "মারিয়া",
    policyActive: false,
    hospitalCertified: true,
    claimAmount: 75000,
    policyLimit: 100000
};

let claim3 = {
    patientName: "করিম",
    policyActive: true,
    hospitalCertified: false,
    claimAmount: 150000,
    policyLimit: 100000
};

// বীমা দাবি যাচাই করার ফাংশন
function processClaim(claim) {
    console.log("রোগী: " + claim.patientName);
    console.log("দাবির পরিমাণ: " + claim.claimAmount + " টাকা");
    
    let isPolicyActive = claim.policyActive;
    let isHospitalCertified = claim.hospitalCertified;
    let isWithinLimit = claim.claimAmount <= claim.policyLimit;
    
    if (isPolicyActive && isHospitalCertified && isWithinLimit) {
        console.log("✅ দাবি মেনে নেওয়া হয়েছে!");
        console.log("   পরিশোধিত অর্থ: " + claim.claimAmount + " টাকা");
    } else {
        console.log("❌ দাবি প্রত্যাখ্যান করা হয়েছে");
        
        if (!isPolicyActive) console.log("   কারণ: বীমার মেয়াদ শেষ");
        if (!isHospitalCertified) console.log("   কারণ: হাসপাতাল সার্টিফাইড নয়");
        if (!isWithinLimit) console.log("   কারণ: দাবির পরিমাণ সীমার চেয়ে বেশি");
    }
}

console.log("=== স্বাস্থ্য বীমা দাবি প্রক্রিয়া ===\n");
processClaim(claim1);
console.log("\n---\n");
processClaim(claim2);
console.log("\n---\n");
processClaim(claim3);
```

### বিশ্লেষণ:
```
দাবি ১ (নুর আলম):
✓ বীমা সক্রিয় → সত্য
✓ হাসপাতাল সার্টিফাইড → সত্য
✓ সীমার মধ্যে: 50000 <= 100000 → সত্য
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
সব সত্য → দাবি গৃহীত ✅

দাবি ২ (মারিয়া):
✗ বীমা সক্রিয় → মিথ্যা
✓ হাসপাতাল সার্টিফাইড → সত্য
✓ সীমার মধ্যে: 75000 <= 100000 → সত্য
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
একটি মিথ্যা → দাবি প্রত্যাখ্যান ❌

দাবি ৩ (করিম):
✓ বীমা সক্রিয় → সত্য
✗ হাসপাতাল সার্টিফাইড → মিথ্যা
✗ সীমার মধ্যে: 150000 > 100000 → মিথ্যা
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
দুটি মিথ্যা → দাবি প্রত্যাখ্যান ❌
```

---

## মূল শিক্ষা 📚

প্রতিটি বাস্তব সমস্যায় লজিক অপারেটর ব্যবহার হয়:

| সমস্যা | ব্যবহৃত অপারেটর | ব্যাখ্যা |
|--------|----------|----------|
| ব্যাংক লোন | `&&` (AND) | সব শর্ত পূরণ প্রয়োজন |
| শপিং ছাড় | `\|\|` (OR) | একটি শর্তই যথেষ্ট |
| সিনেমা টিকিট | `&&` + `>`, `>=` | বয়স এবং ধরন চেক |
| লাইসেন্স | `&&` + `!` | সব শর্ত এবং কোনো নেতিবাচক |
| স্কুল ভর্তি | `&&` + `\|\|` | এক বা একাধিক শর্ত |
| পেমেন্ট | `&&` + `!` + `===` | নাম মেলানো এবং সব চেক |
| বীমা দাবি | `&&` + `<=` | সব শর্ত এবং পরিমাণ চেক |

---

## প্র্যাকটিস সুযোগ 🎯

**আপনার নিজের বাস্তব সমস্যা চিন্তা করুন:**
1. কোনো একটি সিস্টেম যেখানে সিদ্ধান্ত নিতে হয়
2. সেখানে কী কী শর্ত আছে লিখে ফেলুন
3. কোড ব্যবহার করে সেই শর্তগুলি প্রকাশ করুন
4. সব ধরনের পরিস্থিতি পরীক্ষা করুন

**স্মরণ রাখুন:**
- `&&` - সব সত্য → মোট সত্য
- `||` - এক সত্য → মোট সত্য
- `!` - সত্য ↔ মিথ্যা
- `===` - একদম একই (ধরন এবং মূল্য)

এখন আপনি বাস্তব জগতের সমস্যা সমাধান করতে পারেন! 🚀
