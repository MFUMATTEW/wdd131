// Select HTML Elements and store them in variables
const input = document.querySelector('#favchap');
const button = document.querySelector('button');
const list = document.querySelector('#list');

// Code runs when the user clicks on the button
button.addEventListener('click', function () { 

    if (input.value.trim() !== '') {
        
        displayList(input.value);
        chapters.push(input.value);
        setChaptersList();
        input.value = "";
        input.focus();
    }

    function displayList(item) {

        // Creates a new list item
        const li = document.createElement('li');
        // Add the use input to the list item
        li.textContent = item;

        // Create a delete Button 
        const deleteButton = document.createElement('button');
        // Display a delete icon on the button
        deleteButton.textContent = '❌';
        // Code runs when the user clicks on the delete button
        deleteButton.addEventListener("click", function () {

            // Delete the chapter
            list.removeChild(li);
           // Cursor returns back in the input field
           input.focus();
       });

        deleteButton.classList.add('delete');
        // Add the delete button to the list item
        li.append(deleteButton);
        // Add the list item to the unordered list
        list.append(li);
        // Clears the field
        input.value = "";
        input.focus();
    }
     
  
});

let chapters = getChapterList() || [];

chapters.forEach(chapter => {displayList(chapter)
    
});

function setChaptersList() {
    localStorage.setItem('favList', JSON.stringify(chapters));
}

function getChapterList() {
    return JSON.parse(localStorage.getItem('favList'));
}

function deleteChapter(chapter) {
    chapter = chapter.slice(0, chapter.length - 1);
    chapters = chapters.filter((item) => item !== chapter);
    setChaptersList();
}
