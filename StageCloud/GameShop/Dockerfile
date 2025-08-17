# Étape 1 : Construire le projet avec Maven
FROM maven:3.9.6-eclipse-temurin-17 AS builder
WORKDIR /app
# Copie tout le code source
COPY . .
 # Compile le projet sans tests
RUN mvn clean package -DskipTests

# Étape 2 : Créer une image légère avec juste le .jar
FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]
