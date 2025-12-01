const formatValue = (
  value: string | number | boolean
): string | number | boolean => {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return !value;
  }
};



const getLength = (value: string | unknown[]): number | undefined => {
  if (typeof value === "string") {
    return value.length;
  } else {
    return value.length;
  }
};



class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}



interface Books {
  title: string;
  rating: number;
}
const filterByRating = (items: Array<Books>): Array<Books> => {
  return items.filter((item) => item.rating >= 4);
};



interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}
const filterActiveUsers = (AllUser: Array<User>): Array<User> => {
  return AllUser.filter((user) => user.isActive);
};



interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
const printBookDetails = (params : Book) : void =>{
    console.log(
      `Title: ${params.title}, Author: ${params.author}, Published: ${params.publishedYear}, Available: ${params.isAvailable ? "Yes" : "No"}`
    );
}




const getUniqueValues = (arr1 : Array<number>, arr2 : Array<number>) : Array<number> => {
    const newArr : number[] = []

    for (let i = 0; i < arr1.length; i++) {
      let isFound = false;

      for (let j = 0; j < newArr.length; j++) {
        if (arr1[i] === newArr[j]) {
          isFound = true;
        }
      }

      if (isFound === false) {
        newArr.push(arr1[i]);
      }
    }

    for(let i = 0 ; i < arr2.length ; i++){
        let isFound = false

        for(let j = 0; j <newArr.length; j++){
            if(arr2[i] === newArr[j]){
                isFound = true
            }
        }

        if(isFound === false){
            newArr.push(arr2[i])
        }
    }

    return newArr
}


interface Product{
    name : string;
    price : number;
    quantity : number;
    discount ?: number;
}
 const calculateTotalPrice = (products : Array<Product>) : number=>{
    const productArr = products.map((product) => {
        if(product.discount){
           return (
             product.price * product.quantity -
             product.price * product.quantity * (product.discount / 100)
           );
        }return product.price * product.quantity;
    });
    return productArr.reduce((a,b)=>a+b,0)
 }