//class แม่แบบ/ด้านบน object/instance ตัวแทนของคลาส
class Person {
  //data/properties/fields/attributes ตัวแปร
  fullname: string = "";
  age: number = 0;

  constructor(fullname:string) {
    console.log(
      "I DONT WANNA CLOSE MY EYES I DONT WANNA FALL ASLEEP CAUSE I MISS YOU BABY AND I DONT WANNA MISS A THING~~~~"
    );
  }
//   constructor() {
//     console.log(
//       "I DONT WANNA CLOSE MY EYES I DONT WANNA FALL ASLEEP CAUSE I MISS YOU BABY AND I DONT WANNA MISS A THING~~~~"
//     );
//   }

  //methods ฟังก์ชัน
  showInfo(): void {
    console.log(`Your Name is: ${this.fullname}, Age: ${this.age}`);
    console.log(`Your Age is: ${this.age}`);
  }
}

let p1 = new Person("mod");
let p2 = new Person("som");

p1.fullname = "mod";
console.log(p2.age);
p1.showInfo();
