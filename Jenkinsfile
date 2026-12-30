pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        timestamps()
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out Anadhanam source code'
                checkout scm
            }
        }

        stage('Verify Java and Maven') {
            steps {
                sh '''
                    java -version
                    mvn -version
                '''
            }
        }

        stage('Build and Test') {
            steps {
                dir('backend/anadhanam-backend') {
                    withEnv(['JWT_SECRET=MDEyMzQ1Njc4OWFiY2RlZjAxMjM0NTY3ODlhYmNkZWY=']) {
                        sh 'MAVEN_OPTS="-Xmx256m" mvn -B clean verify'
                    }
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                dir('backend/anadhanam-backend') {
                    sh '''
                        docker build \
                          -t anadhanam-backend:${BUILD_NUMBER} \
                          -t anadhanam-backend:latest .
                    '''
                }
            }
        }

        stage('Trivy Security Scan') {
            steps {
                sh '''
                    docker run --rm \
                      -v /var/run/docker.sock:/var/run/docker.sock \
                      -v trivy-cache:/root/.cache/ \
                      aquasec/trivy:latest image \
                      --timeout 15m \
                      --format table \
                      --ignore-unfixed \
                      --pkg-types os,library \
                      --severity CRITICAL,HIGH,MEDIUM \
                      --exit-code 0 \
                      anadhanam-backend:latest
                '''
            }
        }
    }

    post {
        success {
            echo 'Anadhanam CI pipeline completed successfully!'
        }
        failure {
            echo 'Anadhanam CI pipeline failed. Check the console output.'
        }
    }
}
