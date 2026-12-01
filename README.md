# Chat interface

A small chat interface built with HTML, CSS and JavaScript. It is a local demo: there is no server, user authentication or messaging between browsers.

[Open the demo](https://azzaza.github.io/Chat/)

![Chat interface showing the sample conversation](screenshot.png)

## Run

Open `index.html` in a browser. No installation or build step is required. The Lato font is loaded from Google Fonts when an internet connection is available.

## Use

- Type a message and press Enter or click Send. Messages are stored in the browser's local storage and restored when the page is reopened in the same browser and origin.
- Search messages by author or text. The initial conversation is sample content.
- Open the three-dot menu to select a background color or an avatar. The selected avatar determines the author of new messages. The default author is Harold Adams.
- The channel list, friends, and other visual controls are part of the demo layout; they do not provide real chat functionality.

Clearing browser site data removes locally saved messages and settings. Browser storage for a local file and for a local web server may be separate.

## Files

- `index.html` - page markup and sample conversation.
- `style.css` - layout and styling.
- `script.js` - message storage, display and search.
- `more.js` - avatar and background settings.
- `img/` - interface images.
