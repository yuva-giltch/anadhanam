package com.anadhanam.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import software.amazon.awssdk.services.sns.SnsClient;
import software.amazon.awssdk.services.sns.model.PublishRequest;
import software.amazon.awssdk.services.sns.model.PublishResponse;

@Service
public class SNSNotificationService {

    private final SnsClient snsClient;

    @Value("${aws.sns.topic-arn}")
    private String topicArn;

    public SNSNotificationService(SnsClient snsClient) {
        this.snsClient = snsClient;
    }

    public void sendNotification(String subject, String message) {

        PublishRequest request = PublishRequest.builder()
                .topicArn(topicArn)
                .subject(subject)
                .message(message)
                .build();

        PublishResponse response = snsClient.publish(request);

        System.out.println("SNS notification sent successfully. Message ID: "
                + response.messageId());
    }
}
