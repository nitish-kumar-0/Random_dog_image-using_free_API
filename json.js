



let url1 = "https://dog.ceo/api/breeds/image/random";

let btn = document.querySelector("button");
let image = document.querySelector("#image");

btn.addEventListener("click",()=>{
    getImage();
})


async function getImage(params) {
  
    try{
     let res = await axios.get(url1);
     let img = res.data.message;
     image.setAttribute("src" ,img );

    }
    catch(e){
        console.log("error" , e);
        return "no image found";
    }
    
}

