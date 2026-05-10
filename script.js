let taskInput = document.querySelector('#taskInput');
let addBtn = document.querySelector('.addBtn');
let API = 'https://69ff82622b7ab349602fb4f1.mockapi.io/api/v1/todos';
let todoContainer = document.querySelector('.todoContainer')

addBtn.addEventListener('click', postData)
    
async function fetchData(){
 let response = await fetch(API);
 let data = await response.json();

 if(data){
    todoContainer.innerHTML = '';
    data.forEach(obj=>{
    let div = document.createElement('div');
 div.className = 'todo'
 div.innerHTML = `
      <p class="paraText">${obj.text}</p>
      <input id="editInput" type="text" placholder="Enter your task..!!" value='${obj.text}'>
      <div>
            <button class='deleteBtn'>Delete</button>
            <button class="editBtn">Edit</button>
            <button class="saveBtn">Save</button>
      </div>
 `

 let deleteBtn = div.querySelector('.deleteBtn')
 let editBtn = div.querySelector('.editBtn')
 let saveBtn = div.querySelector('.saveBtn')
 let paraText = div.querySelector('.paraText')
 let editInput = div.querySelector('#editInput')

 deleteBtn.addEventListener('click', function(){
   deleteData(obj.id)
 })
 
 editBtn.addEventListener('click', function(){
   editBtn.style.display = 'none'
   saveBtn.style.display = 'inline'
   paraText.style.display = 'none'
   editInput.style.display = 'inline'
 })
 saveBtn.addEventListener('click', async function(){
   let editValue = editInput.value;
   await  updateData(obj.id, editValue) 
   editBtn.style.display = 'inline'
   saveBtn.style.display = 'none'
   paraText.style.display = 'inline'
   editInput.style.display = 'none'
 })
 todoContainer.append(div)
 }); 

 }

}

async function postData(){
    let value = taskInput.value;
   

    let objData = {
        text: value.trim()
    }

    let response = await fetch(API, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(objData),
    })
  if(response.status === 201){
    fetchData();
    taskInput.value = '';
  }
}

async function updateData(id, value){
    // console.eg(id, value)
   
    let objData = {
        text: value.trim()
    }

    let response = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(objData),
    })
  if(response.status === 200){
    fetchData();
  }
}

async function deleteData(id){
    let response = await fetch(`${API}/${id}`, {
        method: 'DELETE',
    })
    if(response.status === 200){
        fetchData();
    }
}

fetchData();