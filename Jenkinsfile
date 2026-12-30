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
            withEnv(['JWT_SECRET=anadhanam-ci-test-only-secret-12345678901234567890']) {
                sh 'MAVEN_OPTS="-Xmx256m" mvn -B clean verify'
            }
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
