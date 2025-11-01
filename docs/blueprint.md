# **App Name**: AuraStream

## Core Features:

- User Authentication: Secure user sign-up and login using Firebase Auth with email/password and Google Sign-In options.
- Aura Feed: Dynamic, personalized home feed with AI-generated micro-playlists based on time of day, listening history, and new releases.
- Aura Playlist Generation: Generate custom playlists based on user prompts using a generative AI model to analyze the prompt and query the tracks collection.
- Real-time Listening Rooms: Enable users to create and join public or private listening rooms with real-time track syncing and reaction feed using Firestore.
- Interactive Stem Mixing: Allow users to control the volume of individual stems for tracks (if available) in the "Studio" page, creating custom remixes.
- Generative AI Cover Art: Generate unique cover art for playlists based on their title and description using an image generation API, storing the image in Firebase Storage.
- Library Management: Enable users to manage their liked tracks and playlists, with editing capabilities for playlist owners.

## Style Guidelines:

- Primary color: Deep purple (#673AB7) to evoke a sense of creativity and mood.
- Background color: Light gray (#F5F5F5) for a clean and modern feel.
- Accent color: Bright teal (#00BCD4) for interactive elements and highlights.
- Body font: 'Inter' sans-serif for a modern and neutral look; Headline Font: 'Space Grotesk', sans-serif for headings and short amounts of text. 
- Code font: 'Source Code Pro' for displaying any code snippets, e.g. when the LLM incorporates third party tools in the generated output.
- Use modern, minimalist icons for navigation and controls.
- Responsive layout adapting to different screen sizes with a persistent music player at the bottom.
- Subtle animations and transitions for a smooth and engaging user experience.