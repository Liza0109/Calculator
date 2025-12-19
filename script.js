function fun2() {
    let a = +(document.getElementById("one")).value
    let b = +(document.getElementById("two")).value
    let sum = a + b
    document.getElementById("result").innerHTML = sum
}
function fun3() {
    let a = +(document.getElementById("one")).value
    let b = +(document.getElementById("two")).value
    let min = a - b
    document.getElementById("result").innerHTML = min
}
function fun4() {
    let a = +(document.getElementById("one")).value
    let b = +(document.getElementById("two")).value
    let mult = a * b
    document.getElementById("result").innerHTML = mult
}
function fun5() {
    let a = +(document.getElementById("one")).value
    let b = +(document.getElementById("two")).value
    let dill = a / b
    document.getElementById("result").innerHTML = dill
}
function fun6() {
    let a = +(document.getElementById("one")).value
    let b = +(document.getElementById("two")).value
    let rot = a+b
    let c = rot**2
    document.getElementById("result").innerHTML = c
}
