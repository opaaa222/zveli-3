 1
// let names = ["ანა", "გიორგი", "ნინო", "დავითი", "მარიამი"];
// let surnames = ["ბერიძე", "კაპანაძე", "მაისურაძე", "ლომიძე", "შენგელია"];

// console.log("სახელები და გვარები:");
// for (let i = 0; i < 5; i++) {
//   Template Literals-ს (Backticks ` `) 
//     console.log(`${names[i]} ${surnames[i]}`); 
// }

2
// let numbers = [10, 20, 20, 35, 50, 50, 50, 70, 80, 80];

// console.log("გვერდიგვერდ მდგომი ტოლი რიცხვები:");
// for (let i = 0; i < numbers.length - 1; i++) {
//     if (numbers[i] === numbers[i + 1]) {
//         console.log(`ნაპოვნია ტოლი რიცხვები: ${numbers[i]} და ${numbers[i + 1]}`);
//     }
// }

3
// let randomNum = Math.floor(Math.random() * (200 - 100 + 1)) + 100;


// let userNum = Number(prompt("შეიყვანეთ რიცხვი 300-დან 400-მდე:"));

// if (userNum >= 300 && userNum <= 400) {
//     console.log(`დაგენერირებული რიცხვი: ${randomNum}`);
//     console.log(`თქვენი რიცხვი: ${userNum}`);
//     console.log("მათ შორის 3-ის ჯერადი რიცხვებია:");
    
//     for (let i = randomNum; i <= userNum; i++) {
//         if (i % 3 === 0) {
//             console.log(i);
//         }
//     }
// } else {
//     alert("გთხოვთ, შეიყვანოთ რიცხვი ზუსტად 300-დან 400-მდე შუალედში!");
// }