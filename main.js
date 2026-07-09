

for (let i = 0; i <= 3; i++) {

    let name = prompt("Введите имя гостя");

    if (name === null) {
        alert("Вы отменили регистрацию");
        console.log("Гость отменил регистрацию");
        break;
    } else if (name === "Admin") {
        alert("Вы прошли регистрацию");
        console.log(name);
         break;
}

    let age;

    while (true) {
        age = prompt("Введите возраст гостя");

        if (age === null) {
            alert("Вы отменили регистрацию");
            break;
        }

        age = Number(age);

        if (age >= 18) {
            alert("Доступ разрешён");
            console.log("Гость прошёл регистрацию");
            break;
        } else {
            let yearsLeft = 18 - age;
            alert(`Доступ запрещён. Вам осталось ${yearsLeft} лет до 18 лет`);
            console.log("Гость не прошёл регистрацию");
            break;
        }
    }
}