let firstValue = Number(prompt(`what is your first value `))
let operator = prompt('give one operator ')
let secondValue = Number(prompt('what is your second value'))




if (firstValue === ''){
    console.log('you should put something here pls')
}
else if (secondValue === ''){
    console.log('you should put something here pls')
}
else if (operator === ''){
    console.log('you should put something here pls')
}

else if (isNaN(firstValue)){
    console.log('this is not valid ') 
}
else if (isNaN(secondValue)){
    console.log('this is not valid ') 
}
else if (operator !== "+" && operator !== "-" && operator === "*" && operator === "/" && operator === "%" ){
    console.log('this is not valid')
}

else if (operator === "+"){
    console.log(`the addition of ${firstValue} ${operator} ${secondValue} = ${firstValue+secondValue}`)
}
else if (operator === "*"){
    console.log(`the multiplication of ${firstValue} ${operator} ${secondValue} =${firstValue*secondValue}`)
}
else if (operator === "-"){
    console.log(`the subtraction of ${firstValue} ${operator} ${secondValue} = ${firstValue-secondValue}`)
}
else if (operator === "%"){
    console.log(`the remainder of ${firstValue} ${operator} ${secondValue} = ${firstValue%secondValue}`)
}
else if (operator === "/"){
    console.log(`the division of ${firstValue} ${operator} ${secondValue} = ${firstValue/secondValue}`)

}



