export function router(){
const app=document.getElementById("app");
const hash=window.location.hash||"#/menu";

if(hash==="#/menu"){
app.innerHTML=`<div class="screen">
<div class="title">YazBoz</div>
<button class="btn btn-101" data-route="#/pick-game/101">101</button>
<button class="btn btn-okey" data-route="#/pick-game/okey">Okey</button>
</div>`;
}

else if(hash==="#/pick-game/101"){
app.innerHTML=`<div class="screen">
<div class="title">101</div>
<button class="btn btn-mode">Tekli (Yakında)</button>
<button class="btn btn-mode">Eşli (Yakında)</button>
<button class="btn btn-back" data-route="#/menu">Menü</button>
</div>`;
}

else if(hash==="#/pick-game/okey"){
app.innerHTML=`<div class="screen">
<div class="title">Okey</div>
<button class="btn btn-mode" data-route="#/okey/start">Tekli</button>
<button class="btn btn-mode">Eşli (Yakında)</button>
<button class="btn btn-back" data-route="#/menu">Menü</button>
</div>`;
}

else if(hash==="#/okey/start"){
let buttons="";
for(let i=7;i<=37;i+=2){
buttons+=`<button class="score-btn">${i}</button>`;
}
app.innerHTML=`<div class="screen">
<div class="title">Lütfen başlangıç puanı seçiniz</div>
<div class="grid">${buttons}</div>
<button class="btn btn-back" data-route="#/menu">Menü</button>
</div>`;
}

else{
app.innerHTML=`<div class="screen">
<div class="title">Hazır Değil</div>
<button class="btn btn-back" data-route="#/menu">Menü</button>
</div>`;
}
}