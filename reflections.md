
Hi Anders, 

I've chosen to write this in English as it is falling more naturally when I'm speaking and thinking about code. I suppose this could also be beneficial in the case of this assignment and for future references.

First off I'm thinking of how to set up the backend api logic and connection to database. These will be two separate parts so I'm thinking of using a docker container for the database at least (this could probably be done for the whole app, but in terms of this small assignment I've chosen to only apply it for the database as it is my first time exploring PostGres, and also Drizzle and NestJS). Anyway it is similar to ORM frameworks of Doctrine in PHP, which I've used before and suppose it follows the same logic which is making the production of "modules" and simplyfying the interaction with the database. I also find that it helps reducing the repetitive iterations and workload when scaling up. 

Creating database modules separated from the backend logic so that we can later inject into our other files supports decoupling, DRY code, and makes it easier for error handling with connection to database.

The next step is using Drizzle ORM as to define our schemas and avoid misspells and mistakes, as well as increase security and malicious injections. Drizzle also helps in keeping track of the database migrations.

The object around the framework is to keep things together, basically creating a framework where the possibility of making the wrong code harder and harder.

Schema file is basic for this assignment, but could be made more rigorous for the 

Got stuck a bit trying to connect to database. Or actually connecting wasn't an issue as it turned out, but that I had several instances of the postgres db running at the same time, which in turn made a specific table not show up. A bit surprised by the situation as I couldn't find out if it was my inexperience with postgres to be the problem, or simply the code itself. A few iterations with Claude and GPT made it apparent what the problem was, and I was free to continue. This is another proof of why it's relevant to have the code separated as much as possible, making testing easy.

Used GPT and Claude to try to identify the problem and search for error. GPT didn't quite follow the logic, Claude did better and eventually brought my attention to the problem, summarized: 

The main problems were:

"Local PostgreSQL conflict: You had a local PostgreSQL instance running on port 5432 that was intercepting all connection attempts before they could reach the Docker container. This is why the database "didn't exist" even though it was created in Docker - you were connecting to a completely different PostgreSQL server!
Wrong password: Your connection string used postgres as the password, but your Docker container was configured with example as the password (as specified in docker-compose.yaml).

The key lesson: When lsof -i :5432 showed multiple PostgreSQL processes, that was the smoking gun - your local machine had its own PostgreSQL running that needed to be stopped before Docker's PostgreSQL could be accessed.
This is a common issue when developing locally - having services running both natively and in Docker on the same ports causes confusion about which one you're actually connecting to!"


