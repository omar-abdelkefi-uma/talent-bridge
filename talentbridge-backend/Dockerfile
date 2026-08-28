# Shared build for every service in the reactor. docker-compose passes MODULE (e.g. auth-service)
# to select which module's jar ends up in the runtime image.
FROM eclipse-temurin:21-jdk AS build
WORKDIR /workspace
COPY . .
ARG MODULE
RUN ./mvnw -q -B -pl ${MODULE} -am package -DskipTests

FROM eclipse-temurin:21-jre AS runtime
ARG MODULE
ENV MODULE=${MODULE}
WORKDIR /app
COPY --from=build /workspace/${MODULE}/target/${MODULE}.jar /app/app.jar
EXPOSE 8080-8085 8761 8888
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
