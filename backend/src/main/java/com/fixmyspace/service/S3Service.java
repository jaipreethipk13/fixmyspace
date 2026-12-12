package com.fixmyspace.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class S3Service {

    @Value("${aws.s3.bucket}") private String bucket;
    @Value("${aws.s3.region}") private String region;
    @Value("${aws.access.key}") private String accessKey;
    @Value("${aws.secret.key}") private String secretKey;

    public String uploadFile(MultipartFile file) throws IOException {
        if (accessKey == null || accessKey.isBlank()) {
            String original = file.getOriginalFilename() == null ? "photo" : file.getOriginalFilename().replaceAll("[^a-zA-Z0-9._-]", "_");
            String filename = UUID.randomUUID() + "_" + original;
            Path dir = Paths.get("uploads");
            Files.createDirectories(dir);
            Files.copy(file.getInputStream(), dir.resolve(filename));
            return "/uploads/" + filename;
        }

        S3Client s3 = S3Client.builder()
                .region(Region.of(region))
                .credentialsProvider(StaticCredentialsProvider.create(
                        AwsBasicCredentials.create(accessKey, secretKey)))
                .build();

        String key = "complaints/" + UUID.randomUUID() + "_" + file.getOriginalFilename();
        s3.putObject(PutObjectRequest.builder()
                .bucket(bucket).key(key)
                .contentType(file.getContentType())
                .build(), RequestBody.fromBytes(file.getBytes()));

        return "https://" + bucket + ".s3." + region + ".amazonaws.com/" + key;
    }
}
