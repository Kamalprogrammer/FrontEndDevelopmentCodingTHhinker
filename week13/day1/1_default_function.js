// 10 Function with Default Perameter 

function add(x=5, y=10){
    console.log(x+y);
}

add(1,2) //it will overtake the values 
add(); //it will work on default perameter 
add(1); // in this first peramertr will be 1 and second will be from default 
add(1,2,3); //it will take only take first 2 Arguments 


