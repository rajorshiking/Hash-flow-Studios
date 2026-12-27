HASHFLOW STUDIOS

Unzip the folder. Open index.html in a recent browser for the WebGL tour.
Open dark.html for the photo-led dark layout or paper.html for the light editorial layout.
Use the navigation or footer to switch versions. All three work offline.
On a web host, deploy the files together with the assets directory. No build step is required.

Editing the website

All three views share assets/content.js. The people array supports name, role, bio, portrait and instagram. Use a relative portrait path such as assets/portrait.webp and a complete HTTPS link for instagram. Roles for Arsalan and Agnivh remain Team Member. Standard layouts show initials where a photo is missing.

Set profile.email to a verified address to enable email drafts, or add profile.booking for the booking link. Saving and copying a brief work without an inbox. The contact forms do not send data to a server.

Add portfolio entries to work. Use key 2 for production, 3 for editing, 4 for design and 5 for development. For example, use an array with a record like
[{title:"Film title",category:"Production",type:"video",src:"assets/film.mp4",description:"Film notes"}]
For a still, use type "image" and a web image path. Add the corresponding media files. Only enter trusted text and links. Update the section copy for the finished client portfolio. The original demo materials are illustrative. No client work is claimed.

3D scene

The renderer uses WebGL 2, indexed mesh buffers and a material atlas converted from 16 CC0 GLB assets, with separate geometry for the architecture, animated doors, furniture and screens. Camera positions and targets are in keys inside index.html. Lite Mode uses the corresponding prerendered room views. Update the lite webp files after major scene changes. Equipment buffers are in objects.js. The inlined texture copies in maps.js support opening the tour from disk. The original source URLs and photography credits are in assets/credits.txt. Font licenses are in assets/fonts.css.

The separate portable Hashflow-Studios.html includes all three versions in one file. Use the folder above for editing. The optional Node script bundle.cjs regenerates the portable copy in the parent folder after edits. Run node bundle.cjs from the folder containing index.html. It has no npm dependencies.
