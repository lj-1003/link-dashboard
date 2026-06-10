document.addEventListener("DOMContentLoaded", async () => {
  const links = await getLinks();
  renderLinks(links);
});

//Get from json
async function getLinks() {
    const data = window.APP_DATA;
    return data;
}

//Template for rendering
function baseRender(category, grid) {
    const container = document.getElementById(grid);
    container.innerHTML = "";
    category.forEach((category) => {
        const div = document.createElement("div");
        div.innerHTML = `
        <a 
            class="btn-size hover btn-large levi-blue white-text"
            href="${category.url}"
            target="_blank">
            <img class="image-icon left" src="images/icons/${category.image}">
        ${category.title}</a>
        `;
        container.appendChild(div);
    });
}

//Renders based on category from JSON
function renderLinks(links) {
    local = links.local; //local resources array
    tools = links.tools; //tools resources array
    other = links.other; //other resources array
    grid1 = "link-btn-grid1"
    grid2 = "link-btn-grid2"
    grid3 = "link-btn-grid3"
    

    //Render on Page
    baseRender(local, grid1);
    baseRender(tools, grid2);
    baseRender(other, grid3);
}