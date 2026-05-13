# 🥒 Cucumber Demo

A streamlined demonstration of Behavior-Driven Development (BDD) using **Cucumber.js**.
This project showcases how to bridge the gap between business requirements 
and technical implementation using **Gherkin** syntax.



## 🚀 Getting Started

### Prerequisites
* **Node.js** (LTS version recommended)
* **npm** (installed automatically with Node)
* **Playwright**

### Installation
1. Clone the repository to your local machine.
1. Install the necessary dependencies:
   ```bash
   npm install
   ```

### Run Tests
```bash
npm test
```


## 🛠 Project Architecture

The project follows the standard Cucumber directory structure to separate business logic from test implementation:

| Component | Responsibility | Location |
| :--- | :--- | :--- |
| **Features** | Business requirements and scenarios written in Gherkin | `/features/*.feature` |
| **Step Definitions** | JavaScript logic that maps Gherkin phrases to code | `/features/step_definitions/stepdefs.js` |



## 📚 Resources

* [Get Started with Cucumber](https://cucumber.io/docs/guides/10-minute-tutorial/)
* [Cucumber Documentation](https://cucumber.io/)
* [Gherkin Reference](https://cucumber.io/docs/gherkin/)

