const params=new URLSearchParams(location.search);
const q=params.get("q");

async function search(){

const data=await getAPI(`/api/v2/hianime/search?q=${q}&page=1`);

const list=data.data.animes;

const div=document.getElementById("results");

list.forEach(a=>{

div.innerHTML+=`
<a href="anime.html?id=${a.id}">
<div class="card">
<img src="${a.poster}">
<p>${a.name}</p>
</div>
</a>
`;

});

}

search();