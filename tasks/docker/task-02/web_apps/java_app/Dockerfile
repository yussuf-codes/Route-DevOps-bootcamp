FROM maven:latest

WORKDIR /srv/web_app/

COPY pom.xml .

RUN mvn dependency:go-offline

COPY src ./src

RUN mvn clean package -DskipTests

EXPOSE 8080

CMD ["java", "-jar", "target/hello-world-1.0.0.jar"]
