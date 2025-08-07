# GIFs Quest - A GIF Search App

<!-- You can add a screenshot or a GIF of the app in action here -->
<!-- ![GIFs Quest Screenshot](placeholder.png) -->

A simple and fun web application built with React and TypeScript that allows users to search for GIFs using the Giphy API. It features a real-time search, a "Feeling Lucky" button for a random trending GIF, and a clean, responsive interface.


## ✨ Features

-   **Keyword Search**: Find GIFs by typing any keyword.
-   **Responsive Grid**: View results in a clean, responsive grid.
-   **Feeling Lucky**: Get a random trending GIF with a single click.
-   **Clear Search**: Easily reset the search results and input.
-   **Loading State**: A visual indicator lets you know when data is being fetched.
-   **User Feedback**: Toast notifications provide clear feedback on actions.

## 🛠️ Tech Stack

- **Framework:** [React](https://reactjs.org/) with [Vite](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **API:** [Giphy API](https://developers.giphy.com/)
- **Notifications:** [React Hot Toast](https://react-hot-toast.com/)
- **Linting**: [ESLint](https://eslint.org/)

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- Node.js (v18 or later recommended)
- A package manager like `npm`, `yarn`, or `pnpm`
- A Giphy API Key. You can get one for free from the Giphy Developers website.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    # Replace with your own repository URL if you fork this project
    git clone https://github.com/kishore0765/GIF-Search-App.git
    cd GIF-Search-App
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the root of the project by copying the example file:
    ```bash
    cp .env.example .env
    ```

    Now, open the `.env` file and add your Giphy API key:
    ```env
    VITE_GIPHY_API_KEY=your_api_key_here
    ```
    > **Note:** The application code uses `import.meta.env.VITE_GIPHY_API_KEY` to access this key. Ensure your API fetching logic in `src/lib/giphy.ts` is set up to use this environment variable.

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite).

## 📜 Available Scripts

In the project directory, you can run:

-   `npm run dev`: Runs the app in development mode.
-   `npm run build`: Builds the app for production to the `dist` folder.
-   `npm run lint`: Lints the project files using ESLint.
-   `npm run preview`: Serves the production build locally to preview it.

## 📁 Project Structure

```
/
├── public/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx         # Reusable Button component
│   │   │   ├── GifGrid.tsx        # Component to display the grid of GIFs
│   │   │   └── SearchBar.tsx      # Search input component
│   ├── lib/
│   │   ├── giphy.ts           # (Assumed) Giphy API fetching logic
│   │   └── utils.ts           # Utility functions (e.g., cn for Tailwind)
│   ├── pages/
│   │   └── Home.tsx           # Main page of the application
│   ├── App.tsx                # Root application component
│   ├── index.css              # Global styles and Tailwind directives
│   └── main.tsx               # Application entry point
├── .env.example               # Example environment file
├── package.json
└── vite.config.ts
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page if you have one.

## 📄 License

This project is licensed under the MIT License.
