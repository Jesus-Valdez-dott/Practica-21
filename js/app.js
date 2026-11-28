
import * as state from './state.js';
import * as ui from './ui.js';


document.addEventListener("DOMContentLoaded", async () => {
    /*Agregar una tarea*/
    const input = document.getElementById("taskInput");
    const addBtn = document.querySelector(".btn-add");
    const lista = document.getElementById('taskList');

    const task = await state.fetchTask();

    ui.render(task);

    addBtn.addEventListener("click", async () => {
        if(input.value.trim() === "") {
            return;
        }
        await state.addTask(input.value.trim());
        input.value = "";
        ui.render(state.tasks);
    });

    lista.addEventListener('click', async (e) =>{
        const id = parseInt(e.target.closest('li').dataset.id);
        console.log(e.target)
        if(e.target.classList.contains('btn-delete')){
            if (confirm('¿Estas seguro de querer eliminar el elemento?')){
                await state.deleteTask(id);
            }
        }
        else if(e.target.classList.contains('btn-edit')){
            const task = state.tasks.find(t=> t.id === id);
            const newText = prompt('Editar tarea', task.text);

            if(newText) await state.editTask(id, newText);
        }
        else if(e.target.tagName !== 'BUTTON'){
            await state.toggleTask(id);
        }


    })
    
});

