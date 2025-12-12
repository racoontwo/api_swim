
### Hi Anders, 

### I've chosen to write this in English as it is coming more naturally when talking and thinking about code, I hope that's OK!

### Reflecting on the assignment, as you said in your e-mail, is that the takeaway is to share my way of thinking as much as possible so you can get a view of my sense of logic, knowledge and understanding when coding, in this case a small backend application. With this in mind, the following text is intended to convey proof of those capabilites. Hope it will come through!

### Structure

Starting off the project, I'm thinking of the best way to structure the backend api logic and connection to database before I start coding. Dealing with a new technology such as Drizzle and Postgres, I'm asking GPT and Claude just to get an initial understanding. The goal at this point is to have an outline of what to build, before starting to hack away at the keyboard. 

Always when using an AI, you can get decent boiler plate code right of the gate, but creating it in steps makes it easier to spot potential weaknesses as well as making error testing quicker, which is welcomed here since this will be built without any tests that tells me what's wrong. 

As this is a backend application, there will be a connection to database, amongst other things, that has to be established, so better work step by step.

I'm familiar with ORM frameworks of Doctrine in PHP, and have been in slight contact with Drizzle, so I feel I have an understanding of what the expected outcome is. I focus on just building a simple api where the user can create, update, delete a post. 

### Database

First of all I'm thinking that this will be run on a different machine than mine. While the backend repo will be available on github, I'd like to create a virtual environment to handle the database. 

Why? So that the database is not dependant on installations but is enough for the user to have Docker and they can run the database, avoiding dependencies and new installations. 

I create a Dockerfile and get the database to run locally on my machine. This requires some few iterations but get it going in the end. I'm a happy and celebrate with a coffee.

### Backend

The next step was to use Nest to create modules, controllers, and services to create the backend logic. While I have my Docker running the database virtually, I want to test to see if I can connect it to Nest and the backend.

The objective for the Nest framework is to keep things together, basically creating a framework where the possibility of making misspells or malicious injections in the code harder. It

Another reflection I'm having at this point is that staticly typed code is key as it makes it as hard as possible for the programmer to make errors. 

I create a users module first to try nest and see if it's working, when I see results I then create a posts module, which is what I will build the API in. 

I'm having in mind that this is a small application, and although it is tempting to see how I can setup the module to run relational mapping in the database, eg users connects to posts, that connects to groups, etc, I'm trying to keep it simple so I just focus on creating a simple post-api, with some content. Adding more datavalues today is as simple as changing the schema for the "post", updating the dto, controller and service. 

I use Drizzle to setup the schema for the module. 
The schema helps the code stay structured, avoud having scattered SQL files all over, makes it easier to trouble shoot. It's great.
When you decide to change the schema, Drizzle handles the migrations, so you can see in time what was the previous change was. But mostly you don't have to write SQL code over and over again, which is great for abiding to DRY-principles and reducing runtime.


At this point I'm exploring a bit how relational objects in the schemas work in Postgres, mapping them together in the schema, but I avoid exploring it further as the assignments only asks for one post to be edited, updated etc, and not several posts/users/content and so on to be mapped together. Low on time, I keep the schemas simple.


### Linking the database to backend, and getting stuck...

While setting up I encountered a problem trying to connect to database. Deducing what could be the problem, it was first to make sure the database was running, seeing the code was working, address, url, etc.I also used a few iterations with Claude and GPT, working my way back, trying to exclude possibilites one by one. 

It turned out the connection was there, but I had several instances of the postgres db running at the same time, which in turn made a specific table not show up, the one I tried to alter. I was happy I got a connection, I didn't think the connection could be to another database than the one I intended to work with. Once that was identified, the problem was easy to resolve.

I noticed Claude made a better logical reason as to solve it. In large, this is also another proof of why it's relevant to have the code separated as much as possible, making testing and trouble shooting easy.

### Problems with this setup

As this assignment was to identify my logical capabilites, knowledge and understanding rather than building the perfect app, it could be useful to also focus on some problems with the application. 

First of, in this application I've chosen to split the schemas in models. I have users, posts etc. As this works perfectly fine now, it's important to note that in a larger system this could slow down runtime by a lot, and it would be wise to avoid circular imports as I've created. One could be better off saving all the schemas in a one big schema file, however, this could also be troublesome in terms of readability and organization. 

Testing and validation. This application has none and if it would have been scaled up it's going to become a huge problem both in terms of reliability, security and also very slow to develop. 


### Overall reflections

It's important to note that it's different approaches in coding up an example of an API in three days, and thinking about an app in production. 

Scaling up an app, one encounters a different set of problem, and it could prove more valuable to take more time into account in terms of planning and structure rather than writing the code itself. In the context of creating a quick api backend application in three days, I'm making different choices than I would if the app for example was to be designed for a magnitude of users and requests. 

Also security is also a major consideration, making sure to reduce risks in schemas of SQL injection, making sure the DTO's are validating that only expected data is processed, using .env-variables for db safety, etc. 

I haven't mentioned scaling considerations and developer workflow, but I think that goes a bit outside of the scope. I'm satisfied with just mentioning it. 

### Wrap up
That wraps up my reflection. I hope I have been able to show some insights and understanding of the assignment, highlighting examples of type safety and maintainability, modularity, environment management, and my knowledge of the tech stack.

Thank you for taking the time to read!

/Oli

