const PLAYLIST_ID="PLeatb7hupNV_AWUl_7ttbsKeCQh8tF5N4";
const QUOTES=["हँसो मत पगली, प्यार हो जाएगा", "बुरी नज़र वाले तेरा मुंह काला", "देख मगर प्यार से", "दम है तो क्रॉस कर, वरना बर्दाश्त कर", "धीरे चलोगे तो बार-बार मिलोगे, तेज़ चलोगे तो हरिद्वार मिलोगे", "मालिक की गाड़ी, ड्राइवर का पसीना... चलती है रोड पर बनके हसीना", "जलने वाले जलते रहे, जलना उनका काम है", "नज़र हटी, दुर्घटना घटी", "फिर मिलेंगे... अगर रब ने चाहा", "माँ का आशीर्वाद", "सटोगे तो कटोगे", "समय से पहले और भाग्य से अधिक कभी नहीं मिलता", "गाड़ी चलती है रोड पर, दिल चलता है यादों में", "छोटा परिवार, सुखी परिवार", "हॉर्न ओके प्लीज (Horn OK Please)", "नीम का पेड़ चन्दन से कम नहीं, हमारा हिंदुस्तान किसी से कम नहीं", "प्यार एक धोखा है, पढ़ ले बेटा मौका है", "तू खिड़की बंद कर ले, मैं साइड दे देता हूँ", "जलने वाले तेरा मुंह काला, मिर्ची लगे तो मैं क्या करूँ", "सड़क सुरक्षा, जीवन रक्षा", "ड्राइवर की ज़िंदगी, स्टीयरिंग पर टिकी", "मेहनत हमारी, रहमत तुम्हारी", "दूर रहो, नज़दीक मत आओ... वरना प्यार हो जाएगा", "घर कब आओगे?", "100 में से 99 बेईमान, फिर भी मेरा देश महान", "सोच कर ओवरटेक करें", "रस्ते लंबे हैं, मंज़िल दूर है", "किस्मत का खेल है सब", "कदर करो उनकी जो तुमसे प्यार करते हैं", "जो जले वो राख, जो सहे वो नवाब", "राम नाम की लूट है, लूट सके तो लूट", "हँसते रहो, मुस्कुराते रहो", "तू निकल, मैं आया!", "बेटी बचाओ, बेटी पढ़ाओ", "वक्त से पहले मौत नहीं आती", "हम चले अपनी मंज़िल की ओर, खुदा हाफिज", "दिल थाम के बैठो, अभी तो शुरुआत है", "संभल के चलना, जान है तो जहान है", "चलती है गाड़ी, उड़ती है धूल... जलते हैं दुश्मन, खिलते हैं फूल", "सफर खूबसूरत है मंज़िल से भी", "देख पगली, तेरा हीरो आ गया", "वक़्त सब बदल देता है", "सावधानी हटी, सब्जी-पूरी बंटी", "रब का शुक्र है", "गाड़ी रोक कर डिपर मारें", "अगर तुम मिल जाओ, ज़माना छोड़ देंगे हम", "मेरा भारत महान", "तू चल मैं आता हूँ", "जितनी लंबी गाड़ी, उतना लंबा सफर", "शुभ लाभ"];
const BG=["bg-layer-1","bg-layer-2","bg-layer-3"];
const $=id=>document.getElementById(id);

let player=null,ready=false,playing=false,lastVideoId=null,bgIndex=0,quoteIndex=-1;

function updateClock(){
  const d=new Date();
  $("liveClock").textContent=d.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:true});
}
updateClock(); setInterval(updateClock,1000);

function updateVisits(){
  const key="truckWalaVisits";
  let n=parseInt(localStorage.getItem(key)||"0",10)+1;
  localStorage.setItem(key,String(n));
  $("visitCount").textContent=n.toLocaleString();
}
try{updateVisits()}catch(e){$("visitCount").textContent="1"}

function changeBackground(){
  bgIndex=(bgIndex+1)%BG.length;
  document.querySelectorAll(".bg-layer").forEach((el,i)=>el.classList.toggle("active",i===bgIndex));
}

function changeQuote(index){
  let n=typeof index==="number"?index:Math.floor(Math.random()*QUOTES.length);
  if(QUOTES.length>1 && n===quoteIndex)n=(n+1)%QUOTES.length;
  quoteIndex=n;
  const q=$("quote");
  q.style.opacity="0";
  setTimeout(()=>{q.textContent=QUOTES[n];q.style.opacity="1"},220);
}
$("quoteBtn").addEventListener("click",()=>changeQuote());

function quoteForVideo(id){
  let h=0;
  for(let i=0;i<id.length;i++)h=((h<<5)-h)+id.charCodeAt(i)|0;
  changeQuote(Math.abs(h)%QUOTES.length);
}

function onYouTubeIframeAPIReady(){
  player=new YT.Player("yt-player",{
    height:"1",width:"1",
    playerVars:{autoplay:0,controls:0,disablekb:1,fs:0,playsinline:1,rel:0},
    events:{onReady:onPlayerReady,onStateChange:onPlayerStateChange,onError:onPlayerError}
  });
}

function onPlayerReady(){
  ready=true;
  player.cuePlaylist({listType:"playlist",list:PLAYLIST_ID});
  $("play").disabled=false;
  $("title").textContent="Ready to Play!";
  setTimeout(loadPlaylist,1500);
  setTimeout(loadPlaylist,4000);
}

function onPlayerStateChange(e){
  if(e.data===YT.PlayerState.PLAYING){
    playing=true;$("play").textContent="❚❚";updateTrack();
  }else if(e.data===YT.PlayerState.PAUSED){
    playing=false;$("play").textContent="▶";
  }else if(e.data===YT.PlayerState.ENDED){
    playing=false;$("play").textContent="▶";
  }
}

function onPlayerError(){
  $("title").textContent="Track unavailable — skipping…";
  setTimeout(()=>{try{player.nextVideo()}catch(e){}},1200);
}

$("play").addEventListener("click",()=>{
  if(!ready)return;
  if(playing)player.pauseVideo();else player.playVideo();
});
$("next").addEventListener("click",()=>{if(ready)player.nextVideo()});
$("prev").addEventListener("click",()=>{if(ready)player.previousVideo()});
$("shuffle").addEventListener("click",()=>{
  if(ready){player.setShuffle(true);player.nextVideo();}
});

$("listBtn").addEventListener("click",e=>{
  e.stopPropagation();
  $("playlist").classList.toggle("open");
  if($("playlist").classList.contains("open"))loadPlaylist();
});
$("playlist").addEventListener("click",e=>e.stopPropagation());
document.addEventListener("click",()=>$("playlist").classList.remove("open"));

function loadPlaylist(){
  if(!ready)return;
  let ids=[];
  try{ids=player.getPlaylist()||[]}catch(e){}
  if(!ids.length){
    $("playlistItems").innerHTML='<div style="padding:15px;text-align:center;font-size:9px;opacity:.6">Loading songs…</div>';
    return;
  }
  $("songCount").textContent=ids.length+" tracks";
  $("playlistItems").innerHTML="";
  ids.forEach((id,i)=>{
    const b=document.createElement("button");
    b.type="button";b.className="item";
    b.innerHTML='<img src="https://i.ytimg.com/vi/'+id+'/mqdefault.jpg" alt=""><div class="item-info"><div class="item-title">Loading song…</div><div class="item-no">#'+String(i+1).padStart(2,"0")+'</div></div>';
    b.addEventListener("click",()=>{player.playVideoAt(i);$("playlist").classList.remove("open");});
    $("playlistItems").appendChild(b);
    getTitle(id,b);
  });
  markActive();
}

async function getTitle(id,b){
  try{
    const r=await fetch("https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v="+encodeURIComponent(id)+"&format=json");
    if(r.ok){const d=await r.json();b.querySelector(".item-title").textContent=d.title;}
  }catch(e){b.querySelector(".item-title").textContent="YouTube track";}
}

function markActive(){
  let n=-1;
  try{n=player.getPlaylistIndex()}catch(e){}
  document.querySelectorAll(".item").forEach((x,i)=>x.classList.toggle("active",i===n));
}

function updateTrack(){
  if(!ready)return;
  try{
    const d=player.getVideoData();
    if(!d||!d.video_id)return;
    if(lastVideoId!==d.video_id){
      if(lastVideoId!==null)changeBackground();
      lastVideoId=d.video_id;
      quoteForVideo(d.video_id);
      loadPlaylist();
    }
    $("title").textContent=d.title||"Playing";
    $("cover").src="https://i.ytimg.com/vi/"+d.video_id+"/hqdefault.jpg";
    markActive();
  }catch(e){}
}

function fmt(s){
  if(!s||isNaN(s))return "0:00";
  s=Math.floor(s);
  return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
}

function progress(){
  if(!ready)return;
  try{
    const d=player.getDuration(),c=player.getCurrentTime();
    if(d>0){
      const p=Math.max(0,Math.min(1,c/d));
      $("fill").style.width=(p*100)+"%";
      $("truck").style.left=(p*100)+"%";
      $("cur").textContent=fmt(c);
      $("dur").textContent=fmt(d);
    }
  }catch(e){}
}

setInterval(()=>{progress();if(playing)updateTrack();},500);

$("seek").addEventListener("click",e=>{
  if(!ready)return;
  const r=$("seek").getBoundingClientRect();
  const p=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
  player.seekTo(player.getDuration()*p,true);
});

const hornBtn=$("horn"),hornSound=$("hornSound");
hornBtn.addEventListener("click",()=>{
  hornSound.currentTime=0;
  hornSound.play().catch(()=>{
    $("title").textContent="Tap again to play horn";
  });
  hornBtn.classList.remove("horn-wobble");
  void hornBtn.offsetWidth;
  hornBtn.classList.add("horn-wobble");
});
