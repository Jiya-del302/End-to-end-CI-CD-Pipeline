# 🚀 End-to-End CI/CD Pipeline using Jenkins, Docker, GitHub & Docker Hub

## 📌 Project Overview

This project demonstrates an **End-to-End Continuous Integration and Continuous Deployment (CI/CD) pipeline** for a React application.

The application is developed using **React.js**, stored in **GitHub**, automatically built using **Jenkins Pipeline**, containerized with **Docker**, and the Docker image is pushed to **Docker Hub** for deployment.

---

## 🛠️ Technologies Used

- React.js
- Git
- GitHub
- Jenkins
- Docker
- Docker Hub
- AWS EC2 (Ubuntu)

---

## 📂 Project Architecture

```
Developer
     │
     ▼
GitHub Repository
     │
     ▼
Jenkins Pipeline
     │
     ├── Clone Repository
     ├── Build Docker Image
     ├── Run Docker Container
     └── Push Image to Docker Hub
     │
     ▼
Docker Hub
```

---

## ⚙️ CI/CD Pipeline Workflow

### 1️⃣ Clone Source Code
Jenkins clones the latest source code from the GitHub repository.

### 2️⃣ Build Docker Image
A Docker image is built using the project's Dockerfile.

```bash
docker build -t react-cicd-app .
```

### 3️⃣ Run Docker Container
Jenkins runs a Docker container using the newly built image.

```bash
docker run -d -p 7000:3000 react-cicd-app
```

### 4️⃣ Push Image to Docker Hub
Jenkins authenticates with Docker Hub, tags the image, and pushes it to the Docker Hub repository.

```bash
docker tag react-cicd-app jiyapardeshi/cicdapp:latest

docker push jiyapardeshi/cicdapp:latest
```

---

## 📁 Project Structure

```
.
├── public/
├── src/
├── Dockerfile
├── Jenkinsfile
├── package.json
├── package-lock.json
└── README.md
```

---

## ☁️ AWS Setup

An **AWS EC2 Ubuntu instance** was used to host Jenkins.

Installed software:

- Java
- Jenkins
- Docker
- Git

---

## ▶️ Running the Project Locally

### Clone the repository

```bash
git clone https://github.com/Jiya-del302/<repository-name>.git
```

### Navigate to the project directory

```bash
cd <repository-name>
```

### Install dependencies

```bash
npm install
```

### Start the React application

```bash
npm start
```

The application will be available at:

```
http://localhost:3000
```

---

## 🐳 Docker Commands

### Build Image

```bash
docker build -t react-cicd-app .
```

### Run Container

```bash
docker run -d -p 3000:3000 react-cicd-app
```

---

## 📦 Docker Hub Repository

Docker Hub Username:

```
jiyapardeshi
```

Image Name:

```
jiyapardeshi/react-cicd-app:latest
```

---

## 📸 Screenshots

You can include screenshots such as:

- React Application
- Jenkins Pipeline Success
- Docker Images
- Running Docker Container
- Docker Hub Repository

Example folder:

```
screenshots/
├── app.png
├── jenkins-pipeline.png
├── docker-images.png
├── running-container.png
└── dockerhub.png
```

---

## 🎯 Learning Outcomes

Through this project, I gained hands-on experience with:

- Creating a React application
- Version control using Git & GitHub
- Installing and configuring Jenkins on AWS EC2
- Writing a Jenkins Pipeline
- Building Docker images
- Running Docker containers
- Pushing Docker images to Docker Hub
- Implementing an End-to-End CI/CD Pipeline

---

## 👩‍💻 Author

**Jiya Pardeshi**

Cloud & DevOps Enthusiast 🚀
