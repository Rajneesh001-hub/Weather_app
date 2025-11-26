document.querySelector('button').addEventListener('click',(e)=>{
    e.preventDefault();
    const place=document.getElementById('location').value;

    function updateTemp(data){
        const element=document.getElementById('weather_info');
        element.innerHTML=`Today's Temperature: ${data.current.temp_c}`;



    }
    const prom=fetch(`https://api.weatherapi.com/v1/current.json?key=574ceaad0d304b73ac9193538252011&q=${place}&aqi=yes`)

    prom
    .then(response=>response.json())
    .then(data=>updateTemp(data));
})