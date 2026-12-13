
const body = document.getElementById('body');
const navbar = document.getElementById('navbar');
const pageLogo = document.getElementById('pageLogo');
const heroIntro = document.getElementById('heroIntro');
const herodesc = document.getElementById('herodesc');
const inputtask = document.getElementById('inputtask');
const addtsk = document.getElementById('addtsk');
const taskdisplay = document.getElementById('taskdisplay');
const introtext = document.getElementById('introtext');
const description = document.getElementById('description');
const darkmode = document.getElementById('darkmode');
const lightmode = document.getElementById('lightmode');


/* CREATE NEW TASK */

addtsk.addEventListener('click', function(){

    const newtask = inputtask.value.trim();

    if (newtask === '') {
        return;
    }

    taskdisplay.style.display = 'none';

    const newtsk = document.createElement('div');
    newtsk.classList.add('newtask');

    body.appendChild(newtsk);

    const newinput = document.createElement('input');
    newinput.classList.add('checkbox');
    newinput.type = 'checkbox';

    newtsk.appendChild(newinput);

    const tasktext = document.createElement('p');
    tasktext.classList.add('tasktext');
    tasktext.textContent = newtask;

    newtsk.appendChild(tasktext);

    const trashbutton = document.createElement('button');
    trashbutton.classList.add('discard');

    newtsk.appendChild(trashbutton);

    const trashimg = document.createElement('img');
    trashimg.classList.add('trash');
    trashimg.src = 'https://raw.githubusercontent.com/thedevguy365/QuietList-todo/6f18556630c3cf87940a073fc7631e302bbb359f/trash-svgrepo-com-2.svg';
    trashimg.style.height = '20px';

    const trashimgdark = document.createElement('img');
    trashimgdark.classList.add('trashdark');
    trashimgdark.src = 'https://raw.githubusercontent.com/thedevguy365/QuietList-todo/6f18556630c3cf87940a073fc7631e302bbb359f/trash-svgrepo-com.svg';
    trashimgdark.style.height = '20px';

    trashbutton.appendChild(trashimg);
    trashbutton.appendChild(trashimgdark);

    newinput.addEventListener('change', function(){

        if (newinput.checked) {
            tasktext.style.textDecoration = 'line-through';
        } else {
            tasktext.style.textDecoration = 'none';
        }

    });

    trashbutton.addEventListener('click', function(){
        newtsk.remove();
    });

    inputtask.value = '';

});


/* DARK MODE */

darkmode.addEventListener('click', function(){

    body.classList.remove('body');
    body.classList.add('darkBody');

    navbar.classList.remove('navbar');
    navbar.classList.add('navbardark');

    pageLogo.classList.remove('pageLogo');
    pageLogo.classList.add('pageLogodark');

    heroIntro.classList.remove('heroIntro');
    heroIntro.classList.add('heroIntrodark');

    herodesc.classList.remove('herodesc');
    herodesc.classList.add('herodescdark');

    inputtask.classList.remove('task-input');
    inputtask.classList.add('task-inputdark');

    addtsk.classList.remove('addtsk');
    addtsk.classList.add('addtskdark');

    taskdisplay.classList.remove('task-display');
    taskdisplay.classList.add('task-displaydark');

    introtext.classList.remove('introtext');
    introtext.classList.add('introtextdark');

    description.classList.remove('description');
    description.classList.add('descriptiondark');

    darkmode.style.display = 'none';
    lightmode.style.display = 'block';

});


/* LIGHT MODE */

lightmode.addEventListener('click', function(){

    body.classList.remove('darkBody');
    body.classList.add('body');

    navbar.classList.add('navbar');
    navbar.classList.remove('navbardark');

    pageLogo.classList.add('pageLogo');
    pageLogo.classList.remove('pageLogodark');

    heroIntro.classList.add('heroIntro');
    heroIntro.classList.remove('heroIntrodark');

    herodesc.classList.add('herodesc');
    herodesc.classList.remove('herodescdark');

    inputtask.classList.add('task-input');
    inputtask.classList.remove('task-inputdark');

    addtsk.classList.add('addtsk');
    addtsk.classList.remove('addtskdark');

    taskdisplay.classList.add('task-display');
    taskdisplay.classList.remove('task-displaydark');

    introtext.classList.add('introtext');
    introtext.classList.remove('introtextdark');

    description.classList.add('description');
    description.classList.remove('descriptiondark');

    darkmode.style.display = 'block';
    lightmode.style.display = 'none';

});
