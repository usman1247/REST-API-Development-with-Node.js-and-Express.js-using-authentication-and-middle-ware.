const form = document.getElementById("bookForm");
const bookList = document.getElementById("bookList");

const token = localStorage.getItem("token");

let editId = null;

// Load books
window.onload = getBooks;


// Add or Update Book
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const book = {

        title: document.getElementById("title").value,
        author: document.getElementById("author").value,
        price: document.getElementById("price").value

    };


    if(editId){

        await fetch(`/books/${editId}`,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${token}`
            },

            body:JSON.stringify(book)

        });

        editId = null;

    }else{

        await fetch("/books",{

            method:"POST",

            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${token}`
            },

            body:JSON.stringify(book)

        });

    }


    form.reset();

    getBooks();

});




// Get All Books
async function getBooks(){


    const response = await fetch("/books",{

        method:"GET",

        headers:{
            "Authorization":`Bearer ${token}`
        }

    });


    if(!response.ok){

        alert("Please login first.");

        return;

    }


    const books = await response.json();


    bookList.innerHTML = "";


    books.forEach(book=>{

        bookList.innerHTML += `

        <div style="border:1px solid #ccc;padding:10px;margin:10px;">

            <h3>${book.title}</h3>

            <p><strong>Author:</strong> ${book.author}</p>

            <p><strong>Price:</strong> Rs. ${book.price}</p>


            <button onclick="editBook('${book._id}','${book.title}','${book.author}','${book.price}')">

                Edit

            </button>


            <button onclick="deleteBook('${book._id}')">

                Delete

            </button>

        </div>

        `;

    });


}




// Delete Book
async function deleteBook(id){


    await fetch(`/books/${id}`,{

        method:"DELETE",

        headers:{
            "Authorization":`Bearer ${token}`
        }

    });


    getBooks();

}




// Edit Book
function editBook(id,title,author,price){

    editId = id;

    document.getElementById("title").value = title;

    document.getElementById("author").value = author;

    document.getElementById("price").value = price;

}