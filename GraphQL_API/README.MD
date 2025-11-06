# GraphQL_API (GraphQL backend for Holberton / Atlas project)

## Overview
This project implements a GraphQL API using Express and mongoose (MongoDB), with:
- Task and Project schema/types
- Root queries: task, project, tasks, projects
- Mutations: addProject, addTask
- Relations: Task.project and Project.tasks

## Requirements
- Node 12.x (server is tested with Node v12)
- MongoDB Atlas or local MongoDB

## Install
1. In the `server` directory run:
```bash
npm init -y
npm install express graphql express-graphql mongoose lodash
# Optional for front-end tasks:
# npm install apollo-boost graphql react-apollo --save
