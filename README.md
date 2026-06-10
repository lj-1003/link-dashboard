# Personal Link Dashboard

## Description
Originally created for the Institute for New Media Studies at Fort Hays State University. This version has been edited for public use.
Improve your efficiency and productivity by putting your workflow in one place! Add links to your local devices, online tools, and anything else you use. Perfect for running locally as a browser home page for yourself or your organization.

## Getting Started

### Viewing the Website
Download the repository and open index.html. Set browser homepages to point to this file.

### Add a link button
Links are stored in the project folder inside js/data.js They are dynamically rendered into buttons through links.js.

1. Place desired button icon in images/icons.
2. Open js/data.js
3. Add another JavaScript object using the exisitng format (see example below). "title" labels the button, "url" is where the button should redirect, and "image" is the name of the image file placed in images/icons. 
````
{
    "title": "Example",
    "url": "https://example.com",
    "image": "example.png"
}
````

### Edit a link button
Follow similar process as adding a link, but change the information of an existing one.

### Remove a link button
1. Open js/data.js
2. Remove the JavaScript object associated with the link button to be removed. 

### Personalize
* Background image is set on line 19 of override.css.
* Header logo is set on 18 of index.html.
* Colors can be adjusted using Materialize CSS naming conventions: https://materializecss.com/color.html
* Should I have created a way to automatically do this within the page? Yes.

## File Structure
* Image files not listed.
````
css/
├─ materialize.css
├─ override.css
images/
├─ icons/
js/
├─ data.js
├─ links.js
├─ year.js
├─ materialize.min.js
├─ materialize.js
.gitignore
index.html
README.md
````

## Authors

Levi Eck

## Acknowledgments

Inspiration, code snippets, etc.
* [Materialize CSS](https://materializecss.com/)