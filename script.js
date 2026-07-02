


  let fdiv = document.getElementById("fdiv")
  let finput = document.getElementById("finput")
  let fbtn = document.getElementById("fbtn")
  let sdiv = document.getElementById("sdiv")
  let stxt = document.getElementById("stxt")


  fbtn.addEventListener ("click", ()=>{

     let username = finput.value ;
   stxt.innerHTML = `welcome sir ${username || 'geest'}`;
     fdiv.style.display= "none";
     sdiv.style.display= "flex";

  });
  
  
  let sbtn = document.getElementById ("sbtn")
  let sinput = document.getElementById("sinput")
  let tdiv = document.getElementById ("tdiv")


    sbtn.addEventListener("click", ()=>{

    if(sinput.value  !== ''){

        sdiv.style.display = "none";
        tdiv.style.display = "flex";
    }
    });




let div4 = document.getElementById("div4")
let tbtn = document.getElementById("tbtn")
let tinput = document.getElementById("tinput")
let txt4 = document.getElementById("txt4")

tbtn.addEventListener("click", () => {
    if (tinput.value !== '') {
        tdiv.style.display = "none"
        div4.style.display = "flex"
        let user = tinput.value
        txt4.innerHTML = `welcome ${user || "guest"}`
    }
});


  let result= document.getElementById('h4')
  let btn4 = document.getElementById ('btn4')
  let input4 = document.getElementById('input4')


  let counter = 6;

result.innerHTML = counter;


btn4.addEventListener("click", ()=>{

if(counter <=1 && sinput.value !== input4.value){

    result.innerHTML = 'you are faill'
    btn4.disavale = true;
    return;
}

if (sinput.value === input4.value){

    result.innerHTML = 'you will winner'

}

else{
 --counter;
 result.innerHTML = counter;
 input4.value = ''


}



})





    // let div4 = document.getElementById ("div4")
    // let tbtn = document.getElementById("tbtn")
    // let tinput = document.getElementById ("tinput")
    // let txt4 = document.getElementById ('txt4')

    // tbtn.addEventListener("click", ()=>{

    //   if(tinput.value !== '' ) {

    //   tdiv.style.display = "none"
    //   div4.style.display = "flex"
    //    let user = tinput.value ;
    //    txt4.innerHTML = `welcome sir ${username || 'geest'}`;

    //   }

    // })







// let fdiv = document.getElementById("fdiv")
// let finput = document.getElementById("finput")
// let fbtn = document.getElementById("fbtn")
// let stxt = document.getElementById("stxt")
// let sdiv = document.getElementById("sdiv")

// fbtn.addEventListener("click", () => {
//     let username = finput.value
//     stxt.innerText = `welcome ${username || "guest"}`
//     fdiv.style.display = "none"
//     sdiv.style.display = "flex"
// })

// let sbtn = document.getElementById("sbtn")
// let sinput = document.getElementById("sinput")
// let tdiv = document.getElementById("tdiv")

// sbtn.addEventListener("click", () => {
//     if (sinput.value !== '') {
//         sdiv.style.display = "none"
//         tdiv.style.display = "flex"
//     }
// })

// let tbtn = document.getElementById("tbtn")
// let tinput = document.getElementById("tinput")
// let div4 = document.getElementById("div4")
// let txt4 = document.getElementById("txt4")

// tbtn.addEventListener("click", () => {
//     if (tinput.value !== '') {
//         tdiv.style.display = "none"
//         div4.style.display = "flex"
//         let user = tinput.value
//         txt4.innerHTML = `welcome ${user || "guest"}`
//     }
// });


//  let result = document.getElementById("h4")
//  let input4 = document.getElementById("input4")
//  let btn4 = document.getElementById ("btn4")




//    let counter = 5;

//    result.innerHTML = counter;

//    btn4.addEventListener("click", ()=>{

//        if(counter <=1 && sinput.value !== input4.value){
//         result.innerHTML = 'you are fial'
//         btn4.disavle = true;
//         return;
//        }

       
//        if(sinput.value === input4.value){
//         result.innerHTML = 'you are winnner'
//        }
 
//        else{
//         --counter;
//         result.innerHTML = counter;
//         input4.value = ''
//        }


//    })










// //  let counter = 5;
// //  result.innerHTML = counter;

// //  btn4.addEventListener("click", ()=>{


// //  if(counter <=1 && sinput.value !== input4.value){

// //    result.innerHTML = 'you wine fail'
// //    btn4.disabale=true;
// //    return;

// //  }


// //  if(sinput.value === input4.value){

// //    result.innerHTML='you will winner'

// //  }

// //  else{

// //   --counter;
// //   result.innerHTML = counter;
// //    input4.value = '';


// //  }






// //  })