window.addEventListener('DOMContentLoaded', function() {
  document.getElementById(submitweather).addEventListener("click", function() {
    let zip = document.getElementById("zip").value;
    let xhr = new   XMLHttpRequest();
    xhr.responseType = "json";
    xhr.addEventListener("load", function() { 
    let html = "";
    if (this.status === 200) {
        if (this.response.success) {
            html = this.response.forecast[e].desc;
        } else {
            html = "forecast could not found for that zip code"
        }
        } else {
     html = "Error loadind forecast";
    }
    document.getElementById("forecast").innerHTML = html;
    });
    xhr.open(GET, 'https://en.wikipedia.org › wiki › Weather(zip)');
 });
});

