const params=new URLSearchParams(location.search);
const id=params.get("id");

async function loadPlayer(){

const data=await getAPI(`/api/v2/hianime/episode/sources?animeEpisodeId=${id}&server=vidstreaming&category=sub`);

const src=data.data.sources[0].url;

const video=document.getElementById("video");

if(Hls.isSupported()){

const hls=new Hls();

hls.loadSource(src);
hls.attachMedia(video);

}else{

video.src=src;

}

}

loadPlayer();