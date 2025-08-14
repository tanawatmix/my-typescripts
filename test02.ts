//ตัวแปร variable (VS: var let const)
//let data1


//ตัวแปร variable (TS: let const)
let data1 : number
let data2 : string
let data3 : boolean
let data4 : number = 10
let data5 : string[] = ["Hello", "World"]
let data6 : (string | number)[] = ['Hello','Hello','Hello', 20, 30, 40,'Hello']
let data7 : (number|boolean|string)[] = []
data7[0] = 10
data7[1] = 11
data7[2] = false
data7[3] = "Hello"
let data8 : {
    fullname: string,
    age: number,
    salary: number,
    status: boolean
}
data8 = {
    fullname: "John Doe",
    age: 30,
    salary: 50000,
    status: true
}

console.log(data8);
console.log(data7[2]);
console.log(data7[3]);
// console.log("data1: " + data1);
// console.log("data2: " + data2);
// console.log("data1 + data2: " + (data1 + data2));