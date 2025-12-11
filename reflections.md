
Using Docker as to support a database in which the ORM can write/read to. I haven't worked with Postgres before but found a good connection with Drizzle and Postgres.

Creating database modules that we can later inject into our other files supports decoupling, DRY code.

Create a single database connection that the entire app can share.

Using Drizzle ORM as to define our schemas and avoid misspells.

Make "id" primary key as to uniquely identifiying each record. The purpose is that 1: no two rows can have the same value, and 2: there is non-null - every row must hvae a value for the primary key. 

Interesting stuff taking place in the schema - as we design 

Drizzle allows us to make migrations based on the schema files.

The object around the framework is to keep things together, basically creating a framework where the possibility of making the wrong code harder and harder.

Schema file is basic for this assignment, but could be made more rigorous for the 


Got stuck a bit trying to connect to database, it seemed to connect to postgres but my particular database didn't exist - which I wanted to have already in Docker so that Anders could launch it easily. 

Used GPT and Claude to try to identify the problem and search for error. GPT didn't quite follow the logic, Claude did better and eventually brought my attention to the problem, summarized: 

The main problems were:

"Local PostgreSQL conflict: You had a local PostgreSQL instance running on port 5432 that was intercepting all connection attempts before they could reach the Docker container. This is why the database "didn't exist" even though it was created in Docker - you were connecting to a completely different PostgreSQL server!
Wrong password: Your connection string used postgres as the password, but your Docker container was configured with example as the password (as specified in docker-compose.yaml).

The key lesson: When lsof -i :5432 showed multiple PostgreSQL processes, that was the smoking gun - your local machine had its own PostgreSQL running that needed to be stopped before Docker's PostgreSQL could be accessed.
This is a common issue when developing locally - having services running both natively and in Docker on the same ports causes confusion about which one you're actually connecting to!"


