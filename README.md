# Frontend Mentor - Browser extensions manager UI solution

This is a solution to the [Browser extensions manager UI challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/browser-extension-manager-ui-yNZnOfsMAp). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Toggle extensions between active and inactive states
- Filter active and inactive extensions
- Remove extensions from the list
- Select their color theme
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![alt text](image.png)
![alt text](image-1.png)

### Links

- Solution URL: [Add solution URL here](https://github.com/Moonbaboon3/Browser-extension-ui-main)
- Live Site URL: [Add live site URL here](https://browser-extension-ui-main.vercel.app/)

## My process
- I started with basic html design where I choose to set extension widget as react component and header
- Handled dynamic loading of extension data
- Next was adding the functionalities to the navigation buttons "All" , "Active" , "Inactive" using react states
- The trick was using 3 boolean states and filter extensions using "isActive" field
- I then tried adjusting the desktop design to match the design image as much as possible from the sizes of widgets to the fontsize 
- Added a vertical scroll for desktop design section that contains extensions since i found it more useful as the navigation buttons will not disappear if user keep scrolling down
- Initially I designed the dark theme, then after I implemented style switching and light theme 
- For the nav bar buttons hover and focus properties , i had to drop the react inline styling I used and rely on css class
- And I found the 3 boolean react states for dynamic rendering not the best way to do it , so i replaced them with 1 string state (activeTab)
- Then I added css class .defaultStyle and .clickedStyle and by checking activeTab state apply add the required classname on the nav button
- I started on responsive design by fixing defined width of elements such as header and extension and using min and max width instead.
- Refactored grid display of section responsible for displaying extension list to gradually move from 3 columns to 2 to 1 when decreasing window size
- Implemented accessability such as aria-label for extension's image, remove buttons and aria-pressed for navigation buttons.
- Applied the remaining focus styles of navigation buttons
- Additionally added a message for notifying empty extension list in case user removes all lists
- And Viola

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- [React](https://reactjs.org/) - JS library


### What I learned

- How to switch between themes using css and utilizing variables
```css
:root {
    --bg-primary: linear-gradient(180deg, #EBF2FC 0%, #EEF8F9 100%);
    --font-color: hsl(227, 75%, 14%);
    --bg-secondary:hsl(200, 60%, 99%);
    --bg-third: hsl(0, 0%, 78%);
    --bg-nav-btns: hsl(200, 60%, 99%);
    --clicked-nav-btn: hsl(3, 77%, 44%);
    --clicked-btn-font:hsl(200, 60%, 99%)  ;
    --header-btn:hsl(0, 0%, 93%);
    --btn-hvr: hsl(215, 36%, 91%);
    --font-hvr:hsl(224, 18%, 29%);
    --btn-focus-bg:hsl(0, 0%, 93%);
}

[data-theme = "dark"]{
    --bg-primary: linear-gradient(180deg, #040918 0%, #091540 100%);
    --font-color:white;
    --bg-secondary:hsl(226, 25%, 17%);
    --bg-third:hsl(226, 11%, 37%);
    --bg-nav-btns:hsl(225, 23%, 24%);
    --clicked-nav-btn:hsl(3, 86%, 64%);
    --clicked-btn-font:hsl(225, 23%, 24%) ;
    --header-btn: var(--bg-nav-btns);
    --btn-hvr:var(--bg-third);
    --btn-focus-bg:hsl(226, 11%, 37%);
    --font-hvr:var(--font-color)
}
```
- Accessibility implementation and how it's importance
```jsx
   <button aria-label={`Remove ${props.name} extension`} id="Remove-button" onClick={props.removeExtension}>Remove</button>
```
- Responsive design where I avoid declaring constant width and instead use max min width 
```css
header {
    display: flex;
    justify-content: space-between;
    background-color: var(--bg-secondary);
    height: 60px;
    align-items: center;
    width: 100%;
    max-width: 950px;
    border-radius: 18px;
    align-self: center;
    justify-self: center;
}
```
- Responsive design for mobile 
```css
@media (max-width:768px){
    html {
    overflow-y: auto;
    overflow-x: hidden;
    }
    body{
        width: 100%;
    }
    header{
        min-width: 120px;
    }

    main{padding:0}
    section{
        grid-template-columns: 1fr;
        max-height: none;
        overflow-y: visible;
    }
    nav{
        flex-direction: column;
        height: auto;
        gap: 10px;
    }
    .Extension{
        width: 100%;
        max-width: 100%;
    }
}
```

If you want more help with writing markdown, we'd recommend checking out [The Markdown Guide](https://www.markdownguide.org/) to learn more.

**Note: Delete this note and the content within this section and replace with your own learnings.**

### Continued development

- I will focus on practicing accessibility and utilizing css variables more

### Useful resources
-[Filtering lists (extension lists) in react js](https://stackoverflow.com/questions/43643877/filtering-a-list-with-react) - This helped me ...


## Author

- Website - [Mohammed Abdallah ](https://www.your-site.com)
- Frontend Mentor - [@Moonbaboon3](https://www.frontendmentor.io/profile/Moonbaboon3)

