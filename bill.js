// Bill Splitter Homework

const billText = "125";

// 1. billText Number()-ით რიცხვად გადაყვანა
const bill = Number(billText);

const friends = 4;

// 2. თითოეული მეგობრის მთელი წილი და ნაშთი
const share = Math.floor(bill / friends);
const remainder = bill % friends;

console.log("ანგარიში:", bill);
console.log("მეგობრები:", friends);
console.log("თითოეულის წილი:", share);
console.log("ნაშთი:", remainder);

// 3. მეგობრების რაოდენობა ლუწია თუ კენტი
if (friends % 2 === 0) {
    console.log("მეგობრების რაოდენობა ლუწია");
} else {
    console.log("მეგობრების რაოდენობა კენტია");
}

// 4. მხოლოდ === გამოყენება
const expectedFriends = 4;

if (friends === expectedFriends) {
    console.log("მეგობრების რაოდენობა ემთხვევა");
}

// 5. && ოპერატორი
const walletMoney = 200;
const accountBalance = 125;

if (walletMoney >= bill && accountBalance > 0) {
    console.log("საკმარისი თანხაა გადასახდელად");
}

// 6. Number('ten')
const invalidNumber = Number("ten");

console.log('Number("ten") =', invalidNumber);

/*
Number("ten") აბრუნებს NaN-ს (Not a Number),
რადგან "ten" ტექსტური მნიშვნელობაა და რიცხვად
გარდაქმნა შეუძლებელია.
*/