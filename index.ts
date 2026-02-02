import { ApolloServer, gql } from "apollo-server";
type User = {
  id: string;
  name: string;
  email: string;
};
const users: User[] = [];

const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    users: [User!]!
  }

  type Mutation {
    createUser(name: String!, email: String!): User!
  }
`;

const resolvers = {
  Query: {
    users: () => users,
  },
  Mutation: {
    createUser: (
      _: any,
      args: { name: string; email: string }
    ): User => {
      const newUser: User = {
        id: Date.now().toString(),
        name: args.name,
        email: args.email,
      };
      users.push(newUser);
      return newUser;
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen(4000).then(() => {
  console.log("Server running at http://localhost:4000");
});
