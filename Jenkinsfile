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

        stage('Build') {
            steps {
                dir('backend/anadhanam-backend') {
                    sh 'MAVEN_OPTS="-Xmx256m" mvn -B -DskipTests clean package'
                }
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
