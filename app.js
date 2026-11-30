const flagPage=document.querySelector(".flag-page");
const selectEl=document.querySelector(".area");
const light_btn=document.querySelector(".light_btn");
const dark_btn=document.querySelector(".dark_btn");
const searchInput=document.querySelector(".search-input");

let isRegionsLoaded=false;


let mode=localStorage.getItem("mode")||"light";
if(mode==="light"){
    document.body.classList.remove("dark_mode");
    light_btn.classList.add("hidden");
    dark_btn.classList.remove("hidden");
}else if(mode==="dark"){
    document.body.classList.add("dark_mode");
    light_btn.classList.remove("hidden");
    dark_btn.classList.add("hidden");
}
light_btn.addEventListener("click",()=>{
    light_btn.classList.add("hidden");
    dark_btn.classList.remove("hidden");
    document.body.classList.remove("dark_mode");
    localStorage.setItem("mode","light");
});
dark_btn.addEventListener("click",()=>{
    light_btn.classList.remove("hidden");
    dark_btn.classList.add("hidden");
    document.body.classList.add("dark_mode");
    localStorage.setItem("mode","dark");
});

async function getCountry(url){
    try{
        let responsive=await fetch(url);
        if(!responsive.ok){
            throw new Error("So'rovda xatolik bo'lgan!!!");
        }

        let data=await responsive.json();

        flagPage.innerHTML="";
        data.data.forEach((item)=>{
            flagPage.innerHTML+=`
                <div class="card">
                    <div class="picture">
                        <img src="${item.flag}" alt="${item.name}" class="flag">
                    </div>
                    <div class="country-about">
                        <p class="country-name">
                            ${item.name}
                        </p>
                        <p class="population">
                            Population:
                            <span>${item.population}</span>
                        </p>
                        <p class="region">
                            Region:
                            <span>${item.region}</span>
                        </p>
                        <p class="capital">
                            Capital:
                            <span>${item.capital}</span>
                        </p>
                    </div>
                </div>
            `;
        });

        if(!isRegionsLoaded){
            selectEl.innerHTML=`<option value="">Filter by Region</option>`;
            let regions=[];

            data.data.forEach((item)=>{
                if(!regions.includes(item.region)){
                    regions.push(item.region);
                    selectEl.innerHTML+=`<option value="${item.region}">${item.region}</option>`;
                }
            });

            isRegionsLoaded=true;
        }
    }catch(error){
        console.log(error);
    }
}

getCountry("https://countries-api-steel-theta.vercel.app/api/countries");

function filterCountries(){
    const name=searchInput.value.trim();
    const region=selectEl.value;
    let url="https://countries-api-steel-theta.vercel.app/api/countries";
    if(name&&region){
        url+=`?name=${name}&region=${region}`;
    }else if(name){
        url+=`?name=${name}`;
    }else if(region){
        url+=`?region=${region}`;
    }
    getCountry(url);
}
searchInput.addEventListener("input",filterCountries);
selectEl.addEventListener("change",filterCountries);
