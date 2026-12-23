# iSchoolMate

iSchoolMate is a multi-project repository containing an Angular web application, a Spring Boot API, and Android, hybrid, and iOS project folders.

## Repository structure

| Project | Location | Main technology |
| --- | --- | --- |
| Web application | `iShcoolMateWeb/` | Angular |
| Backend API | `iSchoolMateAPI/` | Java, Spring Boot, Spring Framework, PostgreSQL |
| Android | `iSchoolMateAndroid/` | Android project folder |
| Hybrid | `iSchoolMateHYB/` | Hybrid project folder |
| iOS | `iSchoolMateIOS/` | iOS project folder |

The Android, hybrid, and iOS folders currently contain only README files in this checkout. Additional source/setup details are required before those applications can be run.

## Versions used by this repository

### Web application

| Tool/package | Repository version or requirement |
| --- | --- |
| Node.js | No `.nvmrc` or engines field is present. Use Node.js 22.12 or newer LTS; Angular 21 requires a supported Node 20.19+, 22.12+, or 24+ release. |
| npm | Repository declares `packageManager: npm@11.6.2`. |
| Angular core/compiler/router packages | `^21.2.0` |
| Angular build | `^21.2.30` |
| Angular SSR | `^21.2.30` |
| Angular CLI declared in `package.json` | `^16.2.0` |
| TypeScript | `~5.9.2` |
| Express | `~5.1.0` |

> **Angular CLI compatibility:** the web manifest currently declares Angular CLI `^16.2.0` while the Angular framework packages are 21.2. If `npm start` reports a CLI/framework major-version mismatch, align the local CLI by running `npm install --save-dev @angular/cli@21.2.30` in `iShcoolMateWeb/`, then commit the resulting manifest and lock-file changes.

### Backend API

| Tool/framework | Repository version or requirement |
| --- | --- |
| Java | 21 (configured with the Gradle Java toolchain) |
| Gradle | 9.9.4 through the included wrapper |
| Spring Boot | 4.2.1 |
| Spring Framework | No separate repository pin; it is dependency-managed by Spring Boot 4.2.1 |
| Spring Boot Admin | 4.2.0 |
| PostgreSQL | No repository-pinned version is provided. PostgreSQL 14 or newer is a reasonable starting point; use a version compatible with the application's JDBC driver and migrations. |
| Database name | `ischoolmatedb` |
| API port/context path | `8080` / `/ischoolmate/jdkschool/api` |

To print the exact Spring Framework version resolved for the API:

**Windows CMD/PowerShell**

```bat
cd iSchoolMateAPI
gradlew.bat dependencyInsight --dependency spring-framework-bom --configuration runtimeClasspath
gradlew.bat dependencyInsight --dependency spring-webmvc --configuration runtimeClasspath
```

**Linux/macOS/Git Bash**

```bash
cd iSchoolMateAPI
./gradlew dependencyInsight --dependency spring-framework-bom --configuration runtimeClasspath
./gradlew dependencyInsight --dependency spring-webmvc --configuration runtimeClasspath
```

## Prerequisites

Install or provide:

- Git
- Node.js 22.12+ LTS
- npm 11.6.2 (or compatible npm)
- Java JDK 21
- PostgreSQL 14+
- Optional: Gradle 9.9.4; the API includes Gradle 9.9.4 wrapper files, so a system Gradle installation is not required

You can verify the main command-line tools:

**Windows CMD/PowerShell**

```bat
git --version
node --version
npm --version
java -version
javac -version
psql --version
```

**Linux/macOS/Git Bash**

```bash
git --version
node --version
npm --version
java -version
javac -version
psql --version
```

Set `JAVA_HOME` to the JDK 21 installation and add `%JAVA_HOME%\bin` (Windows) or `$JAVA_HOME/bin` (Linux/macOS) to `PATH` if Java is not found.

## Clone and open the repository

```bash
git clone https://github.com/aaravix/ischoolmate.git
cd ischoolmate
```

Or clone using an SSH URL if that remote is configured, then enter the repository root.

## Run the web application

Open a terminal at the repository root:

**Windows CMD/PowerShell**

```bat
cd iShcoolMateWeb
npm ci
npm start
```

**Linux/macOS/Git Bash**

```bash
cd iShcoolMateWeb
npm ci
npm start
```

Open `http://localhost:4200/`. Start the API afterward if the web features you are using require live HTTP calls.

If dependencies are intentionally changing and `npm ci` cannot be used, use `npm install` instead.

## PostgreSQL setup

Create the database using `psql` or a database GUI:

```sql
CREATE DATABASE ischoolmatedb;
```

The API defaults are defined in `iSchoolMateAPI/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/ischoolmatedb
spring.datasource.username=postgres
spring.datasource.password=12345678
```

Use environment variables or edit this file for your local PostgreSQL user/password. Do not commit real production credentials. The API can also be configured with standard Spring environment overrides, for example:

**Windows CMD**

```bat
set SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/ischoolmatedb
set SPRING_DATASOURCE_USERNAME=postgres
set SPRING_DATASOURCE_PASSWORD=your_password
```

**Windows PowerShell**

```powershell
$env:SPRING_DATASOURCE_URL="jdbc:postgresql://localhost:5432/ischoolmatedb"
$env:SPRING_DATASOURCE_USERNAME="postgres"
$env:SPRING_DATASOURCE_PASSWORD="your_password"
```

**Linux/macOS/Git Bash**

```bash
export SPRING_DATASOURCE_URL='jdbc:postgresql://localhost:5432/ischoolmatedb'
export SPRING_DATASOURCE_USERNAME='postgres'
export SPRING_DATASOURCE_PASSWORD='your_password'
```

## Run the backend API

From the repository root:

**Windows CMD/PowerShell**

```bat
cd iSchoolMateAPI
gradlew.bat bootRun
```

**Linux/macOS/Git Bash**

```bash
cd iSchoolMateAPI
./gradlew bootRun
```

Keep this terminal running. The API should listen on `http://localhost:8080/ischoolmate/jdkschool/api`.

Optional wrapper/build checks:

**Windows**

```bat
gradlew.bat --version
gradlew.bat clean build
```

**Linux/macOS/Git Bash**

```bash
./gradlew --version
./gradlew clean build
```

## Manual setup (without the automated commands)

1. Install Git, Node.js, npm, JDK 21, and PostgreSQL using your operating system's installer/package manager.
2. Clone the repository and open the repository root.
3. Open `iShcoolMateWeb/` in VS Code or another editor.
4. Run `npm ci` in `iShcoolMateWeb/`.
5. Run `npm start` and open `http://localhost:4200/`.
6. Create `ischoolmatedb` in PostgreSQL.
7. Configure the datasource in `iSchoolMateAPI/src/main/resources/application.properties` or through `SPRING_DATASOURCE_*` environment variables.
8. Open `iSchoolMateAPI/` in IntelliJ IDEA or another Java IDE, set the JDK to 21, import it as a Gradle project, and run the Spring Boot main application.

## Common commands

### Web

From `iShcoolMateWeb/`:

```bash
npm start
npm run build
npm test
npx ng generate component component-name
npx ng --help
```

### API

From `iSchoolMateAPI/`, use `gradlew.bat` on Windows and `./gradlew` on Linux/macOS/Git Bash:

```bash
bootRun
clean build
test
--version
```

For example:

- Windows: `gradlew.bat bootRun`
- Linux/macOS: `./gradlew bootRun`

## Troubleshooting

- **Java/Gradle cannot find JDK 21:** set `JAVA_HOME` and confirm `java -version` reports Java 21.
- **PostgreSQL connection refused:** confirm PostgreSQL is running, port `5432` is available, and the database/user/password exist.
- **Port 8080 or 4200 is already in use:** stop the conflicting process or configure another port.
- **Angular CLI/framework mismatch:** align `@angular/cli` with Angular 21 as described above.
- **Mobile projects:** source and toolchain setup is not documented in this checkout because these folders currently contain only README files.

## Angular CLI resources

For more information on Angular CLI, see the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli).
