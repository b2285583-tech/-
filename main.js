//for (начало; условие; шаг);

//for (let i = 1; i <= 5; i++) {
  //  console.log(i);
//}

//let n = 15;
//console.log((n * (n +1)) / 2);

//let result = 0;
//for (let i = 1; i <= 15; i++) {
  //  result += i;
//}
//console.log(result);


//for (let i = 10; i >=1; i--) {
  //  console.log(i);  
//}nsole.log(i);
//let n = 24;
//for (let i = 1; i <= 10; i++) {
  //  console.log(`3 * ${i} = ${i * 3}`);
//}

//let j = 1;
//while (true) {
    //console.log(j);
  //  j++
//}


//let j = 1;
//do {
  //  console.log(j);
    //j++
//} while (j >=5)

//for (let i =1; i <= 10; i++) {
  //  if (i == 7) {
    //    console.log("Нашли 7!");
      //  break;
    //}

    //for (let j = 1; j <= 10; i++) {
      //  if (j % 2 ==)
    //}

//for (let a = 1; a <= 3; a++) {
    //for (let b = 1; b <= 3; b++) {
   //     console.log(${a} x ${b} = ${a * b});
        
 //   }
//}


let name = prompt("Введите ваше имя:");

if (name === "" || name === null) {
    name = "Гость";
}

let count = Number(prompt("Сколько блюд вы хотите заказать? От 1 до 5"));

if (count > 5) {
    alert("Нужно число от 1 до 5");
} else {
    let total = 0;
    let accepted = 0;

    for (let i = 1; i <= count; i++) {
        let dish = Number(prompt("Выберите блюдо:\n1 - Пицца\n2 - Паста\n3 - Салат"));

        let price = 0;

        switch (dish) {
            case 1:
                price = 400;
                break;

            case 2:
                price = 350;
                break;

            case 3:
                price = 250;
                break;

            default:
                alert("Такого блюда нет");
                continue;
        }

        total = total + price;
        accepted++;
    }

    let card = confirm("Есть карта кафе?");

    let discount = card ? total * 0.1 : 0;
    total = total - discount;

    let gift = "";

    if (total < 1000 && card) {
        gift = " + Подарок: десерт";
    }

    alert(
        name + ", вы заказали " + accepted +
        " блюд. Итого к оплате: " + total + " сом" + gift
    );
}
