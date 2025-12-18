// 8. Print the hollow square pattern:
// *****
// *   *
// *   *
// *   *
// *****



for(let i=1;i<=5;i++){
    let beg = ""
    for(let j=1;j<=5;j++){
        if(i == 0 || i == 4 || j == 0 || j == 4){
        beg = beg+ "*"}
        else{
            beg = beg+" "
        }

        
    }
    
    console.log(beg);
}