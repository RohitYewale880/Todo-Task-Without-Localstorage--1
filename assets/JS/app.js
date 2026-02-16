let cl = console.log;

let todocontainer = document.getElementById('todocontainer');
let todoform = document.getElementById('todoform');
let todoitemControl = document.getElementById('todoitem');
let btnaddtodo = document.getElementById('btnaddtodo');
let btnupdatetodo = document.getElementById('btnupdatetodo');

let todoarr = [
    {
        todoItem: 'CSS',
        todoId: '111'
    },
    {
        todoItem: 'JS',
        todoId: '112'
    },
    {
        todoItem: 'HTML',
        todoId: '113'
    }
];

function sweetalert(msg, logo) {
    Swal.fire({
        text: msg,
        icon: logo,
        timer: 3000
    });
}

//create and read

function createlist(arr) {
    result = ` <ul class="list-group">`

    arr.forEach((ele) => {
        result += `
            <li id ="${ele.todoId}" class="list-group-item d-flex justify-content-between align-items-center">
                                    <strong>${ele.todoItem}</strong>
                                    <div>
                                        <i onclick = "onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                        <i onclick = "onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
                                    </div>
            </li>
        `
    })
    result += `</ul>`

    todocontainer.innerHTML = result;
}

function onAddtodo(eve) {
    eve.preventDefault();

    let obj = {
        todoItem: todoitemControl.value,
        todoId: Date.now().toString()
    }

    todoarr.push(obj);
    todoform.reset();

    let li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.id = obj.todoId;
    li.innerHTML = `
                                <strong>${obj.todoItem}</strong>
                                <div>
                                    <i onclick = "onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                    <i onclick = "onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
                                </div>
    `

    let ul = document.querySelector('#todocontainer ul')
    ul.prepend(li);

    sweetalert(`The todo item ${obj.todoItem} is added succesfully...`, 'success')
}

///remove
function onRemove(eve) {
    let REMOVE_ID = eve.closest('li').id;
    let getconfirm = confirm('Are you shure do you want to delete this item');
    if (getconfirm) {
        let getindex = todoarr.findIndex((c) => c.todoId === REMOVE_ID);
        let item = todoarr.splice(getindex, 1);

        eve.closest('li').remove();
        sweetalert(`The todo item ${item[0].todoItem} is Remove succesfully...`, 'success')
    }
}

///edit and update
let EDIT_ID;
function onEdit(eve) {
    EDIT_ID = eve.closest('li').id;
    let EDIT_OBJ = todoarr.find((c) => c.todoId === EDIT_ID);

    todoitemControl.value = EDIT_OBJ.todoItem;

    btnaddtodo.classList.add('d-none');
    btnupdatetodo.classList.remove('d-none');
}

function onUpdatetodo(eve) {
    let UPDATED_OBJ = {
        todoItem: todoitemControl.value,
        todoId: EDIT_ID
    }
    let getindex = todoarr.findIndex((i) => i.todoId === EDIT_ID);
    todoarr[getindex] = UPDATED_OBJ;

    let li = document.getElementById(EDIT_ID).firstElementChild;
    li.innerText = UPDATED_OBJ.todoItem;

    todoform.reset();
    btnaddtodo.classList.remove('d-none');
    btnupdatetodo.classList.add('d-none');

    sweetalert(`The todo item ${UPDATED_OBJ.todoItem} is Update succesfully...`, 'success')
}

createlist(todoarr);
todoform.addEventListener('submit', onAddtodo)
btnupdatetodo.addEventListener('click', onUpdatetodo)
