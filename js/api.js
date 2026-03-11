const proxy = "https://corsproxy.io/?";
const API = "https://animeapi-nine-tawny.vercel.app";

async function getAPI(url){
    const res = await fetch(proxy + encodeURIComponent(API + url));
    return await res.json();
}