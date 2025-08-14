//function
//no parameters no return 
function dtifun1 (){
    console.log("dtifun1");
}

dtifun1();

//have parameters no return
function dtifun2 (data1: number, data2: number, data3: string) {
    console.log(`${data1} + ${data2} => ${data1 + data2}`);
    console.log(data3);
}
dtifun2(10, 20, "Hello World");

//no parameters have return
function dtifun3 () : string {
    return "WHAT IS LOVE!?!? Baby don't hurt me";
}   
console.log(dtifun3());

//have parameters have return
function dtifun4 (n1: number, n2: number) : number {
    console.log('hi...');
    return n1 * n2;
}

console.log(dtifun3());
let sum : number = dtifun4(10, 20);
console.log(sum);