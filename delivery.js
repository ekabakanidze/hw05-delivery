// delivery.js

// Rules: 
//1. თუ მომხმარებელი წევრია, მიწოდება უფასოა.
//2. თუ შეკვეთის ჯამური ღირებულება 30 ლარი ან მეტია,მიწოდება უფასოა.
//3. სხვა შემთხვევაში მიწოდების ღირებულება 2 ლარია + 0,5 ლარი თითო კილოერეზე.

// data
const orderTotal = 24;
const distanceKm = 6;
const isMember = false;

//calculation
const baseDeliveryFee = 2;
const pricePerKm = 0.5;
const distancePrice = distanceKm * pricePerKm;
let deliveryFee = baseDeliveryFee + distancePrice;

//decision
let deliveryfee;

if (isMember === true || orderTotal >= 30  ) {
    deliveryFee = 0; 
}else{
    deliveryFee = baseDeliveryFee + distancePrice;
} 

//result
const finalPrice = orderTotal + deliveryFee

if (deliveryFee === 0) {
    console.log(`თქვენი შეკვეთის ღირებულება არის ${orderTotal} ლარი. მიწოდება არის უფასო. მთლიანი ჯამი: ${finalPrice} ლარი.`);
} else {
    console.log(`თქვენი შეკვეთის ღირებულება არის ${orderTotal} ლარი. მიწოდება ღირს ${deliveryFee} ლარი. მთლიანი ჯამი: ${finalPrice} ლარი.`);
}