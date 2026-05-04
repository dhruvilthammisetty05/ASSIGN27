pipeline {
    agent any

    environment {
        // Define environment variables if needed
        COMPOSE_PROJECT_NAME = "assign27"
    }

    stages {
        stage('Checkout') {
            steps {
                // Checkout code from the repository
                checkout scm
                echo 'Source code checked out successfully.'
            }
        }

        stage('Build Docker Images') {
            steps {
                // Use docker-compose to build the frontend and backend images
                script {
                    echo 'Building Docker images...'
                    // We use --no-cache to ensure a fresh build if needed, 
                    // but for faster builds you can remove it
                    bat 'docker-compose build'
                }
            }
        }

        stage('Deploy Containers') {
            steps {
                // Deploy the multi-container application
                script {
                    echo 'Deploying application via Docker Compose...'
                    // -d runs containers in the background
                    bat 'docker-compose up -d'
                }
            }
        }

        stage('Verify Deployment') {
            steps {
                // Check if the containers are running
                script {
                    echo 'Verifying running containers...'
                    bat 'docker-compose ps'
                }
            }
        }
    }

    post {
        always {
            echo 'Pipeline execution complete.'
            // Optional: you could add steps here to notify via email or slack
        }
        success {
            echo 'Application successfully built and deployed!'
        }
        failure {
            echo 'Pipeline failed. Please check the logs.'
            // If the build fails, you might want to stop partial containers
            // bat 'docker-compose down'
        }
    }
}
