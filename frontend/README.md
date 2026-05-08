# AI Candidate Screening System

## Bias & Fairness

AI-based candidate screening systems can unintentionally introduce bias if the model learns patterns unrelated to job performance. For example, factors such as a candidate’s name, gender, university, or geographic location may influence the score, even though they are not relevant to actual skills or experience. This can result in unfair hiring decisions and reduce trust in the system.

To detect bias, I would perform controlled evaluation tests by submitting identical resumes with only demographic attributes changed (such as name or university). If the AI produces different scores for the same qualifications, it indicates bias. Additionally, I would analyze historical scoring data to identify patterns where certain groups consistently receive higher or lower scores. Logging all model outputs and performing periodic audits can also help identify hidden biases over time.

To reduce bias, several strategies can be applied. First, resumes should be anonymized before being sent to the AI model by removing personal identifiers like name, gender, and location. Second, the prompt should explicitly instruct the model to evaluate only skills, experience, and job relevance. Third, fairness testing should be integrated into the system using benchmark datasets to ensure consistent scoring across different groups. Finally, if the model is fine-tuned in the future, it should be trained on diverse and balanced datasets to avoid reinforcing existing inequalities.

By combining anonymization, strict prompt design, and continuous monitoring, the system can ensure more fair, consistent, and ethical candidate evaluations.






This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).


## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
