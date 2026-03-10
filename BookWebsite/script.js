// var popupBox=document.querySelector(".popupBox")
// var popupOverlay=document.querySelector(".popupOverlay")
// function addPopBook(){
//     popupBox.style.display="block";
//     popupOverlay.style.display="block";
// }
var popupBox=document.querySelector(".popupBox")
var popupOverlay=document.querySelector(".popupOverlay")
var addBtn=document.getElementById("add-popupbutton")
addBtn.addEventListener("click",function(){
    popupBox.style.display="block"
    popupOverlay.style.display="block"
})
var cancelPopBox=document.querySelector(".cancel")
cancelPopBox.addEventListener("click",function(event){
    event.preventDefault()
    popupBox.style.display="none"; 
    popupOverlay.style.display="none";
})
var container=document.querySelector(".container")
var addBook=document.querySelector(".add-book")
var bookTitleInput=document.getElementById("book-title-input")
var bookAuthorInput=document.getElementById("book-author-input")
var bookDescription=document.getElementById("book-description")
addBook.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","bookcontainer")
    div.innerHTML=`<h2>${bookTitleInput.value}</h2>
    <h3>${bookAuthorInput.value}</h3>
    <p>${bookDescription.value}</p>
    <button onclick="deleteBook(event)">Delete</button>`
    container.append(div)
})
function deleteBook(event){
    event.target.parentElement.remove()
}