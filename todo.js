let input = document.querySelector("#input")
let addbutton = document.querySelector('#addbutton')
let in_progress = document.querySelector(".in_progress")
let completebtn = document.querySelector('#complete')
let deletebtn = document.querySelector('#delete')
let completed = document.querySelector('.completed')
let triggerbtn1 = document.querySelector('.btntrigger1')
let triggerbtn2 = document.querySelector('.btntrigger2')
let completed_task = ``;
let list_of_to_do=[
    
]

display_progress();

function get_todo(){
    let item = input.value.trim()
    if(item === ""){
        console.log('gg dog')
    }
    else{
        list_of_to_do.push({name:item})
    }
    input.value = "";
    display_progress();
   
}
addbutton.addEventListener("click",function(){
    get_todo();
})


let completed_array = [
    
]

display_completed()


function display_progress (){
    let i;
    in_progress.innerHTML = ``;
    if(list_of_to_do.length<1){
        in_progress.innerHTML =`

        <p style = "text-align:center; margin-top:40px; font-size: 23px; color:blue;" id="completed_task">nothing to show</p>
        `
    }
    else{
        for(i=0;i<list_of_to_do.length;i++){
            
            in_progress.innerHTML += `
                <div class="show">
                        <p id="completed_task">${list_of_to_do[i].name}</p>
                        <div>
                            <button id="delete" onclick="
                            list_of_to_do.splice(${i},1)
                            display_progress();
                            "
                            ">Delete</button>
                            <button id="complete" onclick = "
                            completed_task = list_of_to_do.slice(${i},${i+1});
                            
                            let result = completed_task.map(obj => obj.name).join('');
                            
                            completed_array.push({name:result})
                            console.log(completed_array)
                            list_of_to_do.splice(${i},1)
                            display_completed()
                            display_progress();
                            ">Completed</button>
                        </div>
                </div>
            `; 
        }
    }
}



function display_completed(){
    let i;
    completed.innerHTML = ``;
    if(completed_array.length<1){
        completed.innerHTML =`

        <p style = "text-align:center; margin-top:40px; font-size: 23px; color:blue;" id="completed_task">nothing to show</p>
        `
    }
    else{

        for(i=0;i<completed_array.length;i++){
            completed.innerHTML += `
                <div class="show">
                        <p id="completed_task">${completed_array[i].name}</p>
                        <div>
                            <button id="delete" onclick="
                            completed_array.splice(${i},1)
                            display_completed();
                            "
                            ">Delete</button>
                        </div>
                </div>
            `; 
        }
    }
}



triggerbtn2.addEventListener('click',function(){
    completed.style.display = 'flex';
    in_progress.style.display = 'none';
    triggerbtn2.style.background = 'rgb(210, 209, 209)';
    triggerbtn2.style.border = '1px solid rgb(210, 209, 209)';
    triggerbtn1.style.background = 'white';
    triggerbtn1.style.border = ' 2px solid rgb(216, 213, 213)';
})


triggerbtn1.addEventListener('click',function(){
    in_progress.style.display = 'flex';
    completed.style.display = 'none';
    triggerbtn1.style.background = 'rgb(210, 209, 209)';
    triggerbtn1.style.border = '1px solid rgb(210, 209, 209)';
    triggerbtn2.style.background = 'white';
    triggerbtn2.style.border = ' 2px solid rgb(216, 213, 213)';
    
})



















// deletebtn.addEventListener('click',function(){
//     list_of_to_do.slice([i],1)
//     display();
// })