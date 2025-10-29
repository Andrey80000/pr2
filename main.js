//Slow and steady wind the race
//You can say that again
function getRow(firstRow, secondRow, chtoto) {   
    let countA = 0;
    let countB = 0;

    for (let i = 0; i < firstRow.length; i++) {
        if (firstRow.charAt(i) == chtoto) {
            countA++;
        }
    }

    for (let i = 0; i < secondRow.length; i++) {
        if (secondRow.charAt(i) == chtoto) {
            countB++;
        }
    }

    if (countA > countB) {
        return firstRow;
    } else {
        return secondRow;
    }
}

function formattedPhone(phone) {
    let formatted = '';

    if (phone.charAt(0) == "+" && phone.charAt(1) == "3" && phone.charAt(2) == "8" && phone.length == 13) {
        let part1 = phone.charAt(3) + phone.charAt(4) + phone.charAt(5);
        let part2 = phone.charAt(6) + phone.charAt(7) + phone.charAt(8);
        let part3 = phone.charAt(9) + phone.charAt(10);
        let part4 = phone.charAt(11) + phone.charAt(12);
        formatted = '+38 (' + part1 + ') ' + part2 + '-' + part3 + '-' + part4;
    }
    else if (phone.charAt(0) == "3" && phone.charAt(1) == "8" && phone.length == 12) {
        let part1 = phone.charAt(2) + phone.charAt(3) + phone.charAt(4);
        let part2 = phone.charAt(5) + phone.charAt(6) + phone.charAt(7);
        let part3 = phone.charAt(8) + phone.charAt(9);
        let part4 = phone.charAt(10) + phone.charAt(11);
        formatted = '+38 (' + part1 + ') ' + part2 + '-' + part3 + '-' + part4;
    }
    else if (phone.charAt(0) == "0" && phone.length == 10) {
        let part1 = phone.charAt(0) + phone.charAt(1) + phone.charAt(2);
        let part2 = phone.charAt(3) + phone.charAt(4) + phone.charAt(5);
        let part3 = phone.charAt(6) + phone.charAt(7);
        let part4 = phone.charAt(8) + phone.charAt(9);
        formatted = '+38 (' + part1 + ') ' + part2 + '-' + part3 + '-' + part4;
    }
    else {
        return 'ERROR: Неправильний формат\nШо ти ввів, вводи інше\n';
    }
    return formatted;
}

const firstRow = prompt("Введіть перший рядок:");
if (firstRow != 'skip') {
    const secondRow = prompt("Введіть другий рядок:");
    const chtoto = prompt("Які літеру рахувати:");
    alert(getRow(firstRow, secondRow, chtoto));
}

const choto2 = prompt("Введіть номер телефону:");
alert(formattedPhone(choto2));