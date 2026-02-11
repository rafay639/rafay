// // /task 1
// function sum(a,b){
//     return (a+b)
// }

// console.log(sum(2,5))


// // task 2

// let score = 49

// if(score>=50){
// console.log("you passed")
// }else{
//     console.log("you failed")
// }


// // task 3


// for(let i = 1; i<=9; i++){
//     console.log(i)
// }

// // task 4

// let myarray = ["Cat", "Dog", "Lion"]
// console.log(myarray[1] )


// // task 5


// const mobile = {
//     model: '1.1',
//     storage: '1GB',
// }
// console.log(mobile.storage)



//  let head = document.getElementById("ch")
// function change(){
// head.innerText = "End"
// }
// let color1 = document.getElementById("box")
// function color(){
//     color1.style.backgroundColor = "red"
// }



// let nm = document.getElementById("nn")
// function showalert(){
  
//     alert(nm.value)
// }


// let color1 = document.getElementById("boxx")
// function color(){
//     color1.style.backgroundColor = "white"

//     color1.style.borderColor = "white"
// }
// let input = document.getElementById("ItemInput")
// let list = document.getElementById("ItemList")
// let li = document.createElement("li")
// let btn = document.createElement("button")
// btn.className

// function additem (){

// }


    // function Addtask()
    // {
    //     let input = document.getElementById("task")
    //     let list = document.getElementById("list")
    //     let li = document.createElement("li")
    //     let btn = document.createElement("button")
    //     btn.className = "btn"
    //     li .className = "list-item"
    //     if(input.value=="" ){
    //         return alert("write something first")
    //     }

    //         btn.innerText = "Delete"
    //         li.innerText = input.value

    //         list.appendChild(li)
    //         li.appendChild(btn)


    //         input.value = ""

    //         btn.onclick =function(){
    //             li.remove()
    //         }
    // }



    // let img = document.getElementById("img")


    // function redcar(){
    //     img.src = "https://media.istockphoto.com/id/495605964/photo/generic-compact-red-car.jpg?s=612x612&w=0&k=20&c=eElEDukSWi6HsUPXflSebpUm7j9tPNq7WvFOGIlqgeA="
    // }
    //     function bluecar(){
    //     img.src = "https://thumbs.dreamstime.com/b/blue-suv-car-isolated-white-background-d-render-107721075.jpg"
    // }
    


    let arr = [
        "https://media.istockphoto.com/id/468686480/photo/modern-generic-car-on-white-background.jpg?s=612x612&w=0&k=20&c=FOdVZRWrqaBULZlv-kkP6ypfNmILkgu0bsuy8c7LAdg=","https://thumbs.dreamstime.com/b/bright-red-sports-car-white-background-isolated-66971905.jpg","https://t3.ftcdn.net/jpg/02/52/37/18/360_F_252371808_YjQRQY8aOCMfQcFZsWrjfevycGgEOzSn.jpg","https://t4.ftcdn.net/jpg/08/91/68/25/360_F_891682541_TjhpvvUsVBkJBxRJarAgz84Q3io5OpEE.jpg","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLBcAm-tzFU6oMiATRn7PXqG7rg6eP5WxbBg&s","https://media.istockphoto.com/id/481972033/vector/extreemely-detailed-sports-car-convertible-vector.jpg?s=612x612&w=0&k=20&c=fDIl3oNQ9EpsB1rKoyZkledACBc-D73qVdtaAPAskJc=","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHJhw7M50sc6Rvp-QO3iiQ9QPDDSoIz7ZHmA&s","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCfvJLSnp1nGyULvRojIdjUm1DPgyZjH9oTw&s","https://t3.ftcdn.net/jpg/06/36/01/48/360_F_636014891_ne8XUB4YU4WoMeUUjr0TU6wH38wNTU6V.jpg"
    ]
    
    let image = document.querySelector(".image")
    var count = 0;
    function nextimg(){
        if(count<=9){
            count+=1;
            image.src = arr[count];
          
        }

  if(count==9){
                alert("Final Pic")
                return
            }

    }



function previmg(){
    if(count==0){
        alert("First img")
        return
    }
    count -= 1
    image.src = arr[count]
}












