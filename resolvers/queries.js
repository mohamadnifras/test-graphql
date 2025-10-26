const { getAuthors } = require("../services/author.services");

const QueryResolvers = {
  Query: {
    hello: () => `Hello Graphql API`,
    getAuthors: () => getAuthors()
  },
};

module.exports = { QueryResolvers }