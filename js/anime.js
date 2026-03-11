const params=new URLSearchParams(location.search);
const id=params.get("id");

async function loadAnime(){

const data=await getAPI(`/api/v2/hianime/anime/${id}`);

const anime=data.data.anime.info;

document.getElementById("title").innerText=anime.name;
document.getElementById("poster").src=anime.poster;
document.getElementById("desc").innerText=anime.description;

loadEpisodes();

}

async function loadEpisodes(){

const data=await getAPI(`/api/v2/hianime/anime/${id}/episodes`);

const eps=data.data.episodes;

const div=document.getElementById("episodes");

eps.forEach(e=>{

div.innerHTML+=`
<a href="player.html?id=${e.episodeId}">
<button>Episode ${e.number}</button>
</a>
`;

});

}

loadAnime();