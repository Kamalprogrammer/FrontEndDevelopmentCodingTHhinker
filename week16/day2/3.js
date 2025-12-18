// 3. Laxical Scope

// var: Function Scope
// let : block Scope
// const : block scope


// function hello(){
//     console.log(name)
//     var name = "spidere Man";
//     console.log(name);
//     if(true){
//         console.log("age");
//         let age = 10;
//         console.log(age)
//         console.log(name)

//     }
//     console.log(name)
//     console.log(age);
// }

// console.log(name);
// hello()



//2.

function hello(){
    console.log("error");//err
    let name = "spider man";
    console.log(name) //sm

    if(true){
        console.log(age); //un
        var age = 10;
        console.log(age); //10
        console.log(name); //sm

    }
    console.log(name); //sm
    console.log(age); //10

}

hello();


