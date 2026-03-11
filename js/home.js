async function loadHome(){

const data = await getAPI("/api/v2/hianime/home");

show("trending", data.data.trendingAnimes);
show("latest", data.data.latestEpisodeAnimes);

}

function show(id,list){

const div=document.getElementById(id);
div.innerHTML="";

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

function goSearch(){

const q=document.getElementById("searchBox").value;
location="search.html?q="+q;

}

loadHome();