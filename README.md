# RECOGNIFY – Employee Rewards & Recognition System

RECOGNIFY is an academic prototype for **HRM204 – Compensation Management** at **Lovely Professional University**. It demonstrates how transparent criteria, peer appreciation, badges, and flexible non-monetary rewards can support employee motivation and engagement.

## Run locally

Use Node.js 20.19 or newer in the Node 20 release line, or Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview the production build, run:

```bash
npm run build
npm run preview
```

## Demo walkthrough

1. The demo opens as **Dr. Ananya Sharma**, one of 10 fictional faculty members. Review her points, recognition activity, and unlocked badges.
2. Use **Give Recognition** to nominate a colleague. The form displays the fixed points for the selected category.
3. Switch to the **HR Workspace** and open **Nominations** to approve the submission. Approval credits the recipient and publishes their nomination to the **Recognition Wall**. You can also approve the seeded Teaching Excellence nomination for Dr. Ananya Sharma to demonstrate her **Teaching Star** badge unlocking.
4. Return to Employee mode to like or comment on an approved post and redeem a simulated reward. The store shows your updated balance and redemption history.
5. In the **HR Workspace**, open **Faculty directory** to award performance points with a reason and **Analytics** to compare recognition activity. To restore the opening records, go to **Demo settings** and confirm **Reset demo data**.

## Features

- Responsive dashboard, collapsible sidebar, employee profile, and in-app notifications.
- Peer nominations with fixed points and HR approval or rejection. Only approved nominations can appear on the wall, earn category points, or count toward badges.
- Eight badges with visible criteria and progress, plus seven simulated rewards with balance checks and a redemption history.
- HR analytics for department and category recognition, monthly points activity, reward popularity, and employee balances. The fairness view includes recognitions per faculty member as well as totals for context.
- Browser-local data persistence for nominations, point transactions, badges, likes, comments, and redemptions. Employees’ balances are calculated from the transaction ledger.

## Academic objectives

The **About Project** page connects the workflow to Adams’ Equity Theory, Herzberg’s Two-Factor Theory, Vroom’s Expectancy Theory, the Total Rewards Model, employee engagement, performance management, and employee motivation and retention. Department counts describe recognition activity in the fictional workspace and can prompt a discussion about participation.

## Technology and source structure

React, JavaScript, Vite, Tailwind CSS, Lucide React, React Router DOM, Recharts, React Context, and the browser’s LocalStorage API. Role switching is a demo control and requires no account. Each browser saves its own local copy of the demo.

| Folder | Contents |
| --- | --- |
| `src/components` | Navigation, charts, cards, dialogs, and notifications |
| `src/pages` | Employee, HR Admin, and About views |
| `src/data` | Fictional faculty records and the recognition, badge, and reward catalogues |
| `src/context` | Shared browser state and action dispatch |
| `src/utils` | Validation, point and badge calculations, and persistence |
| `src/assets` | Locally bundled dashboard photographs |

## Photo credits

- Employee dashboard trophy photograph by Nataliya Vaitkevich. [Pexels photograph](https://www.pexels.com/photo/a-medal-beside-the-trophy-6532371/)
- HR overview library photograph by Bree Anne. [Unsplash photograph](https://unsplash.com/photos/a-large-library-filled-with-lots-of-books-m7F6iPPYlag)

RECOGNIFY is independent of Lovely Professional University’s official platforms. All employee records, reward policies, and reward values are fictional. All redemptions are simulated.
