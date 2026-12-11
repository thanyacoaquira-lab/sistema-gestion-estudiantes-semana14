
FROM maven:3.9-eclipse-temurin-24 AS build
WORKDIR /app
COPY . .
RUN mvn clean package -DskipTests

FROM eclipse-temurin:24-jre
WORKDIR /app
COPY --from=build /app/target/estudiantes-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8081
CMD ["java", "-Dserver.port=${PORT:8081}", "-jar", "app.jar"]
