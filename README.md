# AWS & DevOps Capstone Project

### End-to-End Cloud Infrastructure, CI/CD Automation & Container Deployment

## Project Overview

This project demonstrates practical knowledge of AWS Cloud Computing and DevOps technologies through an end-to-end deployment workflow.

The main objective is to understand how applications are developed, containerized, deployed, automated, monitored and managed using modern DevOps tools.

This project includes Docker for containerization, Jenkins for CI/CD automation, Kubernetes for container orchestration and AWS services for cloud infrastructure management.

## Live Project

**Main Website:** [Open Live Website](https://mukarram-gorepeerzade.github.io/aws-devops-capstone/)

**GitHub Repository:** [View Complete Source Code](https://github.com/Mukarram-Gorepeerzade/aws-devops-capstone)

---

## 1. Docker – Application Containerization

Docker is used to package an application and its dependencies into containers. Containers help applications run consistently across different environments.

**Implementation:**
- Created Docker images for the website.
- Used Nginx to serve static website files.
- Configured Docker Compose for container management.
- Deployed the website inside a Docker container.

**Project Files:** [View Docker Source Code](https://github.com/Mukarram-Gorepeerzade/aws-devops-capstone/tree/main/docker)

**Live Demo:** [Open Website](https://mukarram-gorepeerzade.github.io/aws-devops-capstone/)

## 2. Jenkins – CI/CD Pipeline Automation

Jenkins is used to automate the software build and deployment process. It helps reduce manual work and makes application deployment more consistent.

**Implementation:**
- Configured Jenkins pipeline.
- Integrated GitHub repository with Jenkins.
- Used Jenkinsfile to define pipeline stages.
- Automated Docker image build and website deployment.
- Added deployment verification using curl.

**Project Files:** [View Jenkins Pipeline](https://github.com/Mukarram-Gorepeerzade/aws-devops-capstone/tree/main/jenkins)

## 3. Kubernetes – Container Orchestration

Kubernetes is used to manage and orchestrate containerized applications. It helps maintain application availability and manage multiple container replicas.

**Implementation:**
- Configured a local Kubernetes cluster using Minikube.
- Created Kubernetes Deployment YAML.
- Deployed multiple website replicas.
- Exposed the application using NodePort Service.
- Verified running pods and services.

**Project Files:** [View Kubernetes Configuration](https://github.com/Mukarram-Gorepeerzade/aws-devops-capstone/tree/main/kubernetes)

## 4. AWS – Cloud Infrastructure

Amazon Web Services provides cloud infrastructure for hosting and managing applications.

**Planned Implementation:**
- **Amazon VPC:** Create an isolated cloud network.
- **Amazon S3:** Store application files and static website assets.
- **Amazon EC2:** Launch virtual servers.
- **Application Load Balancer:** Distribute incoming application traffic.
- **Auto Scaling Group:** Automatically manage EC2 instance capacity.
- **AWS CloudFormation:** Provision infrastructure using YAML templates.
- **Amazon CloudWatch:** Monitor AWS resources, metrics and logs.

**Project Files:** [View AWS Configuration](https://github.com/Mukarram-Gorepeerzade/aws-devops-capstone/tree/main/aws)

*AWS implementation is currently in progress.*

---

## Technologies & Tools Used

| Category | Technologies |
|---|---|
| Operating System | Linux, Ubuntu |
| Version Control | Git, GitHub |
| Containerization | Docker, Docker Compose |
| CI/CD | Jenkins |
| Container Orchestration | Kubernetes, Minikube |
| Cloud Platform | Amazon Web Services |
| Infrastructure as Code | AWS CloudFormation |
| Monitoring | Amazon CloudWatch |
| Web Server | Nginx |
| Scripting | Shell Scripting, YAML |

## Project Workflow

1. Maintain application source code in GitHub.
2. Build and package the application using Docker.
3. Automate the build and deployment process using Jenkins.
4. Deploy and manage containers using Kubernetes.
5. Provision cloud infrastructure using AWS CloudFormation.
6. Monitor AWS resources using CloudWatch.

## Skills Demonstrated

- Linux system administration
- Git and GitHub version control
- Docker image and container management
- Jenkins pipeline configuration
- Kubernetes deployments and services
- AWS cloud infrastructure fundamentals
- Infrastructure as Code using YAML
- Application deployment and troubleshooting

## About the Author

**Mukarram Gorepeerzade**

Aspiring AWS DevOps Engineer

GitHub: [Mukarram-Gorepeerzade](https://github.com/Mukarram-Gorepeerzade)

This repository is maintained as a practical learning and portfolio project to demonstrate hands-on experience with DevOps tools and cloud technologies.
