# Algolia Product Search Homepage

A simple and elegant web application demonstrating product search functionality using Algolia's powerful search-as-a-service platform. This project provides a clean user interface for searching products, displaying relevant information, and linking to product pages.

## Features

*   **Instant Search:** Powered by Algolia for fast and relevant search results as you type.
*   **Dynamic Results Display:** Shows product images, titles, brands, sold prices, actual prices, and a "Buy Now" link.
*   **Responsive Design:** Optimized for various screen sizes, from desktops to mobile devices.
*   **Clear User Interface:** Modern and intuitive design for a seamless search experience.
*   **Error Handling:** Basic error handling for search operations.

## Technologies Used

*   **HTML5:** Structure of the web page.
*   **CSS3:** Styling and responsive design.
*   **JavaScript (ES6+):** Core logic for search functionality and DOM manipulation.
*   **Algolia Search API:** For backend search capabilities.
*   **`algoliasearch` (JavaScript client):** To interact with the Algolia API.

## Setup

To get this project up and running locally, follow these steps:

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd algolia_search_integration
    ```

2.  **Install dependencies:**

    This project uses `live-server` for easy local development. If you don't have it installed globally, you can install it as a dev dependency:

    ```bash
    npm install
    ```

3.  **Configure Algolia Credentials:**

    Open `script.js` and replace the placeholder values with your actual Algolia Application ID and Search-Only API Key:

    ```javascript
    const appID = 'YOUR_ALGOLIA_APPLICATION_ID'; // e.g., 'RMZYPN6S15'
    const apiKey = 'YOUR_ALGOLIA_SEARCH_ONLY_API_KEY'; // e.g., '940bd1af415ef55f409ca5357e204c01'
    const indexName = 'YOUR_ALGOLIA_INDEX_NAME'; // e.g., 'Ecommerce'
    ```

    **Important:** For production environments, never expose your API keys directly in client-side code. Use environment variables or a secure backend to proxy your search requests.

## Usage

To start the development server and view the application in your browser:

```bash
npm start
```

This will typically open the application at `http://127.0.0.1:8080` (or a similar address) in your default web browser.

Simply type into the search bar to see instant product search results.

## Configuration

*   **`index.html`**: The main HTML file containing the search input and results container.
*   **`style.css`**: Contains all the CSS for styling the application.
*   **`script.js`**: Contains the JavaScript logic for connecting to Algolia, handling search queries, and displaying results.
*   **`package.json`**: Defines project metadata and dependencies.

## Contributing

Feel free to fork this repository, open issues, or submit pull requests to improve the project.

## License

This project is licensed under the ISC License. See the `LICENSE` file (if present) or the `package.json` for more details.