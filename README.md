# Little Lemon Website – Meta Coursera Capstone Project

This repository contains the final assignment of the **Little Lemon Website** for the ["Front-End Developer Capstone"](https://www.coursera.org/learn/meta-front-end-developer-capstone) course,
part of ["Meta Front-End Developer Professional Certificate"](https://www.coursera.org/professional-certificates/meta-front-end-developer)

# Project Summary

## Introduction
The **Little Lemon Website** is a web development project created as part of the **Front-End Developer Capstone** course on Coursera. It showcases an online platform for a restaurant specializing in Meditterranean cuisine. The website features an online reservation system that allows guests to book a table conveniently.

## Project Overview
The project involves developing a modern, responsive website for Little Lemon. The development process began with designing wireframes and prototypes using Figma during the design phase. Following the design phase, we proceeded to implementation, with the online reservation system serving as the project's key feature. Additionally, we were required to write comprehensive tests to ensure the application's reliability.

> **Note:** The “Menu”, “Order Online” and “Login” functionality are not within the scope of the project.

# Technologies Used
- HTML & CSS
- JavaScript
- React
- React Router
- Formik (React form management and validation library)
- Octicons (icon library)

# Features
- **Responsive Design:** The website is designed to be fully responsive, providing an optimal user experience across a wide range of devices and screen sizes.
- **Interactive Elements:** Interactive elements such as buttons, navigation links, and forms enhance the overall user experience.
- **Form Management & Validation:** Formik is used to manage form state and handle client-side form validation, helping ensure data integrity and validate user input.
- **Icon Integration:** Octicons are used to enhance the website's visual presentation and improve the user interface.

# Screenshots
<details>
    <summary>View screenshots</summary>
    <p><strong>Home Page:</strong></p>
    <p align="center">
        <img src="./src/assets/readme/home%20page.png" width="100%" alt="home page">
    </p>
    <p><strong>Reservation Page:</strong></p>
    <p align="center">
        <img src="./src/assets/readme/reservation%20page.png" width="100%" alt="reservation page">
    </p>
    <p><strong>Reservation Confirmation Page:</strong></p>
    <p align="center">
        <img src="./src/assets/readme/reservation%20confirmation%20page.png" width="100%" alt="reservation confirmation page">
    </p>
</details>

# Design Process
During the development of the Little Lemon Website, I created wireframes and interactive prototypes to plan and visualize the website's layout, structure, and functionality. These designs were created using Figma, a collaborative design tool that supports prototyping and design iteration.

## Wireframes
I began the design process by creating initial wireframes to outline the website's basic structure, layout, and navigation. These wireframes served as blueprints for the individual pages, helping establish a clear and intuitive user experience before moving into detailed visual design.

### Wireframe screenshots
<details>
    <summary>View wireframe screenshots</summary>
    <p><strong>Home Page Wireframe:</strong></p>
    <p align="center">
        <img src="./src/assets/readme/home%20page%20wireframe.png" width="100%" alt="home page wireframe">
    </p>
    <p><strong>Reservation Page Wireframe:</strong></p>
    <p align="center">
        <img src="./src/assets/readme/reservation%20page%20wireframe.png" width="100%" alt="rerservation page wireframe">
    </p>
    <p><strong>Reservation Confirmation Page Wireframe:</strong></p>
    <p align="center">
        <img src="./src/assets/readme/reservation%20confirmation%20page%20wireframe.png" width="100%" alt="reservation confirmation page wireframe">
    </p>
</details>


## Prototypes
After completing the wireframes, I developed interactive prototypes in Figma to demonstrate the website's visual design and user interactions. These prototypes allowed me to explore the navigation flow and interactions between different pages before proceeding with implementation.

### Prototype screenshots
<details>
    <summary>View prototype screenshots</summary>
    <p><strong>Home Page Prototype:</strong></p>
    <p align="center">
        <img src="./src/assets/readme/home%20page%20prototype.png" width="100%" alt="home page prototype">
    </p>
    <p><strong>Reservation Page Prototype:</strong></p>
    <p align="center">
        <img src="./src/assets/readme/reservation%20page%20prototype.png" width="100%" alt="reservation page prototype">
    </p>
    <p><strong>Reservation Confirmation Page Prototype:</strong></p>
    <p align="center">
        <img src="./src/assets/readme/reservation%20confirmation%20page%20prototype.png" width="100%" alt="reservation confirmation page prototype">
    </p>
</details>

# Technical Implementation
## 1. React – Component-Based Architecture
The application uses React's component-bsed architecture to organize the user interface into reusable components. This approach improves code maintainability, reduces code duplication, and makes individual components easier to manage.

## 2. React Hooks – State Management
React's `useState` Hook is used to manage component-level state, allowing the interface to respond dynamically to user interactions. For example, form input values and available reservation options are managed through React state.

## 3. React Router – Client-Side Navigation
React Router is implemented to provide client-side navigation between different pages of the application without requiring a full browser page reload. This allows users to navigate between the home page and reservation page while maintaining a smooth browsing experience.

## 4. Formik – Form Management and Validation
Formik is used to manage the reservation form's state, handle form submissions, and perform client-side validation. Validation rules are applied to ensure that users provide the required information and that their input meets the expected format before submission.

## 5. Responsive Design – CSS
CSS media queries and responsive layout techniques are implemented to adapt the website's layout to different screen sizes. This ensures that the application provides a consistent user experience across the desktop, tablet, and mobile devices.


# Installation and Setup

Follow the steps below to clone the repository, install the required dependencies, and run the application locally.

## 1. Prerequisites

Before getting started, ensure that you have the following installed:

- [Node.js](https://nodejs.org/) (includes npm)
- An IDE or code editor, such as [Visual Studio Code](https://code.visualstudio.com/)

## 2. Clone the repository

Clone the project repository to your local machine using the following command:

```bash
git clone https://github.com/jasonchien-kakashi06/meta-frontend-capstone-project-little-lemon-website.git
```

## 3. Navigate to the project directory

```bash
cd meta-frontend-capstone-project-little-lemon-website
```

## 4. Install the required dependencies

```bash
npm install
```

This command installs the packages and dependencies specified in the project's `package.json` file.

## 5. Start the application

```bash
npm run start
```

This command starts the development server. Once the server is running, open your web browser and navigate to:

`http://localhost:3000`

**Note:** If port `3000` is already in use, the development server may prompt you to use another available port, such as `3001`.

You are now ready to explore the Little Lemon Website!

# Automated Testing

## Overview

The **Little Lemon Website** includes automated tests to verify the functionality and expected behaviour of key application features. The test suite covers several aspects of the application, including:

- **Routing**: Verifying that navigation between different pages works as expected.
- **Booking Form Validation**: Ensuring that user input is validated according to the defined validation rules.
- **Booking Form Submission**: Verifying that the booking form handles submissions correctly and that the expected behaviour occurs when users submit their reservation details.

## Running Tests

The project uses Jest and React Testing Library for automated testing.

To run the test suite, execute the following command in your terminal:

```bash
npm run test
```

This command starts the Jest test runner in interactive watch mode, allowing tests to run again when relevant files change.

`Press Ctrl + C` in the terminal to stop the test runner.

# Author

Hi, I'm Jason Chien, a Front-End Developer with a passion for creating elegant and functional web experiences. With a background in Computer Science, I am dedicated to building robust, user-centric solutions that make a positive impact.

Feel free to connect with me on LinkedIn or explore my GitHub repositories to learn more about my work.

[![linkedin](https://img.shields.io/badge/Jason_Chien-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jason-chien/)

