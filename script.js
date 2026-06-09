// =======================
// DOM ELEMENTS
// =======================

const feed = document.getElementById("feed");

const postInput =
document.getElementById("postInput");

const imageUpload =
document.getElementById("imageUpload");

const preview =
document.getElementById("preview");

const logoUpload =
document.getElementById("logoUpload");

const profileUpload =
document.getElementById("profileUpload");

// =======================
// POSTS DATA
// =======================

let posts = [];

let selectedImage = "";

// =======================
// LOAD SAVED POSTS
// =======================

const savedPosts =
localStorage.getItem("posts");

if(savedPosts){

posts = JSON.parse(savedPosts);

}else{

posts = [

{
user:"Chainsaw Man",

text:"Welcome to Sociogram ⚡",

image:
"https://picsum.photos/600/400?random=1",

likes:124,

comments:[
"Awesome!"
]
},

{
user:"Makima",

text:"Beautiful day today 🌸",

image:
"https://picsum.photos/600/400?random=2",

likes:88,

comments:[
"Nice picture!"
]
}

];

}

renderPosts();

// =======================
// IMAGE PREVIEW
// =======================

if(imageUpload){

imageUpload.addEventListener(
"change",
function(e){

const file =
e.target.files[0];

if(!file) return;

const reader =
new FileReader();

reader.onload =
function(event){

selectedImage =
event.target.result;

preview.src =
selectedImage;

preview.style.display =
"block";

};

reader.readAsDataURL(file);

});
}

// =======================
// CREATE POST
// =======================

function createPost(){

const text =
postInput.value.trim();

if(text === "" &&
selectedImage === ""){

alert(
"Write something or upload image"
);

return;
}

posts.unshift({

user:"Chainsaw Man",

text:text,

image:selectedImage,

likes:0,

comments:[],

time:new Date()
.toLocaleString()

});

savePosts();

renderPosts();

postInput.value="";

selectedImage="";

if(preview){

preview.style.display="none";

preview.src="";
}

}

// =======================
// RENDER POSTS
// =======================

function renderPosts(){

feed.innerHTML="";

posts.forEach((post,index)=>{

feed.innerHTML += `

<div class="post">

<div class="post-header">

<img
class="avatar"
src="${
localStorage.getItem("profilePic")
||
'https://i.imgur.com/5cLDe2L.jpeg'
}">

<div>

<h3>${post.user}</h3>

<small>
${post.time || ""}
</small>

</div>

</div>

<p class="post-text">

${post.text}

</p>

${
post.image ?

`<img
class="post-image"
src="${post.image}">
`

: ""

}

<div class="actions">

<button
onclick="likePost(${index})">

❤️ ${post.likes}

</button>

<button
onclick="addComment(${index})">

💬 ${
post.comments
?
post.comments.length
:
0
}

</button>

<button
onclick="deletePost(${index})">

🗑️

</button>

</div>

<div class="comment-box">

${
(post.comments || [])

.map(comment =>

`<div class="comment">

${comment}

</div>`

)

.join("")
}

</div>

</div>

`;

});

}

// =======================
// LIKE POST
// =======================

function likePost(index){

posts[index].likes++;

savePosts();

renderPosts();

}

// =======================
// COMMENT
// =======================

function addComment(index){

const text =
prompt(
"Write your comment:"
);

if(!text) return;

if(!posts[index].comments){

posts[index].comments=[];

}

posts[index]
.comments
.push(text);

savePosts();

renderPosts();

}

// =======================
// DELETE POST
// =======================

function deletePost(index){

const confirmDelete =
confirm(
"Delete this post?"
);

if(!confirmDelete)
return;

posts.splice(index,1);

savePosts();

renderPosts();

}

// =======================
// SAVE POSTS
// =======================

function savePosts(){

localStorage.setItem(
"posts",
JSON.stringify(posts)
);

}

// =======================
// PROFILE UPLOAD
// =======================

if(profileUpload){

profileUpload.addEventListener(
"change",
function(e){

const file =
e.target.files[0];

if(!file) return;

const reader =
new FileReader();

reader.onload =
function(event){

const image =
event.target.result;

document
.getElementById(
"profilePic"
).src = image;

localStorage.setItem(
"profilePic",
image
);

renderPosts();

};

reader.readAsDataURL(file);

});
}

// =======================
// LOAD PROFILE PIC
// =======================

const savedProfile =

localStorage.getItem(
"profilePic"
);

if(savedProfile &&
document.getElementById(
"profilePic"
)){

document
.getElementById(
"profilePic"
).src =
savedProfile;

}

// =======================
// LOGO UPLOAD
// =======================

if(logoUpload){

logoUpload.addEventListener(
"change",
function(e){

const file =
e.target.files[0];

if(!file) return;

const reader =
new FileReader();

reader.onload =
function(event){

const image =
event.target.result;

document
.getElementById(
"siteLogo"
).src =
image;

localStorage.setItem(
"siteLogo",
image
);

};

reader.readAsDataURL(file);

});
}

// =======================
// LOAD LOGO
// =======================

const savedLogo =

localStorage.getItem(
"siteLogo"
);

if(savedLogo &&
document.getElementById(
"siteLogo"
)){

document
.getElementById(
"siteLogo"
).src =
savedLogo;

}

// =======================
// DARK MODE READY
// =======================

function toggleDarkMode(){

document.body
.classList.toggle(
"light-mode"
);

}

// =======================
// SEARCH POSTS
// =======================

function searchPosts(keyword){

const filtered =
posts.filter(post =>

post.text
.toLowerCase()
.includes(
keyword.toLowerCase()
)

);

feed.innerHTML="";

filtered.forEach(post=>{

feed.innerHTML += `

<div class="post">

<h3>${post.user}</h3>

<p>${post.text}</p>

</div>

`;

});

}