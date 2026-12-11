# Link2Code

A minimal, responsive referral code extractor. Inspect BHIM referral links or paste HTTP responses to extract referral code candidates.

## Run locally

Requires Node.js 20+.

```bash
npm start
npm test
```

Open http://localhost:3000.

## Deploy

Import this repository into Vercel. No environment variables or dependencies are required.

Automatic redirect resolution is restricted to BHIM OneLink. Other platforms are supported through exposed referral parameters. Codes are candidates, not verified rewards. Raw responses are parsed locally. Resolving links may register attribution clicks. Add rate limiting before public deployment.
