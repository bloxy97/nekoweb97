const rss = "./blogish/blog.xml"

async function render() {

    const feed = await fetch(rss);
    const xmlText = await feed.text();

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, "text/xml");
    const items = xmlDoc.querySelectorAll("item");

    var html = "";
    var list = "<li>";

    items.forEach(item => {

        const title = item.querySelector("title")?.textContent;
        const desc = item.querySelector("description")?.textContent;
        const categories = item.querySelector("goreys")?.textContent;
        const emote = item.querySelector("emote")?.textContent;
        const day = item.querySelector("day")?.textContent;
        const month = item.querySelector("mon")?.textContent;
        const year = item.querySelector("year")?.textContent;
        const code = item.querySelector("code")?.textContent;

        var site = null;
        var blog = null;
        var news = null;
        var essay = null;

        list += `
        <a href="#${code}">${title}</a> (${day}/${month})</li>
        `;

        document.getElementById("all").innerHTML += list;

        if (categories.includes("site") == true) {
            site = '<img src="./blogish/img/site.gif">';
            document.getElementById("site").innerHTML += list;
        } else {
            site = '';
        }
        if (categories.includes("blog") == true) {
            blog = '<img src="./blogish/img/blog.gif">';
            document.getElementById("blogs").innerHTML += list;
        } else {
            blog = '';
        }
        if (categories.includes("new") == true) {
            news = '<img src="./blogish/img/new.gif">';
            document.getElementById("new").innerHTML += list;
        } else {
            news = '';
        }
        if (categories.includes("essay") == true) {
            essay = '<img src="./blogish/img/essay.gif">';
            document.getElementById("essays").innerHTML += list;
        } else {
            essay = '';
        }

        list = "<li>";

        html += `
        <div id="${code}" class="content-parent">
            <div class="content-title">
                <div class="content-details">
                <img src="./blogish/img/${emote}.png">
                ${title} - ${day}/${month}/${year} <br> <span id="tags">${news}${site}${blog}${essay}</span> <br>
                </div>
                <hr>
            </div>
            <div class="content-content">
                ${desc}
            </div>
        </div> 
        `;

    });

    document.getElementById("12").innerHTML = html;
    }


async function renderItem(query) {

    const feed = await fetch(rss);
    const xmlText = await feed.text();

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, "text/xml");
    const items = xmlDoc.querySelectorAll("item");

     items.forEach(item => {
        const requested = item.querySelector(query)?.textContent;

        console.log(requested)

        if (requested.includes("site") == true) {
            console.log("i work lamos site time");
        } else {
            console.log("site no work");
        }
            
        if (requested.includes("blog") == true) {
            console.log("holy balls bro blog time");
        } else {
            console.log("blog no work");
        }

        if (requested.includes("new") == true) {
            console.log("i don't have a funny quip for this new time");
        } else {
            console.log("new no work");
        }
    });
}

render();