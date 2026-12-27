# Lost Pet Guardian

![Angular](https://img.shields.io/badge/Angular-16324f?style=flat) ![Express](https://img.shields.io/badge/Express-126e65?style=flat) ![MongoDB](https://img.shields.io/badge/MongoDB-455a79?style=flat)

Report a missing pet with a photo and last known location. Sign in locally or through Google.

![Lost Pet Guardian homepage](screenshots/homepage.jpg)

## Getting started

Copy `server/.env.example` to `server/.env`. Configure MongoDB, Google OAuth and a strong JWT secret. Replace the placeholder in `client/src/index.html` with a Maps browser key restricted to your domains. Local API port 4020 matches the development client.

New passwords use scrypt. Existing plaintext passwords migrate on successful login. Reset or migrate inactive accounts before any public deployment.

Use Bun and Node.js from the repository root.

```sh
bun run setup
bun run dev
```

Visit [localhost:4200](http://localhost:4200).
