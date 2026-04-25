## Developer Productivity Dashboard

## Project Overview

The Developer Productivity Dashboard helps track and understand developer performance using key engineering productivity metrics. It provides a simple view of how developers are progressing across coding tasks, pull requests, deployments, and issue resolution.

The goal of this MVP is to help an Individual Contributor (IC) understand their own productivity, identify bottlenecks, and take better next steps instead of only showing raw numbers.

This project was built as part of an internship assignment focused on solving real-world developer productivity problems using React.js and sample engineering data.

---

## Problem Statement

Engineering managers and developers often struggle to understand productivity using only disconnected tools like GitHub, Jira, and CI/CD systems.

Important questions include:

* How long does work take to complete?
* Are pull requests moving too slowly?
* Are deployments happening frequently?
* Is speed affecting quality?
* What should the developer improve next?

This dashboard combines those insights into one simple interface.

---

## Key Metrics Used

### 1. Cycle Time

Average time from issue moved to "In Progress" until marked as "Done".

### 2. Lead Time

Time taken from pull request opened until deployment completion.

### 3. PR Throughput

Total number of merged pull requests in the selected month.

### 4. Deployment Frequency

Count of successful production deployments.

### 5. Bug Rate

Escaped production bugs divided by completed issues.

### 6. Reasoning Layer

Instead of only charts, the dashboard provides explanation and next-step suggestions for better decisions.

---

## Features

* Developer-wise filtering
* Month-wise filtering
* Key engineering metrics dashboard
* GitHub and Jira integration placeholders
* Reasoning-based interpretation layer
* Next-step recommendation system
* Clean and simple management-friendly UI
* Fully responsive frontend MVP

---

## Tech Stack

### Frontend

* React.js
* JavaScript
* CSS

### Deployment

* Vercel

### Version Control

* Git
* GitHub

### Data Source

* Internship assignment sample dataset (provided Excel sheets)

---

## Project Structure

src/
components/
pages/
hooks/
services/
utils/
App.js
data.json

---

## Live Demo

Vercel Deployment Link:

https://developer-productivity-dashboard-eta.vercel.app/

---

## GitHub Repository

GitHub Repo Link:

https://github.com/MADASIKURUVADAMODAR/developer-productivity-dashboard

---

## How It Works

1. User selects a developer
2. User selects a month
3. Dashboard loads productivity metrics
4. Metrics are interpreted using reasoning logic
5. Dashboard shows healthy/risky signals
6. Next-step recommendations are displayed

This helps move from raw data -> actionable decision making.

---

## Future Improvements

* Real GitHub API integration
* Real Jira API integration
* Manager dashboard view
* Team-level comparison
* Historical trend charts
* Export reports
* Performance benchmarking
* Notification system for risky metrics

---

## AI Usage Note

AI tools were used for:

* Understanding the domain and SDLC metrics
* React architecture guidance
* Debugging implementation issues
* Improving project structure and documentation

Final decisions, MVP scope, implementation understanding, and project explanation were done manually.

---

## Author

Madasi Kuruva Damodar

B.Tech - Computer Science Engineering

Developer | Web Development | Cybersecurity Enthusiast

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
