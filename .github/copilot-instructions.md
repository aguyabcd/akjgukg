# AI Coding Agent Instructions

## Project Overview
This project appears to be a web application with the following structure:
- **Frontend**: HTML, CSS, and JavaScript files for the user interface.
- **Backend**: A Node.js server script (`server.js`) to handle server-side logic.
- **Assets**: An `img/` directory for storing images.

### Key Files:
- `index.html`: The main HTML file for the application.
- `style.css`: Contains styles for the frontend.
- `script.js`: Handles client-side JavaScript logic.
- `server.js`: Implements the backend logic.
- `package.json`: Manages project dependencies and scripts.

## Developer Workflows

### Running the Server
To start the server, use the following command:
```bash
node server.js
```
Ensure that Node.js is installed on your system.

### Installing Dependencies
If `node_modules` is missing, install dependencies with:
```bash
npm install
```

### Debugging
- Use `console.log` statements in `script.js` or `server.js` for debugging.
- For server-side debugging, consider using the Node.js debugger:
```bash
node inspect server.js
```

## Project-Specific Conventions
- **Frontend-Backend Communication**: Ensure that API endpoints in `server.js` match the AJAX calls in `script.js`.
- **File Organization**: Keep assets like images in the `img/` directory.
- **Styling**: Follow the CSS conventions in `style.css`.

## Integration Points
- **External Dependencies**: Check `package.json` for a list of dependencies.
- **Cross-Component Communication**: Ensure that changes in `script.js` align with the backend logic in `server.js`.

## Examples
### Adding a New API Endpoint
1. Define the endpoint in `server.js`:
   ```javascript
   app.get('/api/example', (req, res) => {
       res.json({ message: 'Hello, world!' });
   });
   ```
2. Call the endpoint in `script.js`:
   ```javascript
   fetch('/api/example')
       .then(response => response.json())
       .then(data => console.log(data));
   ```

### Adding a New Style
1. Add the style in `style.css`:
   ```css
   .new-class {
       color: blue;
   }
   ```
2. Use the class in `index.html`:
   ```html
   <div class="new-class">Hello, world!</div>
   ```

---

Feel free to update this document as the project evolves.